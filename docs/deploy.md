# Deploying to Vercel

The site is a standard Next.js app hosted on Vercel (Hobby plan). `main` deploys to production and
every PR gets a preview deployment. The home server runs only the LLM (see `server/`), never the site.

## First release to `main`

`main` is behind `develop` and still has the old monorepo setup, so a production build from it fails at
`npm install`. Before the first production deploy, open a PR from `develop` into `main` and merge it.

Each merge into `main` gets a dated tag (`vYYYY.MM.DD`, with `.2`, `.3` for further releases the same
day) and a GitHub release with generated notes. Use them to see what went live and when.

## One-time setup

1. In Vercel, choose **Add New > Project** and import the `iamMikeLe/mikele-portfolio2026` repository.
2. Leave the framework preset on **Next.js**. The defaults are right: install `npm install`, build
   `npm run build`, no output directory override.
3. Under **Settings > Git**, set the production branch to `main`. Pull requests (against `develop` or
   any other branch) then get preview deployments, and Vercel comments the preview URL on the PR.
4. Set the project's Node.js version (**Settings > Build and Deployment**) to 24.x, to match CI and
   `.nvmrc`. `engines.node` in `package.json` (`>=22.22.2 <25`) overrides this setting, and Vercel
   builds with the newest major it allows, so raise both together.
5. Once the first release above is merged, Vercel builds production from `main`. Open the
   `*.vercel.app` URL to check the site. Until then, `develop` changes appear only as previews.

## Web Analytics

The layout renders `<Analytics />` from `@vercel/analytics`. It uses no cookies, so no consent banner is
needed, and it sends no data in development or tests (in development it loads a debug script that only logs
events to the browser console). To see data, open the project's **Analytics** tab
in Vercel and choose **Enable** (free on Hobby; only the project owner can do this). Then open a preview
or production deployment and check that the network tab shows a request to `/_vercel/insights`.

## Domain

`mike-le.info` and `www.mike-le.info` (308 redirect to the apex) are attached to this project under
**Settings > Domains**. DNS stays with the current third-party provider, where the apex `A` record and the
`www` `CNAME` already point at Vercel, so no record needs changing. Don't move the nameservers to Vercel,
and don't touch the `eatwith.` and `fotbal.` records or the MX records. Vercel renews the HTTPS
certificate on its own.

The domain moved here from the old `mikele-mono-portfolio2024` project with **Move** on that project's
Domains page (or `POST /v1/projects/{project}/domains/{domain}/move`). Moving it back the same way
undoes it.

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

Vercel's behaviour at the time of writing:

1. Open the project's **Deployments** tab.
2. **Instant Rollback** switches production back to the previous production deployment at once,
   without a rebuild. On Hobby it only reaches the previous production deployment.
3. **Promote to Production** on an older or preview deployment starts a new production build.
4. Then fix the problem on a branch and merge it. After an Instant Rollback, new deployments are not
   promoted automatically until you promote one.
