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
- The stage is the largest panel. Behind the object lies a grid floor in perspective that fades towards the horizon.
- The control dock is narrower than the stage and overlaps its lower edge by 2.5rem. This is the only overlap.
- Below 640px the dock becomes two rows; nothing scrolls sideways at 320px.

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

.stage__floor {
  position: absolute;
  inset: 1px;
  z-index: -1;
  overflow: hidden;
  clip-path: var(--shape);
}

.stage__floor::before {
  position: absolute;
  inset: 45% -60% -40%;
  background:
    linear-gradient(var(--grid) 1px, transparent 1px) 0 0 / 100% 48px,
    linear-gradient(90deg, var(--grid) 1px, transparent 1px) 50% 0 / 48px 100%;
  transform: perspective(420px) rotateX(58deg);
  transform-origin: top;
  mask-image: linear-gradient(transparent, #000 45%);
  content: '';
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
