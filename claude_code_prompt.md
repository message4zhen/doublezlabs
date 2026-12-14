Build the company website for **Double Z Labs** in this folder and get it ready to deploy on Cloudflare.

## About the company

- Double Z Labs is an AI engineering consultancy. We help founders and product teams take agentic AI from prototype to reliable production.
- Pitch: most AI agents work in a demo and break in the real world. We build the harness around the model that makes them dependable: tool use, memory, guardrails, evaluations, observability, and cost and latency control.
- Services:
  1. Design and build multi-step AI agents (LangGraph, LangChain Deep Agents, MCP)
  2. Evaluation, tracing and monitoring so quality is measurable (LangSmith)
  3. Productionize and operate agents: incident response, model and prompt versioning
  4. Data platforms that AI runs on (Snowflake, Spark, Kafka, AWS)
- Founder: Zhen Zhou, an engineering leader with 20+ years building data platforms and AI systems at Genius Sports, MediaMath and HookLogic (Criteo), including pipelines at 300B+ events a day. Based in New York.
- Contact: zhen@doublezlabs.com (use a mailto: link). LinkedIn: https://www.linkedin.com/company/doublezlabs
- Domain: doublezlabs.com

## What to build

A simple, fast, one-page site with these sections: hero (name, one-line pitch, "Get in touch" button), the problem we solve, services (4 cards), how we work (short 3-step: assess → build → operate), about the founder, and a contact section. Add a footer with the email, the LinkedIn link and © 2026 Double Z Labs.

Also add:

- A 404 page.
- SEO basics: title, meta description, Open Graph and Twitter tags, canonical URL, robots.txt and sitemap.xml.
- A favicon.

## Look and feel

- Pixel-art / terminal style that matches the brand. The logo is a pixel-art green "Z" with a red superscript "2" on black.
- Colors: black #101012 background, green #2ECC71, red #E8303E, off-white #F0F0EB. No other accent colors.
- Use a monospace font for headings (for example JetBrains Mono or IBM Plex Mono, self-hosted) and a clean sans for body text.
- Mobile-first and responsive. Meet WCAG AA contrast and use semantic HTML.
- Use no tracking scripts or cookies.
- Logo and favicon files are in ./brand/:
  - doublezlabs_logo_400.png
  - favicon.ico
  - linkedin_banner_v3_1128x191.png

## Tech

- Use Next.js (App Router) with React and TypeScript, with strict TypeScript settings.
- Start with a fully static build (`output: 'export'`), so every page is prerendered HTML. Set the SEO, Open Graph and Twitter tags through the Next.js Metadata API, and generate `sitemap.xml` and `robots.txt` with Next's file conventions.
- Structure it so it can later move to server features (API routes, a contact form) via the OpenNext Cloudflare adapter (`@opennextjs/cloudflare`) without a rewrite. Don't add that adapter now unless the static export can't do something we need.
- Keep dependencies minimal. Use plain CSS or CSS modules rather than a UI kit. Make sections small, typed components with the content kept in a typed data file, so copy changes are easy. Use `next/font` for self-hosted fonts.
- Add ESLint and Prettier, plus a `typecheck` script.
- Deploy the static output as a Cloudflare Worker with static assets, using Wrangler and a `wrangler.jsonc` config. Check Cloudflare's current Next.js docs before you start.
- Add npm scripts: `dev`, `build`, `preview` (the built site on the Workers runtime), `typecheck`, `lint` and `deploy`.
- Add a README with how to run it locally, how to deploy it, and how to attach the custom domain doublezlabs.com.

## How to work

1. First propose the file structure and a short wireframe of the sections, and wait for my OK.
2. Then build it and run it locally so I can review it in the browser.
3. Do not deploy, log in to Cloudflare, or change any DNS until I say so.

## Important: email forwarding

Email forwarding for zhen@doublezlabs.com runs on Porkbun today. If connecting the domain to Cloudflare means moving nameservers or changing DNS, warn me first. Then list exactly which MX and TXT records must be recreated so email keeps working.
