# Palermo Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the portfolio into a calm, single-column, Palermo-inspired site that is quick to scan, without changing content or backend behavior.

**Architecture:** First, a token layer (CSS variables plus Tailwind v4 `@theme inline`) is appended to `src/index.css` so it wins over the legacy styles. Next, small shared UI components are added in `src/components/ui/`. Each section is then rewritten on top of those components, one task per section. A final task deletes the legacy CSS and dead components. Dark mode comes from a single `.dark` class on `<html>`.

**Tech Stack:** React 19, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), class-variance-authority, clsx, lucide-react, framer-motion (chatbot only), use-local-storage (theme toggle only), emailjs-com.

**Spec:** `docs/superpowers/specs/2026-11-15-palermo-redesign-design.md`

## Global Constraints

- Work on branch `ui-redesign`. Commit after every task, and end each commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- No new npm dependencies. Use relative imports (the codebase does not use the `@` alias).
- Do not change `chatbot-backend/`, the chatbot API URL (`https://chatbot-476r.onrender.com/api/chat`) or its `{ message }` payload, or the EmailJS IDs (`service_1ckudor`, `template_hoy46p9`, `bX7gsmZR0VtRQVL0z`).
- Copy stays as-is. The only exception is the "Open to" line, which moves from About to the hero.
- Page column: `mx-auto max-w-[720px] px-4 sm:px-6`. All text left-aligned.
- Accent: purple only. Use `text-accent` / `bg-accent-muted` sparingly: typewriter cursor, link hover, "In progress" badge, focus halo.
- Only `src/components/togglebtn.jsx` may read `useLocalStorage("isDarkTheme")` once Task 10 is done.
- Every decorative animation must be disabled under `prefers-reduced-motion: reduce`.
- There is no test framework, and this is a visual restyle, so we don't add one. Each task is verified with `npm run build`, plus `npx eslint <touched files>` (no new errors), plus a visual check in the dev server (`npm run dev`, http://localhost:5173) at 375px and 1280px in light and dark mode. Use the `browse` skill for screenshots.
- Baseline lint on `main` has 6 errors. The ones in `vite.config.js` and `chatbot-backend/server.js` are out of scope. The ones in `contact.jsx`, `projects.jsx`, and `Chatbot.jsx` must be gone by the end.
- Known lint quirk: this ESLint config does not count JSX usage of lowercase identifiers (`<motion.div>`), or of capitalized *function parameters* (`({ icon: Icon })`), as used. Write `const MotionDiv = motion.div` and `const Icon = item.icon` instead.

---

## File map

| File | Action | Responsibility |
|---|---|---|
| `index.html` | Modify | Pre-paint dark class; Inter font only |
| `src/index.css` | Modify (T1, T7), rewrite (T10) | Tokens, type scale, shadows, keyframes, marquee/flip |
| `src/components/ui/button.jsx` | Create | `Button` (primary/secondary/ghost × sm/md/icon; renders `<a>` when `href`) |
| `src/components/ui/card.jsx` | Create | `Card` surface |
| `src/components/ui/badge.jsx` | Create | `Badge` (neutral/accent) |
| `src/components/ui/section.jsx` | Create | `Section` (anchored `<section>` + `<h2>`) |
| `src/components/ui/input.jsx` | Create | `Input`, `Textarea` |
| `src/components/ui/status-dot.jsx` | Create | `StatusDot` |
| `src/data/links.js` | Create | Resume/GitHub/LinkedIn/email constants |
| `src/hooks/useTypewriter.js` | Create | Typewriter hook (moved out of `home.jsx`) |
| `src/components/togglebtn.jsx` | Rewrite | Sun/Moon icon toggle; owns `.dark` class |
| `src/components/navbar.jsx` | Rewrite | Sticky top bar + mobile dropdown |
| `src/components/footer.jsx` | Rewrite | One-line footer |
| `src/pages/home.jsx` | Rewrite | Page shell + hero |
| `src/pages/about.jsx` | Rewrite | Bio, stats, key/value rows |
| `src/pages/experience.jsx` | Rewrite | Expandable role list with flip logos |
| `src/pages/projects.jsx` | Rewrite | Project card grid |
| `src/pages/skills.jsx` | Rewrite | Two-row marquee |
| `src/pages/contact.jsx` | Rewrite | Contact rows + form card |
| `src/components/Chatbot.jsx` | Rewrite | Floating chat panel |
| `src/components/background.jsx` | Delete (T10) | — |

---

### Task 1: Foundation tokens, theme toggle, and pre-paint script

**Files:**
- Modify: `src/index.css` (append at end of file)
- Modify: `index.html:4-16`
- Rewrite: `src/components/togglebtn.jsx`

**Interfaces:**
- Produces: Tailwind utilities:
  - Colors (usable as `bg-*`, `text-*`, `border-*`): `bg-base`, `bg-secondary`, `bg-tertiary`, `bg-header`, `control-bg`, `control-hover`, `control-primary`, `control-primary-hover`, `text-primary`, `text-secondary`, `text-tertiary`, `text-inverse`, `border-gray`, `accent`, `accent-muted`, `green`, `red`. This gives classes like `bg-bg-base`, `text-text-secondary`, `border-border-gray`, and `bg-accent-muted`.
  - Type: `text-title`, `text-title-mini`, `text-body`, `text-body-spaced`, `text-body-small`, `text-body-mini`.
  - Shadows: `shadow-low`, `shadow-low-hover`, `shadow-low-focus`, `shadow-medium`.
  - Animation: `animate-enter`.
  - CSS vars: `--p-*` (raw values).
- Produces: `ToggleBtn` (named export, no props) that toggles `.dark` on `<html>` and persists `isDarkTheme` in localStorage.

- [ ] **Step 1: Append the Palermo foundation to the end of `src/index.css`**

It must go at the end so it overrides legacy rules of equal specificity. Add exactly:

```css
/* ══ Palermo foundation ═══════════════════════════════════════ */
:root {
  --p-bg-base: #ffffff;
  --p-bg-secondary: #fafafa;
  --p-bg-tertiary: #f5f5f5;
  --p-bg-header: color-mix(in srgb, #ffffff 70%, transparent);
  --p-control-bg: #ffffff;
  --p-control-hover: #f5f5f5;
  --p-control-primary: #18181a;
  --p-control-primary-hover: #2c2c2e;
  --p-text-primary: #18181a;
  --p-text-secondary: #737373;
  --p-text-tertiary: #969696;
  --p-text-inverse: #ffffff;
  --p-border-gray: #eeeeee;
  --p-accent: oklch(62.7% 0.265 303.9);
  --p-accent-muted: oklch(97.7% 0.014 308.299);
  --p-green: oklch(62.695% 0.18045 148.232);
  --p-red: oklch(63.7% 0.237 25.331);
  --p-shadow-stroke: #ebebeb;
  --p-shadow-stroke-hover: #dedede;
  --p-shadow-2: rgba(0, 0, 0, 0.05);
  --p-focus-ring: color-mix(in oklch, var(--p-accent) 25%, transparent);
}

:root.dark {
  --p-bg-base: #121110;
  --p-bg-secondary: #1e1d1c;
  --p-bg-tertiary: #272625;
  --p-bg-header: color-mix(in srgb, #121110 70%, transparent);
  --p-control-bg: #252423;
  --p-control-hover: #31302e;
  --p-control-primary: #f5f4f2;
  --p-control-primary-hover: #ecebe9;
  --p-text-primary: #ecebe9;
  --p-text-secondary: #aaa8a5;
  --p-text-tertiary: #898784;
  --p-text-inverse: #0f0e0d;
  --p-border-gray: #2e2d2b;
  --p-accent: oklch(0.714 0.203 305.504);
  --p-accent-muted: oklch(0.291 0.149 302.717 / 0.5);
  --p-green: oklch(0.792 0.209 151.711);
  --p-red: oklch(0.704 0.191 22.216);
  --p-shadow-stroke: #2c2b29;
  --p-shadow-stroke-hover: #3a3937;
  --p-shadow-2: rgba(0, 0, 0, 0.1);
}

@theme inline {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;

  --color-bg-base: var(--p-bg-base);
  --color-bg-secondary: var(--p-bg-secondary);
  --color-bg-tertiary: var(--p-bg-tertiary);
  --color-bg-header: var(--p-bg-header);
  --color-control-bg: var(--p-control-bg);
  --color-control-hover: var(--p-control-hover);
  --color-control-primary: var(--p-control-primary);
  --color-control-primary-hover: var(--p-control-primary-hover);
  --color-text-primary: var(--p-text-primary);
  --color-text-secondary: var(--p-text-secondary);
  --color-text-tertiary: var(--p-text-tertiary);
  --color-text-inverse: var(--p-text-inverse);
  --color-border-gray: var(--p-border-gray);
  --color-accent: var(--p-accent);
  --color-accent-muted: var(--p-accent-muted);
  --color-green: var(--p-green);
  --color-red: var(--p-red);

  --shadow-low: 0 0 0 1px var(--p-shadow-stroke), 0 1px 2px var(--p-shadow-2);
  --shadow-low-hover: 0 0 0 1px var(--p-shadow-stroke-hover), 0 1px 2px var(--p-shadow-2);
  --shadow-low-focus: 0 0 0 1px var(--p-shadow-stroke), 0 0 0 4px var(--p-focus-ring);
  --shadow-medium: 0 0 0 1px var(--p-shadow-stroke), 0 4px 12px var(--p-shadow-2), 0 12px 32px var(--p-shadow-2);

  --text-title: 28px;
  --text-title--line-height: 32px;
  --text-title--letter-spacing: -0.25px;
  --text-title--font-weight: 600;
  --text-title-mini: 18px;
  --text-title-mini--line-height: 24px;
  --text-title-mini--letter-spacing: -0.25px;
  --text-title-mini--font-weight: 600;
  --text-body: 14px;
  --text-body--line-height: 20px;
  --text-body-spaced: 14px;
  --text-body-spaced--line-height: 24px;
  --text-body-small: 13px;
  --text-body-small--line-height: 18px;
  --text-body-mini: 12px;
  --text-body-mini--line-height: 16px;

  --animate-enter: enter 400ms ease-out both;
}

@keyframes enter {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .animate-enter, .animate-pulse, .animate-ping { animation: none; }
  .flip-card { transition: none; }
}
```

- [ ] **Step 2: Update `index.html` head**

Replace the existing inline `<script>` block and the Google Fonts `<link>` with:

```html
    <script>
      const isDark = localStorage.getItem("isDarkTheme") === "true";
      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.style.backgroundColor = isDark ? "#121110" : "#ffffff";
    </script>
```

and

```html
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

- [ ] **Step 3: Rewrite `src/components/togglebtn.jsx`**

It depends on `Button` from Task 2. To keep Task 1 self-contained, this task uses a plain `<button>`; Task 3 does not need to touch it again.

```jsx
import { useEffect } from 'react'
import useLocalStorage from 'use-local-storage'
import { Moon, Sun } from 'lucide-react'

export const ToggleBtn = () => {
    const [isDarkTheme, setDarkTheme] = useLocalStorage("isDarkTheme", false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDarkTheme);
        document.documentElement.style.backgroundColor = '';
    }, [isDarkTheme]);

    return (
        <button
            type="button"
            onClick={() => setDarkTheme(!isDarkTheme)}
            aria-label={isDarkTheme ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors duration-150 hover:bg-control-hover hover:text-text-primary focus-visible:shadow-low-focus focus-visible:outline-none"
        >
            {isDarkTheme ? <Sun size={16} /> : <Moon size={16} />}
        </button>
    );
};
```

- [ ] **Step 4: Verify**

Run: `npm run build`. Expected: `✓ built`.
Run: `npx eslint src/components/togglebtn.jsx`. Expected: no output.
Dev check: the toggle in the navbar is now a moon icon. Clicking it flips the old dark theme on and off. Reload in dark mode: there is no white flash.

- [ ] **Step 5: Commit**

```bash
git add src/index.css index.html src/components/togglebtn.jsx
git commit -m "feat(ui): add Palermo tokens, type scale, and icon theme toggle

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Shared UI components

**Files:**
- Create: `src/components/ui/button.jsx`, `card.jsx`, `badge.jsx`, `section.jsx`, `input.jsx`, `status-dot.jsx`

**Interfaces:**
- Consumes: Task 1 utilities.
- Produces:
  - `Button({ variant?: 'primary'|'secondary'|'ghost' = 'secondary', size?: 'sm'|'md'|'icon' = 'md', href?, className?, children, ...rest })`. Renders `<a>` when `href` is set, otherwise `<button type="button">`. `rest` is spread last, so `type="submit"`, `download`, `target`, `aria-*` and `onClick` all pass through.
  - `Card({ as?: elementType = 'div', interactive?: boolean, className?, ...rest })`
  - `Badge({ tone?: 'neutral'|'accent' = 'neutral', className?, children })`
  - `Section({ id, title, children, className? })`. Renders `<section id={id} class="scroll-mt-16 py-12">` with `<h2 class="mb-5 text-title-mini">`.
  - `Input(props)`, `Textarea(props)`. Pass-through to the native elements.
  - `StatusDot({ children, className? })`

- [ ] **Step 1: Create `src/components/ui/button.jsx`**

```jsx
import { cva } from 'class-variance-authority'
import clsx from 'clsx'

const buttonStyles = cva(
    'inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-medium transition-[background-color,box-shadow,color] duration-150 focus-visible:shadow-low-focus focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            variant: {
                primary: 'bg-control-primary text-text-inverse hover:bg-control-primary-hover',
                secondary: 'bg-control-bg text-text-primary shadow-low hover:bg-control-hover hover:shadow-low-hover',
                ghost: 'text-text-secondary hover:bg-control-hover hover:text-text-primary',
            },
            size: {
                sm: 'h-7 px-2.5 text-body-small',
                md: 'h-8 px-3 text-body',
                icon: 'h-8 w-8',
            },
        },
        defaultVariants: { variant: 'secondary', size: 'md' },
    }
);

export const Button = ({ variant, size, href, className, children, ...props }) => {
    const classes = clsx(buttonStyles({ variant, size }), className);

    if (href) {
        return <a href={href} className={classes} {...props}>{children}</a>;
    }
    return <button type="button" className={classes} {...props}>{children}</button>;
};
```

- [ ] **Step 2: Create `src/components/ui/card.jsx`**

```jsx
import clsx from 'clsx'

export const Card = ({ as: Tag = 'div', interactive = false, className, ...props }) => (
    <Tag
        className={clsx(
            'rounded-xl bg-bg-base shadow-low',
            interactive && 'transition-shadow duration-150 hover:shadow-low-hover',
            className
        )}
        {...props}
    />
);
```

- [ ] **Step 3: Create `src/components/ui/badge.jsx`**

```jsx
import clsx from 'clsx'

const tones = {
    neutral: 'bg-bg-tertiary text-text-secondary',
    accent: 'bg-accent-muted text-accent',
};

export const Badge = ({ tone = 'neutral', className, children }) => (
    <span className={clsx('inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-0.5 text-body-mini font-medium', tones[tone], className)}>
        {children}
    </span>
);
```

- [ ] **Step 4: Create `src/components/ui/section.jsx`**

```jsx
import clsx from 'clsx'

export const Section = ({ id, title, className, children }) => (
    <section id={id} className={clsx('scroll-mt-16 py-12', className)}>
        <h2 className="mb-5 text-title-mini text-text-primary">{title}</h2>
        {children}
    </section>
);
```

- [ ] **Step 5: Create `src/components/ui/input.jsx`**

```jsx
import clsx from 'clsx'

const fieldStyles = 'w-full rounded-lg bg-control-bg px-3 text-body text-text-primary shadow-low transition-shadow duration-150 placeholder:text-text-tertiary hover:shadow-low-hover focus:shadow-low-focus focus:outline-none';

export const Input = ({ className, ...props }) => (
    <input className={clsx(fieldStyles, 'h-9', className)} {...props} />
);

export const Textarea = ({ className, ...props }) => (
    <textarea className={clsx(fieldStyles, 'resize-none py-2', className)} {...props} />
);
```

- [ ] **Step 6: Create `src/components/ui/status-dot.jsx`**

```jsx
import clsx from 'clsx'

export const StatusDot = ({ className, children }) => (
    <p className={clsx('inline-flex items-center gap-2 text-body-small text-text-secondary', className)}>
        <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
        </span>
        {children}
    </p>
);
```

- [ ] **Step 7: Verify**

Run: `npx eslint src/components/ui`. Expected: no output.
Run: `npm run build`. Expected: `✓ built`. Nothing renders these yet; Task 3 exercises them.

- [ ] **Step 8: Commit**

```bash
git add src/components/ui
git commit -m "feat(ui): add Button, Card, Badge, Section, Input, StatusDot

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Page shell — hero, navbar, footer

**Files:**
- Create: `src/data/links.js`, `src/hooks/useTypewriter.js`
- Rewrite: `src/pages/home.jsx`, `src/components/navbar.jsx`, `src/components/footer.jsx`

**Interfaces:**
- Consumes: `Button`, `StatusDot`, `ToggleBtn`.
- Produces:
  - `RESUME_URL`, `GITHUB_URL`, `LINKEDIN_URL`, `EMAIL` (strings) from `src/data/links.js`.
  - `useTypewriter(text: string, speed = 80) => { displayedText, done, retrigger }`.
  - `Home` renders the sections in the order About → Experience → Projects → Skills → Contact, inside the 720px column.

- [ ] **Step 1: Create `src/data/links.js`**

```js
export const RESUME_URL = "/Sarah Hussain Resume 08312026.docx.pdf";
export const GITHUB_URL = "https://github.com/Sarah06102";
export const LINKEDIN_URL = "https://www.linkedin.com/in/sarah-hussain01/";
export const EMAIL = "sarah.hra06@gmail.com";
```

- [ ] **Step 2: Create `src/hooks/useTypewriter.js`**

This is the existing hook moved out of `home.jsx`, which also fixes the react-refresh lint warning.

```js
import { useEffect, useState } from 'react'

export function useTypewriter(text, speed = 80) {
    const [displayedText, setDisplayedText] = useState("");
    const [done, setDone] = useState(false);
    const [trigger, setTrigger] = useState(0);

    useEffect(() => {
        let i = 0;
        setDisplayedText("");
        setDone(false);
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, i + 1));
            i++;
            if (i === text.length) {
                clearInterval(interval);
                setDone(true);
            }
        }, speed);
        return () => clearInterval(interval);
    }, [text, speed, trigger]);

    return { displayedText, done, retrigger: () => setTrigger(t => t + 1) };
}
```

- [ ] **Step 3: Rewrite `src/pages/home.jsx`**

```jsx
import { FileText, Github, Linkedin, Mail } from 'lucide-react'
import { NavBar } from "../components/navbar"
import { Footer } from "../components/footer"
import Chatbot from "../components/Chatbot"
import { Button } from "../components/ui/button"
import { StatusDot } from "../components/ui/status-dot"
import { useTypewriter } from "../hooks/useTypewriter"
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "../data/links"
import { About } from "./about"
import Experience from "./experience"
import { Projects } from "./projects"
import { Skills } from "./skills"
import Contact from "./contact"

const GREETING = "Hi, I'm Sarah Hussain";

export const Home = () => {
    const { displayedText, done, retrigger } = useTypewriter(GREETING, 70);

    return (
        <div className="min-h-screen overflow-x-clip bg-bg-base text-left font-sans text-text-primary antialiased">
            <NavBar />

            <div className="mx-auto max-w-[720px] px-4 sm:px-6">
                {/* ── Hero ── */}
                <header id="Home" className="animate-enter scroll-mt-16 pt-20 pb-12">
                    <h1
                        className="min-h-8 cursor-pointer select-none text-title"
                        onClick={retrigger}
                        title="Click to replay"
                        aria-label={GREETING}
                    >
                        <span aria-hidden="true">{displayedText}</span>
                        {!done && <span aria-hidden="true" className="ml-0.5 animate-pulse text-accent">|</span>}
                    </h1>

                    <p className="mt-3 max-w-[560px] text-body-spaced text-text-secondary">
                        Management Engineering student @ the University of Waterloo - building
                        tech-powered solutions from full-stack apps to data dashboards.
                    </p>

                    <StatusDot className="mt-4">Open to Summer 2027 internships in software development</StatusDot>

                    <div className="mt-6 flex flex-wrap gap-2">
                        <Button variant="primary" href={RESUME_URL} download>
                            <FileText size={14} /> Resume
                        </Button>
                        <Button href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                            <Github size={14} /> GitHub
                        </Button>
                        <Button href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                            <Linkedin size={14} /> LinkedIn
                        </Button>
                        <Button href={`mailto:${EMAIL}`}>
                            <Mail size={14} /> Email
                        </Button>
                    </div>
                </header>

                <About />
                <Experience />
                <Projects />
                <Skills />
                <Contact />
                <Footer />
            </div>

            <Chatbot />
        </div>
    );
};
```

- [ ] **Step 4: Rewrite `src/components/navbar.jsx`**

```jsx
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { ToggleBtn } from './togglebtn'
import { Button } from './ui/button'
import { RESUME_URL } from '../data/links'

const navItems = [
    { name: "About", href: "#About" },
    { name: "Experience", href: "#Experience" },
    { name: "Projects", href: "#Projects" },
    { name: "Skills", href: "#Skills" },
    { name: "Contact", href: "#Contact" },
];

export const NavBar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={clsx(
            'sticky top-0 z-30 border-b bg-bg-header backdrop-blur-md transition-colors duration-150',
            isScrolled || isMenuOpen ? 'border-border-gray' : 'border-transparent'
        )}>
            <div className="mx-auto flex h-14 max-w-[720px] items-center justify-between px-4 sm:px-6">
                <a href="#Home" className="text-body font-semibold text-text-primary">Sarah Hussain</a>

                <div className="flex items-center gap-1">
                    <div className="hidden items-center md:flex">
                        {navItems.map(item => (
                            <Button key={item.name} variant="ghost" size="sm" href={item.href}>{item.name}</Button>
                        ))}
                    </div>
                    <ToggleBtn />
                    <Button variant="primary" size="sm" href={RESUME_URL} download className="ml-1">Resume</Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setMenuOpen(open => !open)}
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
                    </Button>
                </div>
            </div>

            {isMenuOpen && (
                <div className="border-t border-border-gray bg-bg-base md:hidden">
                    <div className="mx-auto flex max-w-[720px] flex-col px-4 py-2">
                        {navItems.map(item => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="rounded-lg px-2 py-2.5 text-body text-text-secondary hover:bg-control-hover hover:text-text-primary"
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};
```

- [ ] **Step 5: Rewrite `src/components/footer.jsx`**

```jsx
import { ArrowUp, Github, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { GITHUB_URL, LINKEDIN_URL } from "../data/links";

export const Footer = () => {
    return (
        <footer className="mt-12 flex items-center justify-between border-t border-border-gray py-6">
            <p className="text-body-small text-text-tertiary">
                &copy; {new Date().getFullYear()} Sarah Hussain
            </p>
            <div className="flex items-center">
                <Button variant="ghost" size="icon" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github size={15} />
                </Button>
                <Button variant="ghost" size="icon" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin size={15} />
                </Button>
                <Button variant="ghost" size="icon" href="#Home" aria-label="Back to top">
                    <ArrowUp size={15} />
                </Button>
            </div>
        </footer>
    );
};
```

- [ ] **Step 6: Verify**

Run: `npx eslint src/pages/home.jsx src/components/navbar.jsx src/components/footer.jsx src/hooks src/data`. Expected: no output.
Run: `npm run build`. Expected: `✓ built`.
Dev check (375px and 1280px, light and dark):
- The hero types out the name and replays on click.
- The status dot pulses green.
- The four buttons link correctly, and Resume downloads the 08312026 PDF.
- The navbar sticks to the top and gets a bottom border after scrolling.
- The mobile menu opens and closes, and links jump to their sections.
- The blobs and noise are gone.

The old sections still look old and may look cramped in the column; later tasks fix that.

- [ ] **Step 7: Commit**

```bash
git add src/data src/hooks src/pages/home.jsx src/components/navbar.jsx src/components/footer.jsx
git commit -m "feat(ui): single-column shell with new hero, navbar, and footer

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: About

**Files:**
- Rewrite: `src/pages/about.jsx`

**Interfaces:**
- Consumes: `Section`, `Badge`.
- Produces: `About` (named export, no props), unchanged.

- [ ] **Step 1: Rewrite `src/pages/about.jsx`**

```jsx
import { Section } from '../components/ui/section';
import { Badge } from '../components/ui/badge';

const interests = ["Full-Stack Dev", "Cloud Computing", "Data Engineering", "ML / AI", "API Development", "DevOps"];
const strengths = ["Builder", "Problem Solver", "Systems Thinker"];
const stats = [
    { value: "5+", label: "Projects" },
    { value: "4", label: "Internships" },
    { value: "3+", label: "Years coding" },
];

const Row = ({ label, children }) => (
    <div className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:gap-4">
        <span className="pt-0.5 text-body-small text-text-tertiary">{label}</span>
        <div className="text-body text-text-primary">{children}</div>
    </div>
);

export const About = () => {
    return (
        <Section id="About" title="About">
            <div className="space-y-3 text-body-spaced text-text-secondary">
                <p>
                    I'm <span className="font-medium text-text-primary">Sarah Hussain</span>, a
                    Management Engineering student at the University of Waterloo. I build
                    thoughtful and tech-powered solutions, from full-stack apps to data dashboards.
                </p>
                <p>
                    My background blends engineering, design, and business, giving me a
                    systems-level mindset and a bias toward execution. I have shipped frontend
                    experiences in React and backend workflows in Python, Node.js, and SQL.
                </p>
                <p>
                    I am always looking for high-impact projects where I can grow fast and
                    contribute to teams that care about both people and product.
                </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2">
                {stats.map(stat => (
                    <div key={stat.label} className="rounded-xl bg-bg-secondary px-4 py-3">
                        <p className="text-title-mini tabular-nums text-text-primary">{stat.value}</p>
                        <p className="text-body-small text-text-tertiary">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 divide-y divide-border-gray border-y border-border-gray">
                <Row label="Education">
                    University of Waterloo · B.Eng, Management Engineering
                    <span className="block text-body-small text-text-tertiary">Expected 2029</span>
                </Row>
                <Row label="Interests">
                    <div className="flex flex-wrap gap-1.5">
                        {interests.map(i => <Badge key={i}>{i}</Badge>)}
                    </div>
                </Row>
                <Row label="Strengths">
                    <div className="flex flex-wrap gap-1.5">
                        {strengths.map(s => <Badge key={s}>{s}</Badge>)}
                    </div>
                </Row>
            </div>
        </Section>
    );
};
```

- [ ] **Step 2: Verify**

Run: `npx eslint src/pages/about.jsx`. Expected: no output.
Run: `npm run build`. Expected: `✓ built`.
Dev check: the three stat tiles fit on one row at 375px, the rows align label and value side by side at ≥640px and stack below that, and dark mode is legible.

- [ ] **Step 3: Commit**

```bash
git add src/pages/about.jsx
git commit -m "feat(ui): restyle About as bio, stats, and key/value rows

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Experience

**Files:**
- Rewrite: `src/pages/experience.jsx`

**Interfaces:**
- Consumes: `Section`, `Badge`; the legacy CSS classes `flip-perspective`, `flip-card`, `flip-card-hover`, `flip-face`, `flip-back` (kept in Task 10).
- Produces: `Experience` (default export, no props), unchanged.

- [ ] **Step 1: Rewrite `src/pages/experience.jsx`**

Keep the existing `experienceData` array exactly as it is, but delete every `termColor: "…",` line from it. Delete the `termColors` object and the `React` import. The rest of the file becomes:

```jsx
import { useId, useState } from 'react';
import { Briefcase, ChevronDown } from "lucide-react";
import clsx from 'clsx';
import { Section } from '../components/ui/section';
import { Badge } from '../components/ui/badge';

const experienceData = [
    /* existing entries, unchanged except termColor removed */
];

const logoScales = { "zoomed-out": "scale-98", "zoomed-in": "scale-110" };

const LogoFlip = ({ logo, company, logoScale }) => (
    <div className="flip-perspective shrink-0" aria-hidden="true">
        <div className="flip-card relative h-9 w-9">
            <div className="flip-face absolute inset-0 flex items-center justify-center rounded-lg bg-bg-tertiary text-text-secondary">
                <Briefcase size={15} />
            </div>
            <div className="flip-face flip-back absolute inset-0 overflow-hidden rounded-lg bg-bg-base shadow-low">
                <img src={logo} alt={`${company} logo`} className={clsx("h-full w-full object-cover", logoScales[logoScale] ?? "scale-100")} />
            </div>
        </div>
    </div>
);

const ExperienceItem = ({ title, company, location, term, points, skills, logo, logoScale, defaultOpen }) => {
    const [open, setOpen] = useState(defaultOpen);
    const panelId = useId();

    return (
        <li>
            <div className="flip-card-hover -mx-2 flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors duration-150 hover:bg-bg-secondary">
                <LogoFlip logo={logo} company={company} logoScale={logoScale} />
                <button
                    type="button"
                    onClick={() => setOpen(o => !o)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="flex min-w-0 flex-1 cursor-pointer items-start justify-between gap-4 text-left focus-visible:outline-none"
                >
                    <div className="min-w-0">
                        <p className="text-body font-medium text-text-primary">{company}</p>
                        <p className="text-body-small text-text-secondary">{title} · {location}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 pt-0.5">
                        <span className="text-body-small tabular-nums text-text-tertiary">{term}</span>
                        <ChevronDown size={14} className={clsx("text-text-tertiary transition-transform duration-150", open && "rotate-180")} />
                    </div>
                </button>
            </div>

            <div
                id={panelId}
                inert={!open}
                className={clsx("grid transition-[grid-template-rows] duration-200 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
                <div className="overflow-hidden">
                    <div className="pb-4 pl-12 pr-2">
                        <ul className="list-disc space-y-1 pl-4 text-body-spaced text-text-secondary marker:text-text-tertiary">
                            {points.map((point, i) => <li key={i}>{point}</li>)}
                        </ul>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                            {skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};

const Experience = () => {
    return (
        <Section id="Experience" title="Experience">
            <ul>
                {experienceData.map((exp, i) => (
                    <ExperienceItem key={exp.company} {...exp} defaultOpen={i === 0} />
                ))}
            </ul>
        </Section>
    );
};

export default Experience;
```

The `/* existing entries … */` comment marks where the six existing objects go. Paste them in. Don't leave the comment.

- [ ] **Step 2: Verify**

Run: `npx eslint src/pages/experience.jsx`. Expected: no output.
Run: `npm run build`. Expected: `✓ built`.
Dev check:
- Six rows, with CIBC expanded.
- Clicking a row expands and collapses it smoothly, and the chevron rotates.
- Hovering a row flips the logo.
- Tabbing skips the bullets of collapsed rows.
- At 375px, long titles truncate cleanly and the date stays right-aligned.

- [ ] **Step 3: Commit**

```bash
git add src/pages/experience.jsx
git commit -m "feat(ui): restyle Experience as expandable role list with flip logos

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Projects

**Files:**
- Rewrite: `src/pages/projects.jsx`

**Interfaces:**
- Consumes: `Section`, `Card`, `Badge`.
- Produces: `Projects` (named export, no props), unchanged.

- [ ] **Step 1: Rewrite `src/pages/projects.jsx`**

Keep the `ProjectData` and `InProgressProjectData` arrays exactly as they are. Delete `gradientBar`, `SpotlightCard`, `SectionHeading`, and the framer-motion and `useLocalStorage` imports. The rest becomes:

```jsx
import { ArrowUpRight, Github } from 'lucide-react';
import { Section } from '../components/ui/section';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const ProjectData = [
    /* existing entries, unchanged */
];

const InProgressProjectData = [
    /* existing entries, unchanged */
];

const ProjectCard = ({ project, inProgress }) => (
    <Card interactive className="flex flex-col p-4">
        <div className="flex items-start justify-between gap-3">
            <h3 className="text-body font-semibold text-text-primary">{project.name}</h3>
            {inProgress && <Badge tone="accent">In progress</Badge>}
        </div>
        <p className="mt-1.5 flex-1 text-body-small leading-5 text-text-secondary">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
            {project.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
        </div>
        {project.github && (
            <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-1 text-body-small font-medium text-text-secondary transition-colors duration-150 hover:text-accent"
            >
                <Github size={13} /> GitHub <ArrowUpRight size={12} />
            </a>
        )}
    </Card>
);

export const Projects = () => {
    return (
        <Section id="Projects" title="Projects">
            <div className="grid gap-3 sm:grid-cols-2">
                {ProjectData.map(p => <ProjectCard key={p.name} project={p} />)}
            </div>

            <h3 className="mt-8 mb-3 text-body-small font-medium text-text-tertiary">Currently building</h3>
            <div className="grid gap-3 sm:grid-cols-2">
                {InProgressProjectData.map(p => <ProjectCard key={p.name} project={p} inProgress />)}
            </div>
        </Section>
    );
};
```

Replace both `/* existing entries … */` comments with the original objects.

- [ ] **Step 2: Verify**

Run: `npx eslint src/pages/projects.jsx`. Expected: no output (this removes the baseline `motion` error).
Run: `npm run build`. Expected: `✓ built`.
Dev check: two columns at ≥640px and one column below. Cards in a row have equal heights. AutoTrack and InvestSmart show no GitHub link. "In progress" is purple in both themes.

- [ ] **Step 3: Commit**

```bash
git add src/pages/projects.jsx
git commit -m "feat(ui): restyle Projects as a flat card grid

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Skills marquee

**Files:**
- Rewrite: `src/pages/skills.jsx`
- Modify: `src/index.css` (append to the Palermo foundation block)

**Interfaces:**
- Consumes: Task 1 tokens.
- Produces: `Skills` (named export, no props), unchanged. CSS classes `marquee-track`, `marquee-fwd`, `marquee-back`, `marquee-mask` (redefined so they override the legacy versions).

- [ ] **Step 1: Append marquee rules to the end of `src/index.css`**

```css
/* ── Marquee (Palermo) ── */
.marquee-track { display: flex; width: max-content; gap: 0; will-change: transform; }
.marquee-fwd  { animation: marquee-fwd 45s linear infinite; }
.marquee-back { animation: marquee-back 42s linear infinite; }
.marquee-mask:hover .marquee-fwd,
.marquee-mask:hover .marquee-back { animation-play-state: paused; }
.marquee-mask {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent);
          mask-image: linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent);
}

@media (prefers-reduced-motion: reduce) {
  .marquee-fwd, .marquee-back { animation: none; }
  .marquee-track { width: auto; flex-wrap: wrap; }
  .marquee-track > [aria-hidden="true"] { display: none; }
  .marquee-mask { -webkit-mask-image: none; mask-image: none; }
}
```

- [ ] **Step 2: Rewrite `src/pages/skills.jsx`**

Keep all the icon imports and the `row1`/`row2` arrays exactly as they are. Delete the `useLocalStorage` import, the old `SkillPill`, and the old `Skills`. Then add:

```jsx
import clsx from 'clsx';
import { Section } from '../components/ui/section';

/* existing icon imports and row1 / row2 arrays, unchanged */

const SkillPill = ({ icon, label, color }) => (
    <div className="flex shrink-0 select-none items-center gap-2 rounded-lg bg-control-bg px-3 py-1.5 shadow-low">
        <span className="text-[15px]" style={{ color }}>{icon}</span>
        <span className="text-body-small font-medium text-text-secondary">{label}</span>
    </div>
);

const MarqueeRow = ({ items, reverse = false }) => (
    <div className="marquee-mask flex overflow-hidden py-1">
        <div className={clsx("marquee-track", reverse ? "marquee-back" : "marquee-fwd")}>
            <div className="flex gap-2 pr-2">
                {items.map(s => <SkillPill key={s.label} {...s} />)}
            </div>
            <div className="flex gap-2 pr-2" aria-hidden="true">
                {items.map(s => <SkillPill key={s.label} {...s} />)}
            </div>
        </div>
    </div>
);

export const Skills = () => {
    return (
        <Section id="Skills" title="Skills">
            <div className="space-y-2">
                <MarqueeRow items={row1} />
                <MarqueeRow items={row2} reverse />
            </div>
        </Section>
    );
};
```

Each half carries its own trailing `pr-2` (instead of a gap on the track), so `translateX(-50%)` loops with no visible jump.

- [ ] **Step 3: Verify**

Run: `npx eslint src/pages/skills.jsx`. Expected: no output.
Run: `npm run build`. Expected: `✓ built`.
Dev check:
- Rows scroll slowly in opposite directions, with no jump at the loop point.
- Hovering pauses a row.
- The edges fade into the page in both themes.
- Pill shadows aren't clipped top or bottom.
- With macOS "Reduce motion" on (or DevTools → Rendering → emulate `prefers-reduced-motion`), the rows are static, wrap, and show each skill once.

- [ ] **Step 4: Commit**

```bash
git add src/pages/skills.jsx src/index.css
git commit -m "feat(ui): restyle Skills marquee with flat pills and edge fade

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Contact

**Files:**
- Rewrite: `src/pages/contact.jsx`

**Interfaces:**
- Consumes: `Section`, `Card`, `Input`, `Textarea`, `Button`.
- Produces: `Contact` (default export, no props), unchanged.

- [ ] **Step 1: Rewrite `src/pages/contact.jsx`**

```jsx
import { useState } from 'react';
import { Phone, Mail, MapPin, Github, Linkedin, Send } from 'lucide-react';
import emailjs from 'emailjs-com';
import { Section } from '../components/ui/section';
import { Card } from '../components/ui/card';
import { Input, Textarea } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/links';

const contactItems = [
    { icon: Mail,     label: "Email",    value: EMAIL,                       href: `mailto:${EMAIL}` },
    { icon: Linkedin, label: "LinkedIn", value: "sarah-hussain01",           href: LINKEDIN_URL },
    { icon: Github,   label: "GitHub",   value: "Sarah06102",                href: GITHUB_URL },
    { icon: Phone,    label: "Phone",    value: "(778) 228-4350",            href: null },
    { icon: MapPin,   label: "Location", value: "Waterloo, Ontario, Canada", href: null },
];

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState(null);

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = e => {
        e.preventDefault();
        emailjs.send(
            'service_1ckudor',
            'template_hoy46p9',
            { name: form.name, email: form.email, subject: form.subject || 'New Contact', message: form.message },
            'bX7gsmZR0VtRQVL0z'
        ).then(() => {
            setForm({ name: '', email: '', subject: '', message: '' });
            setStatus("success");
            setTimeout(() => setStatus(null), 5000);
        }).catch(err => {
            console.error("Message failed to send:", err);
            setStatus("error");
        });
    };

    return (
        <Section id="Contact" title="Contact">
            <p className="mb-5 text-body-spaced text-text-secondary">
                Open to internships, collabs, and cool projects. Drop me a message!
            </p>

            <ul className="divide-y divide-border-gray border-y border-border-gray">
                {contactItems.map(item => {
                    const Icon = item.icon;
                    return (
                        <li key={item.label} className="flex items-center gap-3 py-2.5">
                            <Icon size={15} className="shrink-0 text-text-tertiary" />
                            <span className="w-20 shrink-0 text-body-small text-text-tertiary">{item.label}</span>
                            {item.href ? (
                                <a
                                    href={item.href}
                                    target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                                    rel="noopener noreferrer"
                                    className="truncate text-body text-text-primary transition-colors duration-150 hover:text-accent"
                                >
                                    {item.value}
                                </a>
                            ) : (
                                <span className="truncate text-body text-text-primary">{item.value}</span>
                            )}
                        </li>
                    );
                })}
            </ul>

            <Card as="form" onSubmit={handleSubmit} className="mt-6 space-y-3 p-5">
                <h3 className="text-body font-semibold text-text-primary">Send a message</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input type="text" name="name" placeholder="Your name" aria-label="Your name" value={form.name} onChange={handleChange} required />
                    <Input type="email" name="email" placeholder="Your email" aria-label="Your email" value={form.email} onChange={handleChange} required />
                </div>
                <Input type="text" name="subject" placeholder="Subject" aria-label="Subject" value={form.subject} onChange={handleChange} />
                <Textarea name="message" placeholder="Your message" aria-label="Your message" rows={5} value={form.message} onChange={handleChange} required />

                <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button variant="primary" type="submit">
                        <Send size={14} /> Send message
                    </Button>
                    {status === "success" && <p className="text-body-small text-green" role="status">Message sent successfully!</p>}
                    {status === "error" && <p className="text-body-small text-red" role="alert">Failed to send. Please try again.</p>}
                </div>
            </Card>
        </Section>
    );
};

export default Contact;
```

- [ ] **Step 2: Verify**

Run: `npx eslint src/pages/contact.jsx`. Expected: no output (this removes the baseline `Icon` error).
Run: `npm run build`. Expected: `✓ built`.
Dev check:
- The rows line up.
- Submitting the form empty triggers native validation.
- Focusing a field shows the purple halo.
- Sending a real test message shows the green success line. Skip this if you don't want to send email; at minimum, confirm the `emailjs.send` call is unchanged.

- [ ] **Step 3: Commit**

```bash
git add src/pages/contact.jsx
git commit -m "feat(ui): restyle Contact as info rows and form card

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Chatbot

**Files:**
- Rewrite: `src/components/Chatbot.jsx`

**Interfaces:**
- Consumes: `Button`, `Input`.
- Produces: `Chatbot` (default export, no props), unchanged.

- [ ] **Step 1: Rewrite `src/components/Chatbot.jsx`**

Merge the duplicate send paths into one `sendMessage(text)`, attach the scroll sentinel, and fix the greeting effect's dependency warning. The endpoint and payload stay the same.

```jsx
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import ReactMarkdown from "react-markdown";
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import clsx from 'clsx';
import { Button } from './ui/button';
import { Input } from './ui/input';

const MotionDiv = motion.div;

const GREETING = "Hi there! Welcome to Sarah's portfolio. How can I help you learn more about her work and experience?";
const PROMPTS = [
    'Tell me about Sarah',
    'What projects has she done?',
    'What is Management Engineering?',
];

export default function Chatbot() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const chatRef = useRef(null);

    const sendMessage = async (text) => {
        if (!text.trim() || loading) return;

        setInput('');
        setMessages((prev) => [...prev, { role: 'user', content: text }]);
        setLoading(true);

        try {
            const res = await axios.post('https://chatbot-476r.onrender.com/api/chat', { message: text });
            setMessages((prev) => [...prev, { role: 'assistant', content: res.data.reply || 'No reply from Gemini.' }]);
        } catch (err) {
            console.error('Frontend error:', err);
            setMessages((prev) => [...prev, { role: 'assistant', content: 'Gemini failed to reply.' }]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        chatRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, [messages, loading]);

    useEffect(() => {
        if (open) {
            setMessages((prev) => (prev.length ? prev : [{ role: 'assistant', content: GREETING }]));
        }
    }, [open]);

    return (
        <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end">
            <AnimatePresence>
                {open && (
                    <MotionDiv
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="mb-3 flex h-[520px] max-h-[calc(100dvh-6rem)] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl bg-bg-base text-left shadow-medium"
                    >
                        {/* Header */}
                        <div className="flex h-12 shrink-0 items-center justify-between border-b border-border-gray pr-2 pl-4">
                            <h3 className="text-body font-semibold text-text-primary">Chat with SarahBot</h3>
                            <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close chat">
                                <X size={16} />
                            </Button>
                        </div>

                        {/* Messages */}
                        <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-3">
                            {messages.map((msg, i) => (
                                <div
                                    key={i}
                                    className={clsx(
                                        'max-w-[85%] rounded-2xl px-3 py-2 text-body-small leading-5 break-words [&_ol]:list-decimal [&_ol]:pl-4 [&_p+p]:mt-2 [&_ul]:list-disc [&_ul]:pl-4',
                                        msg.role === 'user'
                                            ? 'self-end bg-control-primary text-text-inverse'
                                            : 'self-start bg-bg-tertiary text-text-primary'
                                    )}
                                >
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                            ))}
                            {loading && (
                                <div className="self-start animate-pulse rounded-2xl bg-bg-tertiary px-3 py-2 text-body-small text-text-secondary">
                                    Typing…
                                </div>
                            )}
                            <div ref={chatRef} />
                        </div>

                        {/* Suggested prompts */}
                        <div className="flex shrink-0 gap-1.5 overflow-x-auto border-t border-border-gray px-3 py-2">
                            {PROMPTS.map((prompt) => (
                                <Button key={prompt} size="sm" className="shrink-0" onClick={() => sendMessage(prompt)} disabled={loading}>
                                    {prompt}
                                </Button>
                            ))}
                        </div>

                        {/* Input */}
                        <form
                            className="flex shrink-0 gap-2 border-t border-border-gray p-3"
                            onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                        >
                            <Input
                                className="flex-1"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask me anything..."
                                aria-label="Message"
                            />
                            <Button variant="primary" size="icon" type="submit" aria-label="Send" disabled={!input.trim() || loading} className="h-9 w-9">
                                <ArrowUp size={16} />
                            </Button>
                        </form>
                    </MotionDiv>
                )}
            </AnimatePresence>

            <button
                type="button"
                onClick={() => setOpen(o => !o)}
                aria-label={open ? 'Close chat' : 'Open chat'}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-control-primary text-text-inverse shadow-medium transition-colors duration-150 hover:bg-control-primary-hover focus-visible:shadow-low-focus focus-visible:outline-none"
            >
                {open ? <X size={18} /> : <MessageCircle size={18} />}
            </button>
        </div>
    );
}
```

- [ ] **Step 2: Verify**

Run: `npx eslint src/components/Chatbot.jsx`. Expected: no errors (this removes the baseline `motion` error). The `react-hooks/exhaustive-deps` warning on the greeting effect should be gone; if a warning remains for `[open]`, it's acceptable.
Run: `npm run build`. Expected: `✓ built`.
Dev check:
- The launcher opens the panel and the greeting appears.
- A suggested prompt sends and gets a reply. The Render backend may cold-start, so allow about 30s.
- The panel auto-scrolls to the newest message.
- Enter submits.
- The send button is disabled while the input is empty.
- At 375px the panel fits within the viewport.
- Dark mode bubbles are legible.

- [ ] **Step 3: Commit**

```bash
git add src/components/Chatbot.jsx
git commit -m "feat(ui): restyle chatbot panel and merge duplicate send paths

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Remove legacy styles and dead code; final verification

**Files:**
- Rewrite: `src/index.css`
- Delete: `src/components/background.jsx`

**Interfaces:**
- Consumes: everything above.
- Produces: final stylesheet. The flip classes and `marquee-fwd`/`marquee-back` keyframes are preserved.

- [ ] **Step 1: Confirm nothing still uses legacy classes or the theme hook**

Run:
```bash
grep -rnE "useLocalStorage|light-card|dark-card|grad-text|text-glow|section-chip|dot-grid|bg-blob|fade-in-start|chatbot-(light|dark)|contact-input|projects-skills|card-transform|scale-transition|<Background" src
```
Expected: exactly one match, `src/components/togglebtn.jsx` (`useLocalStorage`). Fix any other hits before continuing.

- [ ] **Step 2: Delete the background component**

```bash
git rm src/components/background.jsx
```

- [ ] **Step 3: Replace `src/index.css` entirely with**

```css
@import 'tailwindcss';

/* ══ Palermo foundation ═══════════════════════════════════════ */
:root {
  --p-bg-base: #ffffff;
  --p-bg-secondary: #fafafa;
  --p-bg-tertiary: #f5f5f5;
  --p-bg-header: color-mix(in srgb, #ffffff 70%, transparent);
  --p-control-bg: #ffffff;
  --p-control-hover: #f5f5f5;
  --p-control-primary: #18181a;
  --p-control-primary-hover: #2c2c2e;
  --p-text-primary: #18181a;
  --p-text-secondary: #737373;
  --p-text-tertiary: #969696;
  --p-text-inverse: #ffffff;
  --p-border-gray: #eeeeee;
  --p-accent: oklch(62.7% 0.265 303.9);
  --p-accent-muted: oklch(97.7% 0.014 308.299);
  --p-green: oklch(62.695% 0.18045 148.232);
  --p-red: oklch(63.7% 0.237 25.331);
  --p-shadow-stroke: #ebebeb;
  --p-shadow-stroke-hover: #dedede;
  --p-shadow-2: rgba(0, 0, 0, 0.05);
  --p-focus-ring: color-mix(in oklch, var(--p-accent) 25%, transparent);
}

:root.dark {
  --p-bg-base: #121110;
  --p-bg-secondary: #1e1d1c;
  --p-bg-tertiary: #272625;
  --p-bg-header: color-mix(in srgb, #121110 70%, transparent);
  --p-control-bg: #252423;
  --p-control-hover: #31302e;
  --p-control-primary: #f5f4f2;
  --p-control-primary-hover: #ecebe9;
  --p-text-primary: #ecebe9;
  --p-text-secondary: #aaa8a5;
  --p-text-tertiary: #898784;
  --p-text-inverse: #0f0e0d;
  --p-border-gray: #2e2d2b;
  --p-accent: oklch(0.714 0.203 305.504);
  --p-accent-muted: oklch(0.291 0.149 302.717 / 0.5);
  --p-green: oklch(0.792 0.209 151.711);
  --p-red: oklch(0.704 0.191 22.216);
  --p-shadow-stroke: #2c2b29;
  --p-shadow-stroke-hover: #3a3937;
  --p-shadow-2: rgba(0, 0, 0, 0.1);
}

@theme inline {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;

  --color-bg-base: var(--p-bg-base);
  --color-bg-secondary: var(--p-bg-secondary);
  --color-bg-tertiary: var(--p-bg-tertiary);
  --color-bg-header: var(--p-bg-header);
  --color-control-bg: var(--p-control-bg);
  --color-control-hover: var(--p-control-hover);
  --color-control-primary: var(--p-control-primary);
  --color-control-primary-hover: var(--p-control-primary-hover);
  --color-text-primary: var(--p-text-primary);
  --color-text-secondary: var(--p-text-secondary);
  --color-text-tertiary: var(--p-text-tertiary);
  --color-text-inverse: var(--p-text-inverse);
  --color-border-gray: var(--p-border-gray);
  --color-accent: var(--p-accent);
  --color-accent-muted: var(--p-accent-muted);
  --color-green: var(--p-green);
  --color-red: var(--p-red);

  --shadow-low: 0 0 0 1px var(--p-shadow-stroke), 0 1px 2px var(--p-shadow-2);
  --shadow-low-hover: 0 0 0 1px var(--p-shadow-stroke-hover), 0 1px 2px var(--p-shadow-2);
  --shadow-low-focus: 0 0 0 1px var(--p-shadow-stroke), 0 0 0 4px var(--p-focus-ring);
  --shadow-medium: 0 0 0 1px var(--p-shadow-stroke), 0 4px 12px var(--p-shadow-2), 0 12px 32px var(--p-shadow-2);

  --text-title: 28px;
  --text-title--line-height: 32px;
  --text-title--letter-spacing: -0.25px;
  --text-title--font-weight: 600;
  --text-title-mini: 18px;
  --text-title-mini--line-height: 24px;
  --text-title-mini--letter-spacing: -0.25px;
  --text-title-mini--font-weight: 600;
  --text-body: 14px;
  --text-body--line-height: 20px;
  --text-body-spaced: 14px;
  --text-body-spaced--line-height: 24px;
  --text-body-small: 13px;
  --text-body-small--line-height: 18px;
  --text-body-mini: 12px;
  --text-body-mini--line-height: 16px;

  --animate-enter: enter 400ms ease-out both;
}

@layer base {
  * { border-color: var(--p-border-gray); }
  html { scroll-behavior: smooth; background-color: var(--p-bg-base); }
  body { @apply bg-bg-base font-sans text-text-primary antialiased; }
}

/* ── Keyframes ── */
@keyframes enter {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: none; }
}
@keyframes marquee-fwd {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes marquee-back {
  from { transform: translateX(-50%); }
  to   { transform: translateX(0); }
}

/* ── Marquee ── */
.marquee-track { display: flex; width: max-content; gap: 0; will-change: transform; }
.marquee-fwd  { animation: marquee-fwd 45s linear infinite; }
.marquee-back { animation: marquee-back 42s linear infinite; }
.marquee-mask:hover .marquee-fwd,
.marquee-mask:hover .marquee-back { animation-play-state: paused; }
.marquee-mask {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent);
          mask-image: linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent);
}

/* ── 3-D flip ── */
.flip-perspective { perspective: 1000px; }
.flip-card        { transform-style: preserve-3d; transition: transform 0.6s ease; }
.flip-card-hover:hover .flip-card,
.flip-card-hover:focus-within .flip-card { transform: rotateY(180deg); }
.flip-face { backface-visibility: hidden; }
.flip-back { transform: rotateY(180deg); }

/* ── Reduced motion ── */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .animate-enter, .animate-pulse, .animate-ping { animation: none; }
  .flip-card { transition: none; }
  .marquee-fwd, .marquee-back { animation: none; }
  .marquee-track { width: auto; flex-wrap: wrap; }
  .marquee-track > [aria-hidden="true"] { display: none; }
  .marquee-mask { -webkit-mask-image: none; mask-image: none; }
}
```

The `focus-within` flip replaces the old `focus-visible` rule, so tabbing onto an Experience row's button also flips its logo.

- [ ] **Step 4: Full verification**

Run: `npm run build`. Expected: `✓ built`, with no CSS warnings about unknown utilities.
Run: `npm run lint`. Expected: only the 3 out-of-scope errors (`vite.config.js` `__dirname`, and the 2 `process` errors in `chatbot-backend/server.js`), plus at most 1 warning. Nothing reported under `src/` except possibly that warning.
Run: `npm run dev` and use the `browse` skill to screenshot http://localhost:5173 in light and dark mode at 375×812 and 1280×800 (four full-page screenshots). Check that:
- There's no horizontal scrollbar at 375px (`document.documentElement.scrollWidth === 375`).
- Every section is left-aligned in the 720px column, and nothing is centered or glowing.
- Nav links land with the section heading visible below the sticky bar.
- Reloading in dark mode shows no white flash.
- Typewriter, marquee, logo flip, Experience expand, chatbot, and contact form all work.
- Under emulated reduced motion, nothing animates.

- [ ] **Step 5: Commit**

```bash
git add -A src/index.css src/components/background.jsx
git commit -m "chore(ui): remove legacy glass/gradient styles and background blobs

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```
