<?php
/**
 * POST /api/reservation.php
 *
 * Receives the table reservation, event request and contact forms of the
 * website (JSON). Table and event requests are stored briefly and mailed to
 * the owner with signed "confirm" / "decline" links (see decision.php).
 * Contact messages are only forwarded to the owner by mail.
 *
 * Response: {"ok":true} or {"ok":false,"error":"..."}.
 */
declare(strict_types=1);

require __DIR__ . '/lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    json_response(405, ['ok' => false, 'error' => 'method']);
}

$config = cays_config();

// Only accept requests coming from the website itself.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $siteHost = (string) parse_url($config['site_url'], PHP_URL_HOST);
    $allowedHosts = [$siteHost, 'www.' . $siteHost];
    foreach ($config['allowed_origins'] as $extra) {
        $allowedHosts[] = (string) (parse_url((string) $extra, PHP_URL_HOST) ?: $extra);
    }
    if (!in_array((string) parse_url($origin, PHP_URL_HOST), $allowedHosts, true)) {
        json_response(403, ['ok' => false, 'error' => 'origin']);
    }
}

$raw = file_get_contents('php://input', false, null, 0, 40001);
if ($raw === false || strlen($raw) > 40000) {
    json_response(413, ['ok' => false, 'error' => 'too_large']);
}
$input = json_decode($raw, true);
if (!is_array($input)) {
    json_response(400, ['ok' => false, 'error' => 'invalid']);
}

// A bot filled the hidden field: pretend it worked and send nothing.
if (clean_text($input['hp_url'] ?? '', 200) !== '') {
    json_response(200, ['ok' => true]);
}

if (!rate_limit_ok()) {
    json_response(429, ['ok' => false, 'error' => 'rate']);
}

[$record, $errors] = build_record($input);
if ($errors !== []) {
    json_response(400, ['ok' => false, 'error' => 'validation', 'fields' => $errors]);
}

if ($record['kind'] === 'contact') {
    [$subject, $text, $html] = contact_mail($record);
    $sent = send_mail($config['owner_email'], $subject, $text, $html, $record['email']);
} else {
    if (!save_pending($record)) {
        error_log('[cays] could not store pending request');
        json_response(500, ['ok' => false, 'error' => 'server']);
    }
    [$subject, $text, $html] = owner_mail($record);
    $sent = send_mail($config['owner_email'], $subject, $text, $html, $record['email']);
    if (!$sent) {
        delete_pending($record['id']);
    }
}

if (!$sent) {
    error_log('[cays] mail to the owner could not be sent');
    json_response(500, ['ok' => false, 'error' => 'mail']);
}

// Remove expired requests and rate-limit files on every submission (tiny folders).
cleanup_records();

json_response(200, ['ok' => true]);
