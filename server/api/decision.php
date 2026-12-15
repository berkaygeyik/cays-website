<?php
/**
 * GET/POST /api/decision.php
 *
 * Opened from the "confirm" / "decline" buttons in the owner's mail.
 * GET only shows the request and a button; nothing is sent. This protects
 * against mail scanners that open links automatically. The POST of that button
 * records the decision exactly once and mails the guest.
 */
declare(strict_types=1);

define('CAYS_HTML', true);
require __DIR__ . '/lib.php';

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if (!in_array($method, ['GET', 'POST'], true)) {
    header('Allow: GET, POST');
    fail(405, 'method');
}

$source = $method === 'POST' ? $_POST : $_GET;
$id = is_string($source['id'] ?? null) ? $source['id'] : '';
$action = is_string($source['a'] ?? null) ? $source['a'] : '';
$signature = is_string($source['s'] ?? null) ? $source['s'] : '';

if (!is_valid_signature($id, $action, $signature)) {
    render_page(
        'Ungültiger Link',
        '<h1>Dieser Link ist ungültig</h1><p class="muted">Bitte öffnen Sie den Link direkt aus der E-Mail.</p>',
        400
    );
}

function decided_page(array $decision): void
{
    $text = $decision['decision'] === 'approve' ? 'bestätigt' : 'abgelehnt';
    render_page(
        'Bereits entschieden',
        '<h1>Schon erledigt</h1><p>Diese Anfrage wurde am ' . h(date('d.m.Y \u\m H:i', (int) $decision['at']))
        . ' Uhr <strong>' . $text . '</strong>. Der Gast hat seine E-Mail bereits erhalten.</p>'
    );
}

$decision = load_decision($id);
if ($decision !== null) {
    decided_page($decision);
}

$record = load_pending($id);
if ($record === null || time() - (int) $record['created'] > RECORD_TTL_SECONDS) {
    render_page(
        'Link abgelaufen',
        '<h1>Dieser Link ist nicht mehr gültig</h1><p class="muted">Die Anfrage ist abgelaufen oder wurde bereits gelöscht. '
        . 'Bitte melden Sie sich beim Gast direkt per E-Mail oder Telefon.</p>',
        410
    );
}

$approve = $action === 'approve';

if ($method === 'POST') {
    $note = clean_text($_POST['note'] ?? '', 600, true);

    if (!claim_decision($id, $action)) {
        $existing = load_decision($id);
        decided_page($existing ?? ['decision' => $action, 'at' => time()]);
    }

    [$subject, $text, $html] = guest_mail($record, $action, $note);
    $sent = send_mail($record['email'], $subject, $text, $html, cays_config()['owner_email']);

    if (!$sent) {
        release_decision($id);
        error_log('[cays] mail to the guest could not be sent');
        render_page(
            'Nicht gesendet',
            '<h1>E-Mail konnte nicht gesendet werden</h1><p>Die Entscheidung wurde nicht gespeichert. '
            . 'Bitte öffnen Sie den Link in der E-Mail noch einmal und versuchen Sie es erneut.</p>',
            500
        );
    }

    delete_pending($id); // keep no guest data once the decision is made

    render_page(
        $approve ? 'Bestätigt' : 'Abgelehnt',
        '<h1>' . ($approve ? '✓ Bestätigt' : '✕ Abgelehnt') . '</h1>'
        . '<p>Der Gast (' . h($record['name']) . ') hat soeben eine E-Mail mit der '
        . ($approve ? 'Bestätigung' : 'Absage') . ' erhalten.</p>'
        . '<p class="muted">Sie können dieses Fenster schließen.</p>'
    );
}

// GET: show the request and a single button.
$otherAction = $approve ? 'decline' : 'approve';
$rows = record_rows($record, 'de', true);

$details = '<dl>';
foreach ($rows as $label => $value) {
    if ($value !== '') {
        $details .= '<dt>' . h((string) $label) . '</dt><dd>' . nl2br(h((string) $value)) . '</dd>';
    }
}
$details .= '</dl>';

$hint = $approve
    ? 'z. B. Wir freuen uns auf Sie! Bitte kommen Sie 5 Minuten früher.'
    : 'z. B. Leider sind wir an diesem Tag ausgebucht. Wie wäre es um 14:00 Uhr?';

render_page(
    $approve ? 'Reservierung bestätigen' : 'Reservierung ablehnen',
    '<h1>' . ($approve ? 'Diese Anfrage bestätigen?' : 'Diese Anfrage ablehnen?') . '</h1>'
    . $details
    . '<form method="post" action="decision.php">'
    . '<input type="hidden" name="id" value="' . h($id) . '">'
    . '<input type="hidden" name="a" value="' . h($action) . '">'
    . '<input type="hidden" name="s" value="' . h($signature) . '">'
    . '<label for="note">Kurze Nachricht an den Gast (optional)</label>'
    . '<textarea id="note" name="note" maxlength="600" placeholder="' . h($hint) . '"></textarea>'
    . '<button type="submit" class="btn ' . ($approve ? 'ok' : 'no') . '">'
    . ($approve ? 'Bestätigen und E-Mail an Gast senden' : 'Ablehnen und E-Mail an Gast senden') . '</button>'
    . '</form>'
    . '<a class="alt" href="' . h(action_url($id, $otherAction)) . '">'
    . ($approve ? 'Stattdessen ablehnen' : 'Stattdessen bestätigen') . '</a>'
);
