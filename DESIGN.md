# Design system

The portfolio looks like a developer's workspace dashboard: a light grey canvas, white rounded cards, black pills and panels, and one orange accent. Every token lives in `src/styles.css`. Change values there, never inside a component.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--canvas` | `#ededeb` | `#0e0e0e` | Page background |
| `--card` | `#ffffff` | `#1a1a1a` | Cards |
| `--card-soft` | `#f4f4f2` | `#242424` | Chips, inputs, icon squares inside cards |
| `--ink` / `--ink-soft` | `#141414` / `#5c5c57` | `#f2f2ef` / `#a8a8a2` | Body text / secondary text |
| `--line` | `#e2e2de` | `#2b2b2b` | Dividers inside cards |
| `--dark` / `--dark-ink` | `#151515` / `#f4f4f1` | `#f2f2ef` / `#141414` | Black panels, pills and buttons. They turn light in the dark theme. |
| `--dark-raised` / `--dark-soft` | `#262626` / `#a8a8a2` | `#dcdcd7` / `#55554f` | Raised items and muted text on a dark panel |
| `--orange` / `--on-orange` | `#ff6a1f` / `#141414` | same | The one accent: the current item, the main action |
| `--ok` | `#23a455` | same | Status dot ("In production", "Current role") |
| `--link`, `--danger` | `#b8470b`, `#c4320a` | `#ff9a5c`, `#ff8a66` | Text links, form errors |

Rules:
- Orange marks one thing per section: the lead project, the current job, the first contact method. Don't use it for decoration.
- Text on orange is always `--on-orange` (near-black). White on orange fails contrast.
- In the dark theme the black panels turn light, so each section keeps one high-contrast block.

## Type

- One family: **Urbanist** 400 to 900, loaded in `src/index.html`.
- Section titles use `.block-title`, set in heavy weight with tight tracking. Body text is 1rem to 1.0625rem with a line height of about 1.5.
- Use sentence case everywhere. No all-caps labels, no monospace, no arrows in button text.

## Shape and spacing

- `--r-card` 24px for cards and panels, `--r-inner` 16px for things inside cards, `--r-pill` for pills, chips and buttons, and 50% for round icon buttons.
- `--gap` 16px between cards. Card padding is 24px. Sections (`.block`) are 56px apart.
- Layout: a 76px sticky icon rail on the left (hidden below 1023px), then a sticky top bar with the career timeline, then the content (max 1280px).

## Components (shared classes in `styles.css`)

| Class | What it is |
|---|---|
| `.block`, `.block-head`, `.block-title`, `.block-count` | Section wrapper and its header row (title on the left, count on the right) |
| `.card` | White rounded card |
| `.panel-dark` | Black rounded panel |
| `.tile-tag` | Small pill label at the top of a tile |
| `.btn` + `.btn-dark` / `.btn-light` / `.btn-orange` | Pill buttons |
| `.round-btn` (+ `--dark`) | 44px round icon button, used in card corners to expand content |
| `.pill-group`, `.pill[aria-pressed]` | Filter or step pills. The pressed one turns black. |
| `.chip-list`, `.chip` | Tech tags |
| `.status` (+ `--done`) | Pill with a green dot, or a grey dot when done |

## Signature elements

- **Career timeline** in the top bar: months from January 2021 to now, with Bitbridge in grey, LogicInfeel in orange, and a mark for the degree.
- **Container yard hero** (based on the Container Portfolio design): a crane beam lowers a navy shipping container holding the intro. Below it, coloured crates link to the sections and sit on a huge "Full stack" word. The container swings once on load and stays still with reduced motion. The yard colours (`--steel`, `--navy` and the crate tones) are local to `hero.component.css`.
- **SQL chart**: the search speed-up drawn to scale (60 s compared with under 2 s).

## Quality floor

- Every interactive element is at least 44px and has a visible `:focus-visible` ring (`--focus`).
- Expand and filter buttons set `aria-expanded` or `aria-pressed`.
- `prefers-reduced-motion` turns off the container swing and transitions.
- Check every change at 375px and at desktop width, in both themes.

## Copy

All facts come from the resume (`src/assets/Nirmal_TR.pdf`) and `portfolio-data.service.ts`. Don't add numbers, clients or claims that aren't there.
