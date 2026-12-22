# Design: cyberpunk, a game table in a HUD

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://dice.d9911.org/

## Idea

A dark navy control panel around one lit object. The object of the page (here, dice) is the light source; everything else is thin lines and flat panels with cut corners. Numbers on the screen are real data, never decoration.

## Tokens

Use these variables everywhere. The `--die-*` group belongs to the dice; rename or remove it for another subject.

```css
:root {
  --bg: #070b18;
  --panel: #0c1428;
  --panel-raised: #111c36;
  --edge: #24506b;
  --text: #dcebf5;
  --muted: #92abc2;
  --cyan: #4fe3ef;
  --magenta: #f0408f;
  --yellow: #f3e34c;
  --ink: #0a0d18;
  --error: #ff9aa8;
  --glow: rgb(79 227 239 / 0.45);
  --grid: rgb(79 227 239 / 0.16);

  --die-face: #0f2140;
  --die-side: #0a1630;
  --die-edge: rgb(79 227 239 / 0.75);
  --die-pip: #7df3fb;

  --cut: 18px;
  --font: 'Tektur', 'Trebuchet MS', sans-serif;
  color-scheme: dark;
}

:root[data-theme='light'] {
  --bg: #e4ebf5;
  --panel: #f5f9fd;
  --panel-raised: #ffffff;
  --edge: #7fa3bb;
  --text: #101a30;
  --muted: #465a72;
  --cyan: #00687a;
  --magenta: #c4176b;
  --error: #a81236;
  --glow: rgb(0 104 122 / 0.25);
  --grid: rgb(0 104 122 / 0.18);

  --die-face: #ffffff;
  --die-side: #cddcea;
  --die-edge: #00687a;
  --die-pip: #c4176b;
  color-scheme: light;
}

/* The visitor asked the system for more contrast. */
@media (prefers-contrast: more) {
  :root[data-theme] {
    --edge: var(--cyan);
    --muted: var(--text);
  }
}
```

| Token | Use |
| --- | --- |
| `--bg` | page background: navy, never pure black |
| `--panel`, `--panel-raised` | the stage; controls, menus and hints above it |
| `--edge` | 1px outlines of panels and controls |
| `--text`, `--muted` | main text; labels and secondary data |
| `--cyan` | results, selected state, links |
| `--yellow` with `--ink` text | the one main action |
| `--magenta` | the offset layer behind the main action and the title |
| `--glow` | glow of the main result only |

## Typography

- One family: Tektur (Google Fonts, SIL OFL), an angular face that covers Latin and Cyrillic. Host it with the project.
- Title: `clamp(1.35rem, 6vw, 2.25rem)`, weight 800. In the dark theme it has a 2px colour split: `text-shadow: 2px 0 var(--magenta), -2px 0 var(--cyan)`.
- Main result: `clamp(2.5rem, 10vw, 3.5rem)`, weight 800, `--cyan`, `text-shadow: 0 0 24px var(--glow)`.
- Body 1rem, labels 0.875rem, nothing smaller. Changing numbers use `font-variant-numeric: tabular-nums`.
- Sentence case. No uppercase labels.

## Layout

- One screen, up to 960px wide: header, stage, footer.
- The stage is the largest panel: a pane of dark glass, `--panel` at 62%, so the city behind the page shows through.
- The control dock is narrower than the stage and overlaps its lower edge by 2.5rem. This is the only overlap.
- Footer in three columns `1fr auto 1fr`: years of the project on the left, a small line icon of the subject in `--cyan` in the middle, links and the author on the right.
- Below 640px the dock becomes two rows; nothing scrolls sideways at 320px.

## Background: a city of lines

One SVG fixed behind the page, drawn by a small script and the same on every visit. It has only 1px lines, no fills except the page colour, no images.

- `viewBox="0 0 1600 900"`, `preserveAspectRatio="xMidYMid slice"`, and `vector-effect: non-scaling-stroke` on every path, so it covers any screen with crisp lines.
- The horizon is at y = 440, behind the main object.
- Two rows of buildings stand on the horizon side by side: far (24 to 58 units wide, up to 400 high, 50% opacity) and near (54 to 108 wide, up to 330 high). A seeded random generator picks the sizes. Heights are multiplied by `0.2 + 0.8 * distance from the centre`, so the middle stays low and free.
- Walls are filled with `--bg` and outlined with `--edge`. Roofs alternate: flat, one cut corner like the panels, a step, a mast.
- About 30% of the near windows are lit: 6-unit strokes in `--cyan` at 40% opacity.
- Below the horizon run the streets in `--grid`: avenues from one vanishing point every 200 units, and cross streets at `horizon + (900 - horizon) / n`.
- The city does not move and is hidden from assistive technology, in forced colours, in high contrast and in print.

## Components

- Panels have two cut corners, top left and bottom right: 32px on the stage, 18px on the dock, 10px on small controls. The shape sits on pseudo-elements, so focus rings, menus and hints are not clipped.
- Main button: `--yellow` with one cut corner over a `--magenta` copy shifted by 4px; 6px on hover, 0 when pressed.
- Choice of a few values: a row of equal cells with 1px `--edge` lines; the selected cell is filled with `--cyan`.
- Icon buttons: 44 to 52px, 1px `--edge` outline, filled with `--cyan` when switched on.
- Hints: a small `--panel-raised` box with an `--edge` border above the control.

```css
.panel {
  --shape: polygon(var(--cut) 0, 100% 0, 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, 0 100%, 0 var(--cut));
  position: relative;
  isolation: isolate;
}

.panel::before,
.panel::after {
  position: absolute;
  clip-path: var(--shape);
  content: '';
}

.panel::before {
  inset: 0;
  z-index: -3;
  background: var(--edge);
}

.panel::after {
  inset: 1px;
  z-index: -2;
  background: var(--panel);
}
```

## Motion

- Movement answers an action. The main object moves for 800ms with `cubic-bezier(0.2, 0.75, 0.25, 1)`, then the result appears.
- Small state changes take 150 to 200ms. No constant flicker, scanlines or glitch loops.
- With `prefers-reduced-motion` the result appears at once.

## Accessibility

- Text contrast of at least 4.5:1 in both themes.
- Focus: 3px `--yellow` outline (`--magenta` in the light theme), 3px away from the element.
- Touch targets of at least 44px; results are announced through `role="status"`.
- In forced colours (Windows high contrast) every state stays visible: selected, checked, pressed, focused.

## Check before finishing

1. Only the main result glows, and only one button is yellow.
2. No fake coordinates, version numbers or status tickers.
3. No rounded cards, blurred glass or emoji are left.
4. Both themes, 320px, 640px and 1280px look intentional.
