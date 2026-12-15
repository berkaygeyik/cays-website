<?php
/**
 * Copy this file to ONE of these places and fill in the values:
 *
 *   1. ../cays-config.php  (next to public_html, outside the web root: recommended)
 *   2. config.php          (in this folder; blocked from the web by .htaccess)
 *
 * Never commit the real file. See server/README.md.
 */
return [
    // Random secret that signs the confirm/decline links. At least 32 characters.
    // Create one with:  openssl rand -hex 32
    'secret' => 'CHANGE-ME-to-a-long-random-string',

    // Where the new requests go (the café's mailbox).
    'owner_email' => 'caysbrombach@hotmail.com',

    // Sender of all mails. Must be a mailbox on the domain, created in konsoleH.
    'from_email' => 'reservierung@cays-brombach.de',
    'from_name' => 'Cays',

    // Public address of the website, without a trailing slash.
    'site_url' => 'https://cays-brombach.de',

    // Optional: folder for the temporary files. Must be writable by PHP.
    // Default: "cays-data" next to public_html (outside the web root).
    // 'data_dir' => '/path/to/cays-data',

    // Pass the sender as envelope sender (-f) to sendmail. Set false if the
    // host rejects the mail because of it.
    'envelope_from' => true,

    // Optional: extra website addresses that may post to the form (testing).
    // 'allowed_origins' => ['https://staging.example.com'],
];
