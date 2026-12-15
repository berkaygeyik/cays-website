<?php
/**
 * Shared helpers for the Cays reservation endpoints.
 *
 * This file is not an endpoint. It is blocked from direct access by
 * server/api/.htaccess and only loaded by reservation.php and decision.php.
 * Setup and deployment: see server/README.md.
 *
 * Needs PHP 8.0 or newer. No database and no Composer packages. Pending
 * requests are kept as small JSON files outside the web root and removed as
 * soon as the owner has decided (or after RECORD_TTL_SECONDS).
 */
declare(strict_types=1);

date_default_timezone_set('Europe/Berlin');

const CAYS_ADDRESS = 'Schopfheimer Str. 1, 79541 Lörrach-Brombach';
const CAYS_PHONE = '+49 7621 7707722';
const RECORD_TTL_SECONDS = 90 * 86400;
const RATE_WINDOW_SECONDS = 600;
const RATE_MAX_REQUESTS = 6;

const TABLE_GUEST_OPTIONS = ['1–2', '3–4', '5–6', '7–8', '9+'];

const EVENT_TYPES = [
    'birthday' => ['de' => 'Geburtstag', 'en' => 'Birthday'],
    'private-gathering' => ['de' => 'Privates Treffen', 'en' => 'Private gathering'],
    'brunch-event' => ['de' => 'Brunch-Event', 'en' => 'Brunch event'],
    'other' => ['de' => 'Sonstiges', 'en' => 'Other'],
];

const WEEKDAYS = [
    'de' => [1 => 'Montag', 2 => 'Dienstag', 3 => 'Mittwoch', 4 => 'Donnerstag', 5 => 'Freitag', 6 => 'Samstag', 7 => 'Sonntag'],
    'en' => [1 => 'Monday', 2 => 'Tuesday', 3 => 'Wednesday', 4 => 'Thursday', 5 => 'Friday', 6 => 'Saturday', 7 => 'Sunday'],
];

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// ---------------------------------------------------------------------------
// Responses and configuration
// ---------------------------------------------------------------------------

function json_response(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

/** Ends the request with an error, as JSON or as a page depending on the endpoint. */
function fail(int $status, string $code): void
{
    if (defined('CAYS_HTML')) {
        render_page(
            'Fehler',
            '<h1>Etwas ist schiefgelaufen</h1><p>Bitte versuchen Sie es später noch einmal oder antworten Sie dem Gast direkt per E-Mail.</p>',
            $status
        );
    }
    json_response($status, ['ok' => false, 'error' => $code]);
}

function cays_config(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    $candidates = array_filter([
        getenv('CAYS_CONFIG') ?: null,
        dirname(__DIR__, 2) . '/cays-config.php', // next to public_html, outside the web root
        __DIR__ . '/config.php',
    ]);

    $loaded = null;
    foreach ($candidates as $file) {
        if (is_file($file)) {
            $loaded = require $file;
            break;
        }
    }

    if (!is_array($loaded)) {
        error_log('[cays] configuration error: config file not found');
        fail(500, 'server');
    }

    $config = $loaded + [
        'from_name' => 'Cays',
        'data_dir' => dirname(__DIR__, 2) . '/cays-data',
        'envelope_from' => true,
        'allowed_origins' => [],
    ];

    foreach (['secret', 'owner_email', 'from_email', 'site_url'] as $key) {
        if (empty($config[$key]) || !is_string($config[$key])) {
            error_log('[cays] configuration error: missing ' . $key);
            fail(500, 'server');
        }
    }
    if (strlen($config['secret']) < 32
        || !filter_var($config['owner_email'], FILTER_VALIDATE_EMAIL)
        || !filter_var($config['from_email'], FILTER_VALIDATE_EMAIL)) {
        error_log('[cays] configuration error: invalid secret or email address');
        fail(500, 'server');
    }

    $config['site_url'] = rtrim($config['site_url'], '/');

    return $config;
}

// ---------------------------------------------------------------------------
// Text helpers and validation
// ---------------------------------------------------------------------------

function h(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function utf8_truncate(string $text, int $max): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($text, 0, $max, 'UTF-8');
    }
    return substr($text, 0, $max);
}

/** Trims, strips control characters and limits the length. Returns '' for non-text input. */
function clean_text($value, int $max, bool $multiline = false): string
{
    if (!is_string($value) && !is_int($value)) {
        return '';
    }
    $text = str_replace(["\r\n", "\r"], "\n", (string) $value);
    $text = preg_replace($multiline ? '/[^\P{C}\n]+/u' : '/\p{C}+/u', ' ', $text);
    if ($text === null) {
        return '';
    }
    if ($multiline) {
        $text = preg_replace("/\n{3,}/", "\n\n", $text) ?? '';
    }

    return utf8_truncate(trim($text), $max);
}

function valid_iso_date(string $value): bool
{
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $value);

    return $date !== false && $date->format('Y-m-d') === $value;
}

function valid_time(string $value): bool
{
    return (bool) preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $value);
}

/** Opening hours: 09:00-18:00 from October to March, 09:00-21:00 from April to September. */
function closing_time(string $isoDate): string
{
    $month = (int) substr($isoDate, 5, 2);

    return ($month >= 4 && $month <= 9) ? '21:00' : '18:00';
}

function format_date(string $isoDate, string $lang): string
{
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $isoDate);
    if ($date === false) {
        return $isoDate;
    }
    $weekday = WEEKDAYS[$lang][(int) $date->format('N')];
    if ($lang === 'de') {
        return $weekday . ', ' . $date->format('d.m.Y');
    }

    return $weekday . ', ' . $date->format('j') . ' ' . MONTHS_EN[(int) $date->format('n') - 1] . ' ' . $date->format('Y');
}

/**
 * Validates the JSON sent by the website and returns [record, errors].
 * Only whitelisted fields are read; everything else is ignored.
 */
function build_record(array $input): array
{
    $kind = $input['kind'] ?? '';
    $lang = ($input['language'] ?? 'de') === 'en' ? 'en' : 'de';
    $errors = [];

    $record = [
        'id' => bin2hex(random_bytes(16)),
        'kind' => $kind,
        'lang' => $lang,
        'created' => time(),
        'name' => '',
        'email' => '',
        'phone' => '',
        'date' => '',
        'time' => '',
        'guests' => '',
        'eventType' => '',
        'subject' => '',
        'notes' => '',
        'extra' => '',
    ];

    $today = date('Y-m-d');
    $latest = date('Y-m-d', strtotime('+1 year'));

    $email = clean_text($input['email'] ?? '', 120);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'email';
    }
    $record['email'] = $email;

    if ($kind === 'table') {
        $record['name'] = trim(clean_text($input['firstName'] ?? '', 60) . ' ' . clean_text($input['lastName'] ?? '', 60));
        $record['phone'] = clean_text($input['phone'] ?? '', 30);
        $record['date'] = clean_text($input['date'] ?? '', 10);
        $record['time'] = clean_text($input['time'] ?? '', 5);
        $record['guests'] = clean_text($input['guests'] ?? '', 10);
        $record['notes'] = clean_text($input['notes'] ?? '', 1500, true);

        if ($record['name'] === '') {
            $errors[] = 'name';
        }
        if ($record['phone'] === '') {
            $errors[] = 'phone';
        }
        if (!valid_iso_date($record['date']) || $record['date'] < $today || $record['date'] > $latest) {
            $errors[] = 'date';
        } elseif (!valid_time($record['time']) || $record['time'] < '09:00' || $record['time'] > closing_time($record['date'])) {
            $errors[] = 'time';
        }
        if (!in_array($record['guests'], TABLE_GUEST_OPTIONS, true)) {
            $errors[] = 'guests';
        }
    } elseif ($kind === 'event') {
        $record['name'] = clean_text($input['fullName'] ?? '', 100);
        $record['phone'] = clean_text($input['phone'] ?? '', 30);
        $record['eventType'] = clean_text($input['eventType'] ?? '', 30);
        $record['date'] = clean_text($input['preferredDate'] ?? '', 10);
        $record['time'] = clean_text($input['preferredTime'] ?? '', 5);
        $record['guests'] = clean_text($input['guestCount'] ?? '', 3);
        $record['notes'] = clean_text($input['details'] ?? '', 1500, true);
        $record['extra'] = clean_text($input['specialRequests'] ?? '', 1500, true);

        if ($record['name'] === '') {
            $errors[] = 'name';
        }
        if ($record['phone'] === '') {
            $errors[] = 'phone';
        }
        if (!isset(EVENT_TYPES[$record['eventType']])) {
            $errors[] = 'eventType';
        }
        if (!valid_iso_date($record['date']) || $record['date'] < $today || $record['date'] > $latest) {
            $errors[] = 'date';
        }
        if (!valid_time($record['time'])) {
            $errors[] = 'time';
        }
        if (!ctype_digit($record['guests']) || (int) $record['guests'] < 1 || (int) $record['guests'] > 100) {
            $errors[] = 'guests';
        }
    } elseif ($kind === 'contact') {
        $record['name'] = trim(clean_text($input['firstName'] ?? '', 60) . ' ' . clean_text($input['lastName'] ?? '', 60));
        $record['subject'] = clean_text($input['subject'] ?? '', 150);
        $record['notes'] = clean_text($input['message'] ?? '', 3000, true);

        if ($record['name'] === '') {
            $errors[] = 'name';
        }
        if ($record['notes'] === '') {
            $errors[] = 'message';
        }
    } else {
        $errors[] = 'kind';
    }

    return [$record, $errors];
}

// ---------------------------------------------------------------------------
// Signed links
// ---------------------------------------------------------------------------

function sign_action(string $id, string $action): string
{
    return hash_hmac('sha256', $id . '|' . $action, cays_config()['secret']);
}

function is_valid_id(string $id): bool
{
    return (bool) preg_match('/^[a-f0-9]{32}$/', $id);
}

function is_valid_signature(string $id, string $action, string $signature): bool
{
    return in_array($action, ['approve', 'decline'], true)
        && is_valid_id($id)
        && hash_equals(sign_action($id, $action), $signature);
}

function action_url(string $id, string $action): string
{
    return cays_config()['site_url'] . '/api/decision.php?' . http_build_query([
        'id' => $id,
        'a' => $action,
        's' => sign_action($id, $action),
    ]);
}

// ---------------------------------------------------------------------------
// File storage (no database)
// ---------------------------------------------------------------------------

function data_dir(string $sub): string
{
    $dir = cays_config()['data_dir'] . '/' . $sub;
    if (!is_dir($dir) && !@mkdir($dir, 0750, true) && !is_dir($dir)) {
        error_log('[cays] cannot create data directory ' . $dir);
        fail(500, 'server');
    }

    return $dir;
}

function record_path(string $sub, string $id): string
{
    return data_dir($sub) . '/' . $id . '.json';
}

function save_pending(array $record): bool
{
    return file_put_contents(record_path('pending', $record['id']), json_encode($record, JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
}

function load_pending(string $id): ?array
{
    if (!is_valid_id($id) || !is_file(record_path('pending', $id))) {
        return null;
    }
    $data = json_decode((string) file_get_contents(record_path('pending', $id)), true);

    return is_array($data) ? $data : null;
}

function delete_pending(string $id): void
{
    if (is_valid_id($id)) {
        @unlink(record_path('pending', $id));
    }
}

function load_decision(string $id): ?array
{
    if (!is_valid_id($id) || !is_file(record_path('decisions', $id))) {
        return null;
    }
    $data = json_decode((string) file_get_contents(record_path('decisions', $id)), true);

    return is_array($data) ? $data : null;
}

/** Records the decision exactly once. Returns false if someone already decided. */
function claim_decision(string $id, string $decision): bool
{
    $handle = @fopen(record_path('decisions', $id), 'x');
    if ($handle === false) {
        return false;
    }
    fwrite($handle, json_encode(['decision' => $decision, 'at' => time()]));
    fclose($handle);

    return true;
}

function release_decision(string $id): void
{
    @unlink(record_path('decisions', $id));
}

function cleanup_records(): void
{
    $now = time();
    $limits = ['pending' => RECORD_TTL_SECONDS, 'decisions' => RECORD_TTL_SECONDS, 'rate' => 86400];
    foreach ($limits as $sub => $ttl) {
        foreach (glob(data_dir($sub) . '/*.json') ?: [] as $file) {
            if ($now - (int) filemtime($file) > $ttl) {
                @unlink($file);
            }
        }
    }
}

/** At most RATE_MAX_REQUESTS submissions per RATE_WINDOW_SECONDS per visitor. The IP is only stored as a keyed hash. */
function rate_limit_ok(): bool
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $key = hash_hmac('sha256', $ip, cays_config()['secret']);
    $handle = @fopen(data_dir('rate') . '/' . $key . '.json', 'c+');
    if ($handle === false) {
        return true; // never block real guests because of a storage problem
    }

    flock($handle, LOCK_EX);
    $times = json_decode((string) stream_get_contents($handle), true);
    $now = time();
    $times = array_values(array_filter(
        is_array($times) ? $times : [],
        static fn ($time) => is_int($time) && $now - $time < RATE_WINDOW_SECONDS
    ));
    $allowed = count($times) < RATE_MAX_REQUESTS;
    if ($allowed) {
        $times[] = $now;
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($times));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);

    return $allowed;
}

// ---------------------------------------------------------------------------
// Mail
// ---------------------------------------------------------------------------

function mime_header(string $value): string
{
    $value = str_replace(["\r", "\n"], ' ', $value);
    if (preg_match('/^[\x20-\x7e]*$/', $value)) {
        return $value;
    }
    if (function_exists('mb_encode_mimeheader')) {
        return mb_encode_mimeheader($value, 'UTF-8', 'B', "\r\n");
    }

    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

function send_mail(string $to, string $subject, string $text, string $html, ?string $replyTo = null): bool
{
    $config = cays_config();
    $boundary = 'cays-' . bin2hex(random_bytes(12));

    $headers = [
        'From: ' . mime_header($config['from_name']) . ' <' . $config['from_email'] . '>',
        'MIME-Version: 1.0',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
        'X-Auto-Response-Suppress: OOF, AutoReply',
    ];
    if ($replyTo !== null && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
        $headers[] = 'Reply-To: ' . $replyTo;
    }

    $body = '--' . $boundary . "\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n"
        . quoted_printable_encode(str_replace("\n", "\r\n", $text)) . "\r\n"
        . '--' . $boundary . "\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n"
        . quoted_printable_encode(str_replace("\n", "\r\n", $html)) . "\r\n"
        . '--' . $boundary . "--\r\n";

    $params = !empty($config['envelope_from']) ? '-f' . $config['from_email'] : '';

    return @mail($to, mime_header($subject), $body, implode("\r\n", $headers), $params);
}

function email_shell(string $heading, string $contentHtml): string
{
    return '<!doctype html><html><body style="margin:0;padding:0;background:#f7f3ee;">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f3ee;padding:24px 12px;"><tr><td align="center">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#222222;">'
        . '<tr><td style="background:#2f2a72;color:#ffffff;padding:18px 24px;font-size:18px;font-weight:bold;">Cays</td></tr>'
        . '<tr><td style="padding:24px;">'
        . '<h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;">' . h($heading) . '</h1>'
        . $contentHtml
        . '</td></tr></table></td></tr></table></body></html>';
}

function detail_rows_html(array $rows): string
{
    $html = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:8px 0 16px;">';
    foreach ($rows as $label => $value) {
        if ($value === '') {
            continue;
        }
        $html .= '<tr><td style="padding:7px 12px 7px 0;color:#777777;font-size:13px;vertical-align:top;white-space:nowrap;border-bottom:1px solid #eee5da;">' . h((string) $label) . '</td>'
            . '<td style="padding:7px 0;font-size:15px;border-bottom:1px solid #eee5da;">' . nl2br(h((string) $value)) . '</td></tr>';
    }

    return $html . '</table>';
}

function detail_rows_text(array $rows): string
{
    $lines = [];
    foreach ($rows as $label => $value) {
        if ($value !== '') {
            $lines[] = $label . ': ' . $value;
        }
    }

    return implode("\n", $lines);
}

/** The details of a request in German (for the owner) or the guest's language. */
function record_rows(array $record, string $lang, bool $forOwner): array
{
    $de = $lang === 'de';
    $when = format_date($record['date'], $lang);
    $time = $record['time'] !== '' ? ($de ? $record['time'] . ' Uhr' : $record['time']) : '';

    if ($record['kind'] === 'event') {
        $type = EVENT_TYPES[$record['eventType']][$lang] ?? $record['eventType'];
        $rows = [
            ($de ? 'Veranstaltung' : 'Event') => $type,
            ($de ? 'Datum' : 'Date') => $when,
            ($de ? 'Uhrzeit' : 'Time') => $time,
            ($de ? 'Personen' : 'Guests') => $record['guests'],
        ];
    } else {
        $rows = [
            ($de ? 'Datum' : 'Date') => $when,
            ($de ? 'Uhrzeit' : 'Time') => $time,
            ($de ? 'Personen' : 'Guests') => $record['guests'],
        ];
    }

    if ($forOwner) {
        $rows = ['Name' => $record['name'], 'E-Mail' => $record['email'], 'Telefon' => $record['phone']] + $rows;
        if ($record['kind'] === 'event') {
            $rows['Details'] = $record['notes'];
            $rows['Besondere Wünsche'] = $record['extra'];
        } else {
            $rows['Anmerkungen'] = $record['notes'];
        }
        $rows['Sprache der Website'] = strtoupper($record['lang']);
    }

    return $rows;
}

/** Mail to the owner with the approve and decline buttons. Returns [subject, text, html]. */
function owner_mail(array $record): array
{
    $isEvent = $record['kind'] === 'event';
    $when = format_date($record['date'], 'de') . ($record['time'] !== '' ? ', ' . $record['time'] . ' Uhr' : '');
    $guests = $record['guests'] . ' Pers.';

    $subject = $isEvent
        ? '🎉 Neue Veranstaltungsanfrage: ' . $record['name'] . ', ' . $when . ', ' . $guests
        : '🍽️ Neue Tischreservierung: ' . $record['name'] . ', ' . $when . ', ' . $guests;
    $heading = $isEvent ? 'Neue Veranstaltungsanfrage' : 'Neue Tischreservierung';

    $rows = record_rows($record, 'de', true);
    $approve = action_url($record['id'], 'approve');
    $decline = action_url($record['id'], 'decline');

    $intro = 'Mit einem Tipp bestätigen oder ablehnen. Danach geht automatisch eine E-Mail an den Gast. '
        . 'Sie können dem Gast auch direkt auf diese E-Mail antworten.';

    $text = $heading . "\n\n" . detail_rows_text($rows) . "\n\n" . $intro
        . "\n\nBESTÄTIGEN:\n" . $approve . "\n\nABLEHNEN:\n" . $decline
        . "\n\nDie Links sind 90 Tage gültig.\n";

    $button = static fn (string $url, string $label, string $color): string =>
        '<a href="' . h($url) . '" style="display:inline-block;background:' . $color . ';color:#ffffff;text-decoration:none;'
        . 'font-weight:bold;font-size:16px;padding:14px 26px;border-radius:999px;margin:0 8px 10px 0;">' . h($label) . '</a>';

    $html = email_shell(
        $heading,
        detail_rows_html($rows)
        . '<p style="margin:0 0 18px;font-size:14px;line-height:1.5;color:#555555;">' . h($intro) . '</p>'
        . '<div>' . $button($approve, '✓ Bestätigen', '#2e7d32') . $button($decline, '✕ Ablehnen', '#b3261e') . '</div>'
        . '<p style="margin:14px 0 0;font-size:12px;color:#999999;">Die Links sind 90 Tage gültig.</p>'
    );

    return [$subject, $text, $html];
}

/** Notification for a plain contact message (no buttons). */
function contact_mail(array $record): array
{
    $subject = '📩 Neue Kontaktanfrage: ' . $record['name'] . ($record['subject'] !== '' ? ' (' . $record['subject'] . ')' : '');
    $rows = [
        'Name' => $record['name'],
        'E-Mail' => $record['email'],
        'Betreff' => $record['subject'],
        'Nachricht' => $record['notes'],
        'Sprache der Website' => strtoupper($record['lang']),
    ];
    $text = "Neue Kontaktanfrage\n\n" . detail_rows_text($rows) . "\n\nSie können direkt auf diese E-Mail antworten.\n";
    $html = email_shell('Neue Kontaktanfrage', detail_rows_html($rows)
        . '<p style="margin:0;font-size:14px;color:#555555;">Sie können direkt auf diese E-Mail antworten.</p>');

    return [$subject, $text, $html];
}

/** Mail to the guest after the owner decided. Returns [subject, text, html]. */
function guest_mail(array $record, string $decision, string $note): array
{
    $lang = $record['lang'];
    $de = $lang === 'de';
    $isEvent = $record['kind'] === 'event';
    $approved = $decision === 'approve';
    $name = $record['name'];
    $when = format_date($record['date'], $lang);
    $time = $record['time'] !== '' ? ($de ? $record['time'] . ' Uhr' : $record['time']) : '';
    $rows = record_rows($record, $lang, false);
    $contactLine = $de
        ? 'Antworten Sie einfach auf diese E-Mail oder rufen Sie uns an: ' . CAYS_PHONE . '.'
        : 'Just reply to this email or call us: ' . CAYS_PHONE . '.';

    if ($de) {
        if ($approved) {
            $subject = $isEvent ? 'Ihre Veranstaltungsanfrage im Cays ist bestätigt' : 'Ihre Reservierung im Cays ist bestätigt';
            $heading = $subject;
            $intro = $isEvent
                ? 'vielen Dank für Ihre Anfrage. Wir bestätigen gern Ihre Veranstaltung. Bei Bedarf melden wir uns noch für Details.'
                : 'vielen Dank für Ihre Reservierung. Wir bestätigen gern Ihren Tisch:';
            $outro = 'Wenn sich etwas ändert, sagen Sie uns bitte rechtzeitig Bescheid. ' . $contactLine
                . "\n\nWir freuen uns auf Sie!";
        } else {
            $subject = $isEvent ? 'Zu Ihrer Veranstaltungsanfrage im Cays' : 'Zu Ihrer Reservierung im Cays';
            $heading = $subject;
            $intro = 'vielen Dank für Ihre Anfrage für ' . $when . ($time !== '' ? ', ' . $time : '')
                . '. Leider können wir sie zu diesem Termin nicht bestätigen.';
            $outro = 'Gern finden wir gemeinsam einen anderen Termin. ' . $contactLine
                . "\n\nEntschuldigen Sie bitte die Umstände.";
        }
        $greeting = 'Hallo ' . $name . ',';
        $signature = "Ihr Cays-Team\n" . CAYS_ADDRESS;
    } else {
        if ($approved) {
            $subject = $isEvent ? 'Your event request at Cays is confirmed' : 'Your reservation at Cays is confirmed';
            $heading = $subject;
            $intro = $isEvent
                ? 'thank you for your request. We are happy to confirm your event. We will get in touch if we need any details.'
                : 'thank you for your reservation. We are happy to confirm your table:';
            $outro = 'If anything changes, please let us know in time. ' . $contactLine
                . "\n\nWe look forward to seeing you!";
        } else {
            $subject = $isEvent ? 'About your event request at Cays' : 'About your reservation at Cays';
            $heading = $subject;
            $intro = 'thank you for your request for ' . $when . ($time !== '' ? ', ' . $time : '')
                . '. Unfortunately we cannot confirm it for that date.';
            $outro = 'We would be glad to find another date with you. ' . $contactLine
                . "\n\nSorry for the inconvenience.";
        }
        $greeting = 'Hello ' . $name . ',';
        $signature = "Your Cays team\n" . CAYS_ADDRESS;
    }

    $showRows = $approved ? $rows : [];
    $text = $greeting . "\n\n" . $intro . "\n\n"
        . ($approved ? detail_rows_text($rows) . "\n\n" : '')
        . ($note !== '' ? $note . "\n\n" : '')
        . $outro . "\n\n" . $signature . "\n";

    $html = email_shell(
        $heading,
        '<p style="margin:0 0 12px;font-size:15px;line-height:1.6;">' . h($greeting) . '</p>'
        . '<p style="margin:0 0 12px;font-size:15px;line-height:1.6;">' . h($intro) . '</p>'
        . ($approved ? detail_rows_html($showRows) : '')
        . ($note !== '' ? '<p style="margin:0 0 12px;padding:12px 14px;background:#f7f3ee;border-radius:10px;font-size:15px;line-height:1.6;">' . nl2br(h($note)) . '</p>' : '')
        . '<p style="margin:0 0 16px;font-size:15px;line-height:1.6;">' . nl2br(h($outro)) . '</p>'
        . '<p style="margin:0;font-size:14px;line-height:1.6;color:#555555;">' . nl2br(h($signature)) . '</p>'
    );

    return [$subject, $text, $html];
}

// ---------------------------------------------------------------------------
// Simple HTML page for the owner (decision.php)
// ---------------------------------------------------------------------------

function render_page(string $title, string $bodyHtml, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex, nofollow');
    header('Referrer-Policy: no-referrer');
    header('X-Frame-Options: DENY');
    header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");

    echo '<!doctype html><html lang="de"><head><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex, nofollow">'
        . '<title>' . h($title) . ' | Cays</title>'
        . '<style>'
        . 'body{margin:0;background:#f7f3ee;color:#222;font:16px/1.55 Arial,Helvetica,sans-serif;}'
        . 'main{max-width:520px;margin:0 auto;padding:28px 18px 48px;}'
        . '.brand{font-weight:bold;color:#2f2a72;letter-spacing:.04em;margin-bottom:18px;}'
        . '.card{background:#fff;border-radius:18px;padding:22px;box-shadow:0 8px 24px rgba(0,0,0,.05);}'
        . 'h1{font-size:21px;line-height:1.3;margin:0 0 14px;}'
        . 'dl{margin:0 0 18px;}dt{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a755f;margin-top:10px;}dd{margin:2px 0 0;font-size:16px;}'
        . 'label{display:block;font-size:14px;color:#555;margin:16px 0 6px;}'
        . 'textarea{width:100%;box-sizing:border-box;min-height:90px;border:1px solid #d9cfc2;border-radius:12px;padding:10px 12px;font:inherit;}'
        . '.btn{display:block;width:100%;box-sizing:border-box;border:0;border-radius:999px;padding:16px;font:bold 17px Arial,Helvetica,sans-serif;color:#fff;cursor:pointer;margin-top:18px;}'
        . '.ok{background:#2e7d32;}.no{background:#b3261e;}'
        . '.alt{display:block;text-align:center;margin-top:16px;font-size:14px;color:#555;}'
        . '.muted{color:#777;font-size:14px;}'
        . '</style></head><body><main><div class="brand">CAYS</div><div class="card">'
        . $bodyHtml
        . '</div></main></body></html>';
    exit;
}
