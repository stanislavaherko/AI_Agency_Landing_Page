# Project memory

## Product intent & audience

- Single-page marketing site for "Northstar Automation," an AI automation agency focused on lead generation.
- One conversion goal: request a "Free Automation Audit" via a single repeated CTA ("Book Your Free Automation Audit") and a front-end-only modal form (no backend; local state, confirmation message on submit).
- Audience: business owners/teams aware of inefficiency but unsure where automation helps most. Tone is credibility-driven, not salesy — no urgency language, hype, fake stats/testimonials, countdowns, or pricing tables.

## Brand personality & voice

- Calm, honest, premium, low-pressure. Explicit anti-pitch positioning ("no sales pitch during the audit," "agency will say if automation isn't a good fit").
- Voice: plain, specific, restrained; emphasizes clarity and buyer control (three post-audit options: do nothing, implement internally, get agency help).

## Visual design & UX direction

- Dark modern aesthetic: near-black backgrounds, warm white primary text, muted gray secondary text, one restrained accent (brass), subtle borders, rounded cards, generous spacing.
- Serif display font for headings with strong hierarchy; Lucide icons only.
- Single CTA component reused across nav, hero, mid-page, and final section; all open the same modal form.
- Subtle workflow visual in hero (Manual work → Bottleneck → Automated workflow → More capacity).
- Minimal animations, smooth scrolling, semantic HTML with anchor sections, visible focus states, responsive across mobile/tablet/desktop; mobile menu in fixed nav.
- Form fields: name, work email, company, website/LinkedIn URL, improvement textarea; submit label "Request My Free Automation Audit"; inline validation; success message replaces form.

## Decisions, constraints & rationale

- Vite + React + Tailwind + lucide-react; `@/` path alias for imports; no extra UI/icon packages.
- Front-end-only per spec: form uses local React state; no backend, no data persistence.
- Single modal reused by every CTA to enforce one conversion path.
- Build and type check pass after initial implementation.

## Open questions & assumptions

- Agency name is a placeholder; real branding, logo, and accent color may change later.
- Privacy/Terms links are placeholders with no target pages yet.
- Form submission is non-functional beyond UI confirmation; backend/email integration deferred.
- No SEO metadata, analytics, or favicon customization done yet.