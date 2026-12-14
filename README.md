# doublezlabs.com

Company website for **Double Z Labs**. It is a one-page static site built with Next.js (App Router, React, strict TypeScript) and served from a Cloudflare Worker with static assets.

- No tracking scripts, no cookies, no third-party requests. Fonts are self-hosted through `next/font`.
- All copy lives in [`src/content/site.ts`](src/content/site.ts). Edit text there; the components only handle layout.

## Requirements

- Node.js ≥ 20.9 (developed on Node 26)
- npm

```sh
npm install
```

## Scripts

| Command             | What it does                                                                                             |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| `npm run dev`       | Next.js dev server with hot reload at http://localhost:3000                                              |
| `npm run build`     | Static export to `./out` (prerendered HTML, sitemap, robots, OG image)                                   |
| `npm run preview`   | Builds, then serves `./out` on the **Workers runtime** locally (`wrangler dev`) at http://localhost:8787 |
| `npm run typecheck` | Generates Next route types and runs `tsc --noEmit`                                                       |
| `npm run lint`      | ESLint (`eslint-config-next` core-web-vitals + TypeScript, Prettier-compatible)                          |
| `npm run format`    | Prettier, write mode (`format:check` to verify only)                                                     |
| `npm run deploy`    | Builds and deploys with `wrangler deploy` (see below)                                                    |

`npm run preview` is the closest match to production. It applies `public/_headers` and serves `404.html` with a real 404 status for unknown paths. `next dev` does neither.

## Project layout

```
src/
  app/            layout (metadata, fonts), page, not-found, sitemap.ts, robots.ts,
                  opengraph-image.tsx / twitter-image.tsx, favicon + icons
  components/     Header, Footer, Section, ButtonLink
    sections/     Hero, Problem, Services, Process, Founder, Contact (+ CSS modules)
  content/site.ts typed site copy
public/
  brand/logo.png  logo used in the header and hero
  _headers        security headers + cache rules, applied by Workers static assets
wrangler.jsonc    assets-only Worker: serves ./out
brand/            original brand files (not served)
```

## Deploying to Cloudflare

The site is an **assets-only Worker**. `wrangler.jsonc` has no `main` script; it uploads `./out` with:

- `not_found_handling: "404-page"`: unknown paths get `out/404.html` with status 404.
- `html_handling: "auto-trailing-slash"`: `/foo` serves `foo.html`, and `/index.html` redirects to `/`.

First deploy:

```sh
npx wrangler login     # opens a browser to authorise Wrangler with your Cloudflare account
npm run deploy         # next build && wrangler deploy
```

The Worker is then live at `https://doublezlabs.<your-subdomain>.workers.dev`.

## Custom domain: doublezlabs.com

> ⚠️ **Read the email section below before changing anything.** Attaching the domain means moving its DNS to Cloudflare.

A Worker [Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) requires `doublezlabs.com` to be an **active zone in your Cloudflare account**. The domain is registered at Porkbun, so that means:

1. In the Cloudflare dashboard, **Add a domain** → `doublezlabs.com` (Free plan). Cloudflare scans and imports the existing DNS records.
2. **Before changing nameservers**, check that the imported records include everything in the email section below. Add any that are missing.
3. In Porkbun, replace the nameservers with the two Cloudflare gives you. Wait until the zone shows **Active**.
4. Uncomment the `routes` block in `wrangler.jsonc`:
   ```jsonc
   "routes": [
     { "pattern": "doublezlabs.com", "custom_domain": true },
     { "pattern": "www.doublezlabs.com", "custom_domain": true }
   ]
   ```
   Then run `npm run deploy`. Cloudflare creates the DNS records and TLS certificates for both hostnames. Remove any existing apex `A`/`AAAA` or `www` `CNAME` records first (for example Porkbun's parking records). A Custom Domain can't be created on a hostname that already has a CNAME.
5. Optional: make `www` redirect to the apex instead of serving the same content. Drop the `www` route and add a Cloudflare **Redirect Rule** (`www.doublezlabs.com/*` → `https://doublezlabs.com/${1}`, 301), with a proxied DNS record for `www`.

### Email forwarding (zhen@doublezlabs.com) must keep working

Email forwarding runs on **Porkbun** today and depends on DNS records in the Porkbun zone. When the nameservers move to Cloudflare, Porkbun's DNS stops answering. **Email breaks unless these records exist in Cloudflare DNS before the switch.** Porkbun's email forwarding itself keeps working; it only needs the records to resolve.

Recreate these in Cloudflare → DNS (all **DNS only**; MX and TXT can't be proxied anyway):

| Type | Name | Content                                | Priority |
| ---- | ---- | -------------------------------------- | -------- |
| MX   | `@`  | `fwd1.porkbun.com`                     | 10       |
| MX   | `@`  | `fwd2.porkbun.com`                     | 20       |
| TXT  | `@`  | `v=spf1 include:_spf.porkbun.com ~all` | n/a      |

Also copy **any other TXT/CNAME records** in the Porkbun zone. Examples: `_dmarc` (DMARC), DKIM selectors, and Google/LinkedIn/other site-verification TXT records.

**Before switching, check these values against Porkbun → Domain Management → DNS.** Porkbun's panel is the source of truth; the table above is Porkbun's standard forwarding setup. Lower the TTLs a day ahead if you can. After the switch, send a test email to `zhen@doublezlabs.com` from an outside account.

## Moving to server features later (OpenNext)

The site is a static export today. To add API routes or a contact form, switch to the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare). The components and content don't depend on static export, so they stay as they are.

1. `npm install @opennextjs/cloudflare` and add `open-next.config.ts`:
   ```ts
   import { defineCloudflareConfig } from "@opennextjs/cloudflare";
   export default defineCloudflareConfig();
   ```
2. In `next.config.ts`, remove `output: "export"` and `images.unoptimized`.
3. In `wrangler.jsonc`, add `"main": ".open-next/worker.js"` and `"compatibility_flags": ["nodejs_compat"]`. Set `assets` to `{ "directory": ".open-next/assets", "binding": "ASSETS" }`.
4. Change the scripts: `"preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview"` and `"deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy"`.
5. Move the security headers from `public/_headers` into `next.config.ts` `headers()`. Remove the `force-static` exports where dynamic behaviour is wanted.
6. Add server code, for example `src/app/api/contact/route.ts`.

Check the current OpenNext docs when you do this. Cloudflare's Next.js guide now also documents vinext as an option.
