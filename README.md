# Bitra Sri Vyshnavi — Personal Portfolio

> **Where Logic Meets Grace.**  
> *Engineering the Future. Preserving Tradition. Creating with Passion.*

A luxury editorial personal portfolio website for **Bitra Sri Vyshnavi** — third-year B.Tech Computer Science and Engineering student at Velagapudi Ramakrishna Siddhartha Engineering College, 13-year Kuchipudi classical dancer, and artist.

## Features

- **Design System:** Royal Maroon (`#400F20`), Antique Gold (`#D4AF77`), Warm Ivory (`#FAF6EF`), Deep Charcoal (`#151515`), and Dusty Rose (`#D9B8B0`) with Cormorant Garamond, Playfair Display, and Manrope.
- **Cinematic Hero:** Split-screen editorial layout featuring her classical Kuchipudi portrait and a floating casual portrait preview.
- **Three Identities:** Interactive editorial panels for *The Engineer*, *The Dancer*, and *The Artist*.
- **About & Education:** Biography with `13+` Years Kuchipudi highlight and animated vertical education timeline.
- **Technology Portfolio:** Modular section displaying verified foundations and gracefully hiding unpopulated sections until added.
- **Kuchipudi Signature Experience:** Deep maroon heritage showcase with subtle mandala watermark, ghungroo detail card, dance page link (`@_itsvysh_`), and fullscreen lightbox.
- **Art Portfolio & Achievements:** Museum-ready masonry gallery and certificate viewer that stay clean until original assets are added.
- **Curated Gallery & Lightbox:** Dynamic category filtering, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), and touch-swipe support.
- **SEO & Accessibility:** Custom `BSV` monogram SVG favicon, statically generated Open Graph image, `sitemap.xml`, `robots.txt`, and `prefers-reduced-motion` support.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

### Production Build

```bash
npm run build
npm run start
```

## Editing Portfolio Content

- **Personal info, education, skills, projects, performances, achievements & links:** `src/config/portfolio.ts`
- **Image manifest & gallery categories:** `src/config/images.ts`
- **Add new images under:** `public/images/{portraits,dance,art,education,certificates,gallery}/`

## Deployment

Deploy directly to [Vercel](https://vercel.com/) by importing this GitHub repository with the default Next.js build settings (`npm run build`). Update `personal.siteUrl` in `src/config/portfolio.ts` to match the live domain.
