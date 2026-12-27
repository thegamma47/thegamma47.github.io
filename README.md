# Abhay Rajpoot: portfolio

My portfolio site, for full-time roles and freelance projects.

**Live:** https://abhayrajpoot47.vercel.app (also at https://thegamma47.github.io)

![Home page with a photo that hides a message](docs/home.png)

## Projects on the site

| Project | What it does | Live | Code |
|---|---|---|---|
| **Hide In Hue** | Encrypts a message and hides it in the pixels of a picture | [Open](https://hideinhue.onrender.com) | [Repo](https://github.com/thegamma47/Hide_In_Hue) |
| **CodeSentinel** | AI reviewer that reads a whole GitHub repository | [Open](https://code-sentinel-steel.vercel.app) | [Repo](https://github.com/thegamma47/code-sentinel) |
| **EvalLab** | Runs one prompt on two AI models and scores the answers | [Open](https://evallab-vercel.vercel.app) | [Repo](https://github.com/thegamma47/evallab) |
| **BeforeYouBuy** | Works out what a purchase really costs over the years | [Open](https://buycost.vercel.app) | [Repo](https://github.com/thegamma47/beforeyoubuy) |
| **ReviewShield AI** | Spots customer reviews that look fake, and shows why | [Open](https://reviewshield-ai-18rr.vercel.app) | [Repo](https://github.com/thegamma47/reviewshield-ai) |

## Things to try

- **Drag across the photo on the home page.** There is a real hidden message in it. Download the photo and
  open it in Hide In Hue with the passphrase `hire-abhay` to check.
- **Click the character hanging from my name.** It says something different on each page.
- **Print the resume page.** It has its own print layout, so it saves as a clean PDF.
- Light and dark themes follow your system setting, and animations stop if you prefer reduced motion.

## Built with

Next.js (App Router), React, TypeScript and Tailwind CSS v4. There is no server code, so the same site runs on
Vercel and as a static export on GitHub Pages.

## Where things are

| To change | Edit |
|---|---|
| Profile, services, projects, experience, articles | [`src/data/portfolio.ts`](src/data/portfolio.ts) |
| Which projects lead the home page | `tier` in the same file: `"spotlight"`, then `"selected"`; the rest are only on `/projects` |
| Which projects are on the resume | `onResume: true` in the same file |
| What the hanging character says | `LINES` in [`src/components/HangingPixel.tsx`](src/components/HangingPixel.tsx) |
| The hidden-message photo | [`src/components/Reveal.tsx`](src/components/Reveal.tsx); how the pictures were made: [`docs/images.md`](docs/images.md) |
| Repositories the daily sync should skip | `IGNORED_REPOS` in [`scripts/sync-github.mjs`](scripts/sync-github.mjs) |

A GitHub Action runs once a day and adds new public repositories to `src/data/synced-repos.json`.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Before pushing:

```bash
npm run lint
npm run build
```

Every push to `main` deploys to both Vercel and GitHub Pages.

## Contact

[LinkedIn](https://www.linkedin.com/in/abhayrajpoot7380/) or the [contact page](https://abhayrajpoot47.vercel.app/contact).
