# Portfolio redesign — Palermo-inspired

**Date:** 2026-11-15
**Status:** Approved in brainstorming, pending spec review

## Goal

Make the portfolio simpler, more precise, and fast to scan, while still looking polished. Visual direction is taken from Profound's Palermo design system (https://palermo.tryprofound.com/docs/get-started): neutral surfaces, a text-gray hierarchy, hairline borders, shadow-as-border elevation, compact type, and color used only as accent.

Palermo is not a published package, so we recreate its tokens ourselves in Tailwind v4. No new dependencies.

## Non-goals

- No changes to `chatbot-backend/` or the chatbot's request/response logic.
- No content rewrite beyond what layout requires (copy stays as-is unless noted).
- No routing changes; still a single page plus the 404 route.

## Decisions

| Topic | Decision |
|---|---|
| Direction | Go all in on Palermo's neutral look; remove blobs, gradients, glass, noise, dot grid, glow |
| Layout | Single left-aligned column, `max-w-[720px]`, slim sticky top bar |
| Section order | Hero → About → Experience → Projects → Skills → Contact |
| Accent | Palermo purple only |
| Font | Inter (already installed via `@fontsource/inter`) |
| Kept extras (restyled) | AI chatbot, typewriter name, skills marquee, flip-card logos |
| Theming | One `.dark` class on `<html>`, set by the toggle; components use tokens, not `isDarkTheme` |

## 1. Foundation — `src/index.css`

### Color tokens

Define raw values as CSS variables on `:root` and `:root.dark`, then expose them via `@theme` so utilities like `bg-bg-base` and `text-text-secondary` work.

| Token | Light | Dark |
|---|---|---|
| `bg-base` | `#ffffff` | `#121110` |
| `bg-secondary` | `#fafafa` | `#1e1d1c` |
| `bg-tertiary` | `#f5f5f5` | `#272625` |
| `bg-header` | `color-mix(in srgb, #ffffff 70%, transparent)` | `color-mix(in srgb, #121110 70%, transparent)` |
| `control-bg` | `#ffffff` | `#252423` |
| `control-hover` | `#f5f5f5` | `#31302e` |
| `control-primary` | `#18181a` | `#f5f4f2` |
| `control-primary-hover` | `#2c2c2e` | `#ecebe9` |
| `text-primary` | `#18181a` | `#ecebe9` |
| `text-secondary` | `#737373` (Palermo `#787878`, darkened to pass WCAG AA at 14px) | `#aaa8a5` |
| `text-tertiary` | `#969696` | `#898784` |
| `text-inverse` | `#ffffff` | `#0f0e0d` |
| `border-gray` | `#eeeeee` | `#2e2d2b` |
| `accent` (purple) | `oklch(62.7% 0.265 303.9)` | `oklch(0.714 0.203 305.504)` |
| `accent-muted` | `oklch(97.7% 0.014 308.299)` | `oklch(0.291 0.149 302.717 / 0.5)` |
| `green` (status dot) | `oklch(62.695% 0.18045 148.232)` | `oklch(0.792 0.209 151.711)` |

Text usage follows Palermo: primary and secondary for nearly all copy; tertiary only for metadata and placeholders.

### Shadows

Palermo shadows include their own 1px border, so a card uses a shadow, not `border` plus a shadow.

- `shadow-low`: `0 0 0 1px var(--shadow-stroke), 0 1px 2px var(--shadow-2)`
- `shadow-low-hover`: stroke darkens one step
- `shadow-medium`: `0 0 0 1px var(--shadow-stroke), 0 4px 12px var(--shadow-2)`
- `shadow-focus`: `0 0 0 3px` accent at 25% alpha
- `--shadow-stroke`: `#ebebeb` light / `#2c2b29` dark; `--shadow-2`: `rgba(0,0,0,.05)` light / `rgba(0,0,0,.1)` dark

### Type scale

Palermo's scale shifted up one step for portfolio readability. Title tokens use `-0.25px` tracking.

| Utility | Size / line height | Weight | Use |
|---|---|---|---|
| `text-title` | 28 / 32 | 600 | Hero name |
| `text-title-mini` | 18 / 24 | 600 | Section headings, card titles |
| `text-body` | 14 / 20 | 400 | UI text, labels |
| `text-body-spaced` | 14 / 24 | 400 | Paragraphs |
| `text-body-small` | 13 / 18 | 400 / 500 | Metadata, dates, pills |
| `text-body-mini` | 12 / 16 | 500 | Badges, tiny labels |

### Removed

`body::after` noise, `.bg-blob`, `.grad-text`, `.text-glow`, `.dot-grid-*`, `.section-chip`, every `light-*`/`dark-*` class pair, `.chatbot-*-light/dark`, the checkbox `.toggle` styles, `.fade-in*` scroll animations, and `src/components/background.jsx`.

### Kept (restyled)

`marquee-*` keyframes (slowed to about 45s and 42s), flip-card classes, and `fade-in` for a single subtle hero entrance.

## 2. Theming

- `ToggleBtn` becomes a 32px icon button (lucide `Sun` / `Moon`). It persists `isDarkTheme` in localStorage and toggles `.dark` on `<html>` inside a `useEffect`, not during render. Remove its debug `console.log`s.
- An inline script in `index.html` applies `.dark` before first paint to avoid a flash.
- All components drop `useLocalStorage("isDarkTheme")` and rely on tokens. Only the toggle reads the value.

## 3. Shared UI — `src/components/ui/`

Thin wrappers built with `class-variance-authority` and `clsx` (both already installed).

- `Button`: variants `primary` (control-primary fill, inverse text), `secondary` (control-bg plus `shadow-low`), `ghost` (text-secondary, control-hover on hover). Sizes `sm` (28px) and `md` (32px). Supports `as="a"` via `href`. Optional leading icon.
- `Card`: `bg-bg-base shadow-low rounded-xl`, with hover `shadow-low-hover`.
- `Badge`: 12px, `bg-bg-tertiary text-text-secondary rounded-md px-1.5 py-0.5`.
- `Section`: wraps a `<section id>` with `scroll-mt-16 py-12` and a `text-title-mini` `<h2>`.
- `Input` / `Textarea`: control-bg plus `shadow-low`, focus `shadow-focus`, tertiary placeholder.
- `StatusDot`: green dot with a soft pulse ring, plus a label.

## 4. Layout and sections

The page container is `mx-auto max-w-[720px] px-4 sm:px-6`. Sections are spaced with `py-12` and separated by whitespace, not borders. All text is left-aligned (remove `#root { text-align: center }`).

- **NavBar:** sticky, `h-14`, `bg-bg-header backdrop-blur`, bottom border only after scrolling. Left: "Sarah Hussain" (body, semibold). Right: section links (ghost, text-secondary, primary on hover), theme toggle, and a "Resume" primary `sm` button. Below `md`, the links collapse into a menu button that opens a full-width sheet under the bar. Use one resume path constant for both the navbar and the hero (they currently differ).
- **Hero** (`pt-20 pb-12`, not full-screen): the typewriter writes "Hi, I'm Sarah Hussain" in `text-title` with an accent-colored cursor and click-to-replay. Below it: the one-line summary (text-secondary, body-spaced) and a `StatusDot` reading "Open to Summer 2027 internships in software development" (moved from About). Then a row with the Resume (primary) button and GitHub, LinkedIn and Email (secondary, icon plus label) buttons. The scroll indicator is removed.
- **About:** a short paragraph or two plus the existing interests, shown as a compact inline list or badges.
- **Experience:** a list with one row per role: a 36px logo in a rounded square that flips on hover, company (body, medium, primary) and role (text-secondary), with dates right-aligned (body-small, tertiary). Clicking a row expands its bullets via a height transition, with a chevron indicator. The first role starts expanded.
- **Projects:** a `sm:grid-cols-2` grid of `Card`s (there are no images or demo links): title, an "In progress" accent badge where relevant, description, tag `Badge`s, and a GitHub link. "Currently building" is a small subheading inside the same section; the framer-motion spotlight is removed. Delete the leftover `.slick-*` / `*-slider` CSS (no component uses it); `react-slick` and `slick-carousel` stay installed but unused (remove in a later cleanup).
- **Skills:** two marquee rows of flat pills (`shadow-low`, 13px, brand-colored icon), with edges faded by `mask-image: linear-gradient(...)`, paused on hover. Respect `prefers-reduced-motion` by stopping the animation and letting the rows wrap.
- **Contact:** a single `Card` holding Name, Email and Message fields and a primary "Send" button. The EmailJS logic is unchanged. Success and error messages use green and red text tokens.
- **Footer:** one line: © year, name, and a small icon-link row. Tertiary text.
- **Chatbot:** a 44px floating circular `control-primary` button bottom-right. The panel is `bg-bg-base shadow-medium rounded-2xl`, 360×520 (full-width sheet on mobile). The header has a title and close ghost button; user messages are `control-primary` with inverse text, bot messages are `bg-tertiary` with primary text; suggested prompts are secondary `sm` buttons; the input row uses `Input` plus an icon button. The API endpoint and payload are unchanged. The two duplicate send paths (input and suggested prompts) merge into one `sendMessage(text)`, and the never-attached `chatRef` scroll sentinel gets attached so the panel auto-scrolls.

## 5. Motion

- Hero gets a single 400ms fade-up on load. The per-section scroll fade (`ScrollFade`) is removed.
- Hover transitions are 150ms on color and shadow only. Remove the global `* { transition: background-color 300ms }`.
- All decorative motion (marquee, pulse, flip) is disabled under `prefers-reduced-motion: reduce`.

## 6. Verification

- `npm run build` passes. `npm run lint` already fails on `main` (6 errors in `vite.config.js`, `chatbot-backend/`, `contact.jsx`, `projects.jsx`, and `Chatbot.jsx`), so the bar is: no new lint errors, and the three `src/` errors go away.
- Run the dev server and screenshot light and dark mode at 375px and 1280px. Check each section, the navbar mobile sheet, the theme toggle (no flash on reload), the typewriter replay, the marquee pause, the logo flip, the Experience expand/collapse, the chatbot open/send (with the backend running), and the contact form validation.
- No horizontal scroll at 375px.

## Open items

None.
