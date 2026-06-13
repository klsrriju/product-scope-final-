# ProdScope AI — Product Requirements Document

## Original Problem Statement
Build **ProdScope AI** — a Startup Intelligence Operating System. NOT a dashboard / SaaS admin / ChatGPT clone. A premium product experience that feels like Apple Intelligence, Arc Browser, Linear, Stripe Sessions, Notion Calendar, Figma. Reference: https://klikko.in/ (premium dark aesthetic, layered sections, bold typography).

Tagline: **Build Less. Know More.**

## Architecture
- **Frontend**: React 19 + React Router 7 + Framer Motion + Tailwind + Shadcn UI components
- **Backend**: FastAPI + Motor (MongoDB) — minimal mock endpoints for now
- **Theme**: Ultra Premium Dark Mode — #070707 void, #0F1117 surface, #6D5DFB violet, #00C2FF cyan
- **Fonts**: Cabinet Grotesk (display) · Satoshi (body) · JetBrains Mono (labels)

## User Personas
- **The Scaling EM** — Engineering Manager, Series B, wants to cut meeting load and catch sprint risk
- **The Remote Staff Eng** — protects deep work, hates synchronous tools
- **The Founding CTO** — Seed-stage, wants signal one sprint ahead

## What's Implemented (v1 — Feb 2026)
### Landing Page
- Mouse-reactive Intelligence Core (SVG, 36-node sphere with magnetic parallax)
- Hero: "Build Less. Know More." with massive Cabinet Grotesk typography + glow gradients
- Master Plan section (3 numbered steps inspired by Klikko)
- 7 Module preview cards with hover glow
- Manifesto + CTA + Footer
### Command Center (post-login shell)
- Floating Dock (Arc Browser / VisionOS magnetic icons)
- Intelligence Feed (live stream with colored signal dots)
- 7 module spaces:
  1. **Overview** — radial Intelligence Graph (8 nodes around central core)
  2. **Product DNA** — neural sphere + identity grid
  3. **Market Radar** — concentric radar with sweeping arc + competitor signals + inspector
  4. **Feature Genome** — DNA strand SVG + feature grid by tier (common / differentiator / gap)
  5. **Persona Lab** — synthetic profiles with goals/pain/motivations + interview modal
  6. **Simulation Chamber** — 36-week particle ecosystem with timeline scrubber
  7. **Threat & Opportunity Engine** — network graph with red/cyan nodes
  8. **Launch Command** — strategy + GTM phases + pricing + roadmap
### Backend
- `/api/health`, `/api/intel/profile`, `/api/intel/feed`, `/api/status`

## Prioritized Backlog
### P0 (next)
- Wire real AI (Claude Sonnet 4.5 / GPT-5.2 via Emergent LLM key) for Product DNA generation, persona interview chat, threat synthesis
- Auth (Emergent Google or JWT) — gate Command Center
- Persistent intelligence profiles per user (Mongo collection)
### P1
- Real-time competitor monitoring jobs (scheduled scraping/search)
- Export Launch brief as PDF
- Mobile gesture-first companion view
### P2
- Multi-startup workspaces
- Public read-only intelligence reports for shareability
- Real LLM-powered persona interview with streaming responses

## Next Action Items
- Validate visual quality with screenshot + testing agent
- Gather user feedback on which module to deepen first with real AI
- Wire backend `/api/intel/feed` to frontend (currently mocked client-side)
