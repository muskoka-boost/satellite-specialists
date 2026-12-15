# Deploying satellitespecialists.ca

Every push to `main` uploads the changed files to the live site over FTPS
(`.github/workflows/deploy.yml`). Only changed files are sent; the action keeps a
`.ftp-deploy-sync-state.json` on the server to know what changed.

## One-time setup

1. **FTP account.** The workflow connects to `ftp.satellitespecialists.ca` as
   `yaberdaber@satellitespecialists.ca` (set in `.github/workflows/deploy.yml`).
   Make sure that account exists in cPanel → FTP Accounts.
2. **GitHub → repo Settings → Environments → New environment** named `production`.
   Add one environment secret, `FTP_PASSWORD`, with that FTP account's password.
   It is the only secret; the server and username are plain text in the workflow.
3. **Upload folder.** The workflow uploads to `public_html/` relative to the FTP
   account's home. If the FTP account's directory *is* the web root already, add a
   repo variable (Settings → Secrets and variables → Actions → Variables)
   `FTP_SERVER_DIR` = `./`. For an addon domain on another cPanel, set it to that
   domain's folder (e.g. `satellitespecialists.ca/`).
4. **Actions → Deploy to cPanel (FTP) → Run workflow** to do the first upload.

## Day to day

Edit, commit, push to `main` → the site updates in about a minute. Watch it under
the **Actions** tab; a red ✗ means the upload failed and the live site is unchanged.

Notes:
- Files on the server that were never in this repo are left alone (nothing is
  wiped). A file deleted from the repo *after* it was deployed is deleted from
  the server on the next deploy.
- The first deploy overwrites any live file with the same name as a repo file
  (e.g. `index.html`). Back up the current site from cPanel File Manager first.
