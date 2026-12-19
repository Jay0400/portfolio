# Jay Karki · Portfolio

Personal portfolio of Jay Karki, AI Engineer (agentic AI, hybrid RAG and AI security).

Built with Next.js (App Router, TypeScript), Tailwind CSS, Framer Motion and Lenis.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Update content

All personal, experience, project and stack content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).

To show a real screenshot for a project, put the image in `public/previews/` and set `preview: "/previews/<file>.png"` on that project. Without one, the site draws an architecture card from the project's flow.

## Build

```bash
npm run build
```

## Deploy

```bash
npx vercel --prod
```
