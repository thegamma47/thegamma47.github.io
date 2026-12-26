# Abhay Rajpoot (`thegamma47`)

Freelance portfolio of **Abhay Rajpoot**, built with Next.js App Router, TypeScript, and Tailwind CSS v4.

- **GitHub Pages:** [https://thegamma47.github.io](https://thegamma47.github.io)
- **Vercel:** [https://abhayrajpoot47.vercel.app](https://abhayrajpoot47.vercel.app)
- **GitHub:** [https://github.com/thegamma47](https://github.com/thegamma47)
- **LinkedIn:** [https://www.linkedin.com/in/abhayrajpoot7380/](https://www.linkedin.com/in/abhayrajpoot7380/)

## Content & Architecture

- Portfolio profile, experience, projects & articles: [`src/data/portfolio.ts`](src/data/portfolio.ts)
- Home page order: projects with `tier: "spotlight"` lead, `"selected"` follow, the rest are only on `/projects`
- Hidden-message hero: [`src/components/Reveal.tsx`](src/components/Reveal.tsx); how its pictures were made: [`docs/images.md`](docs/images.md)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview locally.

## Build & Verify

```bash
npm run lint
npm run build
```
