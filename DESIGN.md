# DESIGN.md — Closure Point Solutions Design System

## Brand Aesthetic
Editorial-meets-operational confidence: warm sage-tinted paper grounds paired with deep forest olive surfaces, serif editorial headlines, and crisp tabular/mono labels.

## Color Tokens (`src/index.css`)
- `--primary`: `#1b2e0b` (Deep Forest Olive — dark section backgrounds, primary buttons, light-bg headlines)
- `--secondary`: `#3d5a25` (Mid Olive — italic serif emphasis, secondary hover)
- `--accent`: `#558b2f` (Leaf Olive — borders, active indicators on light surfaces)
- `--accent-on-dark`: `#a8d481` (High-contrast Sage — small labels, accents, and links on `#1b2e0b`, ≥ 8:1 WCAG AA)
- `--text-primary`: `#0a0a0a` (Near-black body copy on light backgrounds)
- `--text-secondary`: `#2c2c2c` (Secondary body copy on light backgrounds)
- `--text-on-dark`: `#f5f9f1` (Primary text on `#1b2e0b`)
- `--text-on-dark-muted`: `rgba(245, 249, 241, 0.82)` (Secondary text on `#1b2e0b`, ≥ 4.5:1 WCAG AA)
- `--bg-dark`: `#f1f8e9` (Light Sage Canvas)
- `--bg-card`: `rgba(255, 255, 255, 0.82)` (Frosted panel surface)

## Typography
- **Display (`--ff-d`):** `'Playfair Display', Georgia, serif`
- **Body (`--ff-b`):** `'Outfit', sans-serif`
- **Mono / Labels (`--ff-m`):** `'DM Mono', monospace`

## Guardrails
- Minimum WCAG 2.1 AA contrast (`4.5:1` normal text, `3:1` large text/UI).
- Use `100dvh` instead of `100vh` for viewport-height sections.
- No emojis in UI chrome or section headers; use `lucide-react` icons consistently (`strokeWidth={1.5}`).
- No custom cursor replacements; respect `prefers-reduced-motion`.
