# Muhammad Mohtashim — Portfolio

An animated, scroll-driven portfolio built with Next.js (App Router), TypeScript,
Tailwind CSS v4, and Framer Motion.

## Design concept

An "engineering console" theme, built for a backend-minded full-stack engineer:

- **Hero** — a typed terminal boot sequence (whoami, role, status check).
- **About** — bio next to a `specs --show` key/value readout.
- **Stack** — grouped tool chips + animated `top`-style usage meters.
- **Experience** — a git commit-log timeline (one commit per role, diff-style bullets).
- **Work** — accomplishments as "deployed services" status cards, plus education.
- **Contact** — a terminal-style contact card with direct email/phone links.

Palette: near-black #0d1117 background, mint-teal #7de8c6 primary accent,
copper #e8a672 secondary accent. Type: Space Grotesk (display), Inter (body),
JetBrains Mono (labels/terminal). All scroll reveals use whileInView (IntersectionObserver
under the hood) and respect prefers-reduced-motion.

## Getting started

npm install
npm run dev

Open http://localhost:3000

## Editing your content

All resume content lives in one place: src/data/resume.ts — edit profile info,
stack, skill meters, experience, accomplishments, and education there. Your photo
is at public/mohtashim.jpeg; swap the file (keep the same name) or update the
photo path in resume.ts.

## Build for production

npm run build
npm start

## Deploy

Push to GitHub and import the repo on Vercel (vercel.com/new) — zero config needed.
