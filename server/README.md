# Reservation backend (PHP, for the Hetzner web hosting)

Small PHP backend for the three forms (table, event, contact). It replaces
Web3Forms when the site is built with `VITE_BACKEND=hetzner`.

How it works:

1. A guest submits the table or event form. The site posts JSON to
   `/api/reservation.php`.
2. The server stores the request in a private folder and mails the café
   (owner) the details with a green **Bestätigen** and a red **Ablehnen** button.
3. The button opens `/api/decision.php`, a small page that shows the request, an
   optional note to the guest and ONE confirm button. (The extra tap is on
   purpose: mail scanners and link previews open links automatically and must
   not trigger a decision.)
4. After the tap the guest gets an automatic mail (German or English, the
   language of the website at submission) from `reservierung@cays-brombach.de`
   with the café's e-mail as reply address. The stored request is deleted right
   away. Links can be used only once and are signed (HMAC), so they cannot be
   guessed or changed.
5. The contact form only sends a mail to the café (reply goes to the sender),
   nothing is stored.

Privacy: undecided requests are deleted after 90 days, rate-limit files (hashed
IP) after 24 hours. The privacy page switches to matching text automatically
with `VITE_BACKEND=hetzner`.

## Setup on Hetzner (konsoleH)

1. Create the mailbox `reservierung@cays-brombach.de` (used as sender, needed
   for SPF/DKIM). With Hetzner nameservers SPF is set automatically; switch on
   DKIM for the domain in konsoleH.
2. Accept the data processing agreement (AVV) in the Hetzner account menu.
3. Build the site for the server:
   `VITE_BACKEND=hetzner npm run build`
4. Upload everything inside `dist/` to `public_html/`, then upload the folder
   `server/api/` as `public_html/api/` (keep `.htaccess` inside it).
5. Next to `public_html` (NOT inside it) create `cays-config.php` from
   `server/api/config.example.php`. Put a random secret in it:
   `openssl rand -hex 32` (any 32+ random characters work). The data folder
   `cays-data/` is created automatically next to `public_html`.
6. In konsoleH choose a current PHP version (8.1 or newer) and make sure
   `mail()` is allowed (default).
7. Test on the live domain: submit a table reservation, check the mail
   (also the spam folder), tap "Bestätigen", confirm on the page, check the
   guest mail. Do the same with "Ablehnen" and an English submission.

## Local checks

`php -l` on each file; start with
`CAYS_CONFIG=/path/to/config.php php -S 127.0.0.1:8099 -t server -d sendmail_path="/path/to/fake-sendmail.sh -t -i"`
(a script that writes the mail to a file) and post JSON to
`/api/reservation.php`.

## Keep the Vercel build working

Without `VITE_BACKEND` the forms keep using Web3Forms, so the temporary Vercel
site is not affected.
