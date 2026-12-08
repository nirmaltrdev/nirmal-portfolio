# Design system: 3D portfolio

Based on the 3D Jack Portfolio design on motionsites.ai. It's a black stage with huge chrome display type, platinum 3D icons and white slabs for key blocks, plus one indigo accent (the Platinum and indigo palette). Dark is the default theme. Every token lives in `src/styles.css`. Change values there, never inside a component.

## Colour

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--canvas` | `#0a0a0c` | `#f1f1f3` | Page background |
| `--card` / `--card-soft` | `#131316` / `#1d1d22` | `#ffffff` / `#f2f2f5` | Cards / chips and inputs inside them |
| `--ink` / `--ink-soft` | `#f1f1f3` / `#9b9ba4` | `#0a0a0b` / `#55555e` | Text / secondary text |
| `--dark` / `--dark-ink` | `#f2f2f4` / `#0a0a0b` | `#0a0a0b` / `#f2f2f4` | **Slabs**: white panels on the black stage (black in the light theme) |
| `--accent` / `--on-accent` | `#8b8cff` / `#0b0b1a` | `#4f46e5` / `#ffffff` | Small marks: dots, active states |
| `--accent-grad` | `#5558e8` to `#3730a3` | same | The gradient pill: one main action per view |
| `--chrome` | white to steel grey | graphite to black | Fill for the giant display type |

Rules:
- Use the gradient pill (`.btn-accent`) once per view, not for decoration.
- Indigo is the only colour. Everything else (icons, the tower, chrome type) is platinum, silver and graphite. The tower's Database slab is the one indigo layer.
- White text on the indigo pill is at least 5.3:1. Keep any new accent shade at 4.5:1 or better.
- Slabs mark the important block in a section: the current job, the lead project, the services panel, the contact details.

## Type

- One family: **Archivo** (variable, width 62 to 125, weight 100 to 900), loaded in `src/index.html`.
- Display: `.chrome` and `.block-title` are uppercase, weight 900, width 125, with a chrome gradient fill. Use them only for the hero greeting, section titles and stat numbers.
- Body: Archivo 400 to 650 in sentence case. No monospace and no arrows in button text.

## Shape and spacing

- `--r-card` 1.75rem, `--r-inner` 1.125rem, `--r-pill` for pills and buttons. Slabs use up to a 3rem radius.
- Sections (`.block`) are 5 to 8.75rem apart. Page width is `--container` (77.5rem).
- The sticky top bar holds your name, section links, the theme toggle and the Contact me pill. Below 900px the links move into a pill menu that floats over the page.

## Screen sizes

- The root font size is fluid: `clamp(1rem, 0.5vw + 0.53rem, 1.5rem)`. It's 16px up to about 1500px wide, 18px at 1920 and 24px at 3440. Sizes in components are in rem, so everything grows with it. Keep new sizes in rem; px only for hairlines under 4px.
- The hero sizes itself by width and height (`min(vw, vh)`), so the buttons stay on the first screen at 1280×720 and 1366×768.
- Short, wide screens (a phone on its side) put the tower beside the text, show only the layer names and hide the floating icons.
- On phones (640px and below) the Resume and Email me buttons come before the caption, so they sit right under the tower and clear of the chat button. Below 380px two icons hide, below 340px all four.
- Between 641 and 1439px the hero buttons keep 4.5rem clear on the right, so the floating chat button doesn't cover them.
- Checked at 320, 375, 412, 667×375, 820, 1024, 1280, 1366, 1440, 1600, 1920, 2560 and 3440: no sideways scroll and no control under the chat button.

## 3D icons

`app-gloss-icon` (`src/app/components/gloss-icon`) draws a glossy SVG icon: `code`, `db`, `cloud`, `cursor` or `cube`. Set the size with `--size` and the angle with `--tilt`. Add the class `float` (or `float float--slow`) for the slow bob. The icons are decorative (`aria-hidden`) and stay still with reduced motion.

## Signature elements

- **Hero:** "Hi, I'm Nirmal" in giant chrome, with a 3D tower of four glossy slabs overlapping it: Frontend (Angular, TypeScript), API (PHP, CodeIgniter 4), Services (Java, Spring Boot) and Database (MySQL). The slabs stack in on load, spread apart when the mouse is over the hero and tilt toward the mouse (mouse only, never with reduced motion). The layer list lives in `hero.component.ts`; keep the tech names in step with the resume. Four 3D icons float around it.
- **Section titles:** giant centred chrome words, with 3D icons beside "About me".
- **SQL chart:** the search speed-up drawn to scale with gradient bars (60 s compared with under 2 s).

## Quality floor

- Every interactive element is at least 44px and has a visible `:focus-visible` ring (`--focus`).
- Expand and filter buttons set `aria-expanded` or `aria-pressed`.
- `prefers-reduced-motion` stops the float, the tilt and the transitions. Forced-colours mode shows the chrome text as plain text.
- Check every change at 375px and at desktop width, in both themes.

## Copy

Position: full-stack developer, Angular and PHP first, MySQL next, Java as the extra. Lead with that in the hero, the page title and the skills order.


All facts come from the resume (`src/assets/Nirmal_TR.pdf`) and `portfolio-data.service.ts`. Don't add numbers, clients or claims that aren't there.
