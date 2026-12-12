<p align="center">
  <img src="public/brand/bugchase-mark.png" alt="BugChase" height="72" />
</p>

<h1 align="center">BugChase × GCCI: Integrated ERP Proposal</h1>

<p align="center">
  An interactive, scroll-driven proposal website for the <b>Gujranwala Chamber of Commerce &amp; Industry (GCCI)</b> integrated ERP, prepared by <b>BugChase</b>.<br/>
  Built with Next.js 16, Tailwind CSS 4 and React Bits. Exported as a fully static page, ready for Vercel.
</p>

---

## What this is

A presentation for GCCI's decision-makers that replaces a slide deck. It covers what GCCI needs, how the proposed system answers each need, proof from ERPs we have already shipped, and a clear plan and price.

| # | Section | What it shows |
|---|---|---|
| — | **Hero** | "One record. Every desk. Fully traceable." over an interactive particle field |
| 01 | **The challenge** | Why paper and separate desks put a chamber's trust at risk |
| 02 | **The solution** | 35 modules and 21 accounting areas in 7 areas, on one shared record |
| 03 | **How work flows** | One member firm's path through five desks, step by step |
| 04 | **Live demo** | The working GCCI ERP demo expands to full screen as you scroll |
| 05 | **Integrity by design** | Two-officer approvals, a protected ledger, nightly digests, OTP step-up |
| 06 | **Proof, not promises** | CopperSync (Nashad Metal), GMS Fans ERP, the GCCI demo and BugChase.com; click any screen for details |
| 07 | **Discovery package** | What GCCI receives first: a 4-week discovery, an accounting proof, the integrity design, ownership and exit terms |
| 08 | **Plan & price** | Discovery PKR 115,000 · implementation target PKR 3.5–4.0m · 44–52 weeks · milestones · support |
| 09 | **Team** | The named people accountable for delivery |
| 10 | **Next step** | The call to approve discovery |

## Quick start

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev -- -p 3200
```

Open <http://localhost:3200>.

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (static) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

### Presenting

| Key | Action |
|---|---|
| `→` · `PageDown` · `Space` | Next section |
| `←` · `PageUp` · `Shift+Space` | Previous section |
| Dots on the right | Jump to any section |
| `Esc` | Close an open project or document panel |

## Deploy to Vercel

1. Import this repository at <https://vercel.com/new>. Vercel detects Next.js; no build settings need changing.
2. Optionally set these environment variables:

| Variable | Used for | Default |
|---|---|---|
| `NEXT_PUBLIC_DEMO_URL` | The "Open the live demo" button: the hosted URL of the GCCI ERP demo | `https://gcci-demo-psi.vercel.app/website` |
| `NEXT_PUBLIC_CONTACT_HREF` | The "Approve discovery" button, e.g. `mailto:…` or a WhatsApp link | Scrolls to the discovery package |

3. Deploy. Pushes to `main` redeploy automatically.

The CLI also works: `npx vercel` for a preview, then `npx vercel --prod`.

## Editing content

All copy lives in one file, **[`lib/content.ts`](lib/content.ts)**: challenges, module areas, journey steps, controls, projects, the proposal package, phases, milestones and team. Edit the text there; the components only handle layout.

### Images

| File | Used for |
|---|---|
| `public/work/gcci.png` | GCCI ERP demo: the carousel and the full-screen demo reveal |
| `public/work/coppersync.png` | CopperSync, the ERP for Nashad Metal |
| `public/work/gms.png` | GMS Fans ERP |
| `public/work/bugchase.png` | BugChase cover |
| `public/brand/bugchase-mark.png` | BugChase logo in the navbar and footer |
| `public/brand/bugchase-icon.png` | Browser-tab icon |
| `public/brand/gcci-logo.png` · `gcci-emblem.png` | GCCI branding |

To swap a screenshot, overwrite the file and keep its name. Landscape images of about 1900×860 suit the carousel.

## Project structure

```
app/
  layout.tsx          fonts (Inter, Sora, JetBrains Mono: self-hosted, OFL), metadata
  page.tsx            composes the sections in order
  globals.css         theme tokens and shared section, card and button styles
components/
  bits.ts             typed entry point for the React Bits components (canvas/WebGL ones load client-side)
  site/
    Hero.tsx          navbar + hero
    Story.tsx         challenge, solution, journey, demo, integrity
    Offer.tsx         work gallery, discovery package, plan & price, team, close
    Rail.tsx          section rail, presenter keys, bottom blur
    useInView.ts      starts intros only once a section is on screen
  *.jsx / *.css       React Bits components (installed via the shadcn registry)
lib/content.ts        all copy and data
public/               screenshots and brand assets
```

## How the animation is used

Each React Bits component appears once, where it supports the point being made:

| Component | Where | Why |
|---|---|---|
| CardNav | Navbar | Expanding menu cards: The case / The proof / The offer |
| Antigravity | Hero background only | Particle ring that reacts to the cursor |
| BlurText | Hero headline | First impression |
| Magnet | Main hero button | Draws the eye to the primary action |
| CircularText | Hero scroll badge | Scroll cue |
| AnimatedContent | Challenge, Integrity and Team cards | Quiet staggered reveals |
| TechText | "35 + 21" | The headline numbers, drawn like a spec sheet |
| MagicBento | Module areas | Seven areas with every module listed |
| ScrollExpand | Live demo | The demo grows to full screen as you scroll |
| CodeSlots | Integrity | An officer's one-time code types itself in and verifies |
| FlexCarousel | Our work | Drag through real ERP screens; click for the full story |
| LogoLoop | Under Our work | Portfolio and technology strip |
| Folder | Discovery package | Open it to see the four deliverables |
| GradualBlur | Bottom edge of the page | Soft fade under the content |
| ParticleText | "Let's build it." | The closing line |
| ClickSpark | Closing buttons | Feedback on the final call to action |

Motion is reduced automatically for visitors with *prefers-reduced-motion* enabled.

## Tech stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Motion · OGL (WebGL) · lucide-react · React Bits

---

<p align="center">Prepared by <b>BugChase</b> for the Gujranwala Chamber of Commerce &amp; Industry · 2026</p>
