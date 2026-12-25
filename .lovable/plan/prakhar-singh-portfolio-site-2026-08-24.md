# Prakhar Singh — Portfolio Site

A single-page, dark "Midnight Indigo" portfolio built from your resume, with a working contact form.

## Look and feel

- Palette: near-black navy background (#0a0a1a), layered panels (#141432 / #1e1e5a), electric indigo accent (#4f46e5) with a subtle glow.
- Type: Space Grotesk headings, DM Sans body.
- Motion: soft fade/rise on scroll, glow-on-hover cards, animated gradient in the hero. Restrained, not bouncy.

## Sections (in order)

1. **Hero** — name, one-line positioning ("CS undergrad at BMSIT&M + IIT Madras, shipping AI products end-to-end"), quick links to GitHub / LinkedIn / email, single CTA scrolling to projects.
2. **About** — condensed profile summary from the resume.
3. **Education** — BMSIT&M (BE CSE, 2024–2028) and IIT Madras (BS Data Science, 2024–2028) as a two-card row.
4. **Experience** — AI Product Developer, early-stage AI startup (2024–2025) with the two bullets.
5. **Projects** — 5 cards: GlycoSense, AI Smart Timetable Generator, ClauseWise, CamTrace, VyTal. Each shows year, tech-stack chips, key bullets, live demo link where one exists (GlycoSense, Timetable), and award badges.
6. **Skills** — grouped chips: Languages & Core, Web & Backend, Data/AI/ML, Cloud & Tools.
7. **Achievements** — IEEE Winter of Projects win, 2nd place Cognitive-X Hackathon, LeetCode 70+, GitHub handle.
8. **Contact** — working message form (name, email, message) plus direct links.
9. **Footer** — minimal, name + year.

## Contact form

Lovable Cloud gets enabled to store submissions.

- Table `contact_messages` (name, email, message, created_at) with row-level security: anyone can submit, but only you (via the backend) can read them — visitors can never list messages.
- Submission goes through a server function with validation; success/error shown via toast.

## Technical notes

- Route: rewrite `src/routes/index.tsx` as the portfolio; content sections in `src/components/portfolio/*`.
- Design tokens (indigo palette, glow shadow, gradient) added to `src/styles.css`; fonts loaded via `<link>` in `__root.tsx`.
- SEO head on the index route: title/description/og/twitter tuned for "Prakhar Singh — AI & Full-Stack Developer".
- No resume PDF hosted, per your choice.

## Notes

- Email/LinkedIn: the resume links them as text only, so I'll wire GitHub (Kshtiz-Debug) and the phone number, and use a placeholder mailto/LinkedIn URL you can correct — tell me the exact addresses and I'll drop them in.
