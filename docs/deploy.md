# Deploying to Vercel

The site is a standard Next.js app hosted on Vercel (Hobby plan). `main` deploys to production and
every PR gets a preview deployment. The home server runs only the LLM (see `server/`), never the site.

## One-time setup

1. In Vercel, choose **Add New > Project** and import the `iamMikeLe/mikele-portfolio2026` repository.
2. Leave the framework preset on **Next.js**. The defaults are right: install `npm install`, build
   `npm run build`, no output directory override.
3. Under **Settings > Git**, set the production branch to `main`. Pull requests (against `develop` or
   any other branch) then get preview deployments, and Vercel comments the preview URL on the PR.
4. Deploy once and open the `*.vercel.app` URL to check the site.

## Domain

1. In **Settings > Domains**, add the site's domain (and `www.` if wanted; Vercel redirects one to the other).
2. At the DNS provider, add the records Vercel shows: an `A` record for the apex domain and a `CNAME`
   for `www`. Use the exact values from the Domains page, as they can change.
3. Wait until the Domains page shows the domain as valid. Vercel issues the HTTPS certificate on its own.
4. Open `https://<domain>` and check that the padlock shows and `http://` redirects to `https://`.

## Environment variables

The site needs none today. When the chat exists (waves 5-8 of the delivery plan, paused), add these in
**Settings > Environment Variables** for Production and Preview:

| Name                | Purpose                                     |
| ------------------- | ------------------------------------------- |
| `LLM_SERVER_URL`    | Address of the LLM server's HTTPS endpoint  |
| `LLM_SERVER_SECRET` | Shared secret the LLM server checks         |

They are read only in server code (`src/app/api/`), so never prefix them with `NEXT_PUBLIC_`. Changes
apply to the next deployment; redeploy to pick them up. Never commit real values.

## Rolling back

1. Open the project's **Deployments** tab.
2. Find the last good production deployment, open its menu and choose **Promote to Production**
   (or **Instant Rollback**).
3. The domain switches back at once without a rebuild. Then fix the problem on a branch and merge it.

Rolling back stops automatic promotion of new deployments until you promote one again, so promote the
fixed deployment when it is ready.
