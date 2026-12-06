# CLAUDE.md — Huntsman Community Website

## Purpose
Campaign site for local residents **objecting** to the proposed housing development on The Huntsman Sports Ground / Moorehead Way (Royal Borough of Greenwich). All content must support the objection: factual, well-sourced, persuasive, and civil. Never present the developer's case uncritically; never make claims that can't be backed by a cited document.

- Domains: thehuntsman.org.uk (canonical), mooreheadway.org.uk
- Repo: github.com/AdrianChallinorOsiris/huntsmanweb
- Owner/approver: Adrian

## Rules of engagement
| Allowed | Requires Adrian's explicit OK |
|---|---|
| Edit site source in this repo | `git commit` / `git push` |
| Edit/add files in the Dropbox folder (below) | **Publishing to production** (running `./deploy` or copying to Bastet) |
| Build/preview locally | Anything outward-facing (emails, social posts) |

Never publish a new version of the site without explicit authority for *that* release.

## Source material (Dropbox)
`/Users/adrian/Library/CloudStorage/Dropbox/Huntsman/`
| Folder | Contents |
|---|---|
| `Planning Application/` | Full set of developer application docs (~80 PDFs: D&A statement, daylight/sunlight, transport, BNG, drainage, viability, etc.) — primary evidence for objections |
| `Documents/` | Claude-drafted docs: Formal Objection, "What You Need to Know", Consultation Extension request |
| `Historical/` | Local Plan (core strategy + Reg 18 draft), Kidbrooke SPD, 2014 planning appeal, Upper Tribunal 2015/2017 decisions, earlier objection letters, before/after images |
| `MC filming/` | Video production brief, shot list, script, Google Earth stills |

Video: https://vimeo.com/1253043332

When citing, reference the specific document (and page/paragraph where possible). Use `<Footnote>` for sources on site pages.

## Stack
Nuxt 3 + Tailwind + Nuxt Content 2, static-generated (`nuxt generate`). GA4 via `nuxt-gtag` (enabled only when `NUXT_PUBLIC_GTAG_ID` set in `.env`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static output → .output/public
npx serve .output/public   # preview the static build
```

## Layout
| Path | Role |
|---|---|
| `pages/` | One file per route: `index`, `about`, `about-the-proposals/`, `why-object`, `history-of-the-site`, `documents`, `letters`, `contact`, `news/` |
| `components/` | `AppHeader`, `AppFooter`, `DocumentCard`, `NewsCard`, `Footnote` |
| `data/documents.ts` | Documents list (title, summary, url) |
| `content/news/*.md` | News items (frontmatter: title, description, date) |
| `documents/` | PDFs (title plan/register, RBG MOL review) |
| `public/`, `images/` | Site photos, WhatsApp QR |
| `server/api/join-whatsapp.post.ts` | Nodemailer endpoint (SMTP creds from env) |
| `nuxt.config.ts` | SEO meta, prerender route list, runtimeConfig |

New routes must be added to `routeRules` in `nuxt.config.ts` to be prerendered.

## Deployment (Bastet)
Static files are served from Bastet (`/Data/www/huntsman`). `./deploy` runs `npm run generate` then `rsync` over SSH to `bastet:/Data/www/huntsman/` (no `--delete`). `./deploy --dry-run` shows what would change. Don't deploy through the NFS automount (`/System/Volumes/Data/mnt/Data`): the Mac user is uid 501, but files on Bastet belong to uid 1000, so it's read-only. **Only run a real deploy with Adrian's explicit approval.**

## Known issues / gotchas
- Static site only: no server routes. Contact (WhatsApp join) and Letters use `mailto:` links.
- Application facts (ref, officer, dates, counts) live in `data/application.ts`; letter templates in `data/letters.ts`. Update there, not in pages.
- Nuxt Content is **v2**: use `queryContent()`, not v3 `queryCollection()`.
- Production server is case-sensitive: image/document paths must match filename case exactly.
- `dist` symlink points at a stale path (`/Users/adrianchallinor/...`).
- README still describes Vercel/Netlify hosting — partly aspirational.
- `output.tar` (8 MB) is committed build output — candidate for removal.
- `.env` holds secrets; never commit it or echo its contents.

## Conventions
- Commits: conventional (`feat:`, `fix:`, `docs:`); use `docs:` for copy/content changes.
- British English throughout (Royal Borough of Greenwich audience).
- Keep tone factual and neighbourly; planning objections carry weight only on material planning considerations (Local Plan policy, MOL/open space, heritage, daylight, transport, density, ecology) — prefer these over subjective complaints.
- Names of residents/contacts on the site are by consent only; don't add personal details.
