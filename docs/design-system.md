# Design System

## Direction

A personal research site with a maritime character taken from Numenor: deep
water, pale stone, silver and old gold. The home page has three bands: a navy
introduction with a glowing fractal tree, a sea-colored About section, and post cards
on stone. Inner pages are stone with a light reading panel.

1. No slogans, eyebrow labels, glows, rings, grid backgrounds or entrance
   animations.
2. Labels use sentence case. Only the Nimloth Capital wordmark and the three
   navigation links are set in spaced capitals.
3. Links are sea-colored with a gold underline. Gold otherwise marks the tree
   mark, the one primary button and hover states.
4. Data views (the momentum heatmap and charts) stay dense and
   instrument-like.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#071c2f` | Masthead, footer, primary ink |
| Raised navy | `#0c2a42` | Dark surface variation |
| Sea | `#1f6877` | Research accent and positive data |
| Pale sea | `#9db8bc` | Secondary text on dark surfaces |
| Stone | `#eee8dc` | Page background |
| Light stone | `#f8f4eb` | Reading surfaces |
| Silver | `#c5d0d1` | Fine detail and dark-surface text |
| Old gold | `#bd9857` | Navigation and emphasis |
| Light gold | `#dfc894` | Primary action and hero emphasis |
| Bronze | `#b17742` | Negative heatmap values |

Gold is intentionally scarce. It indicates direction or hierarchy rather than
decoration.

## Typography

- Display: Baskerville-style serif for titles and research headings
- Body: Palatino-style serif for long-form reading
- Interface: Optima-style humanist sans serif for controls and metadata

These are platform font stacks rather than downloaded web fonts. This keeps
local development and production builds independent of external font services.

## Mark

The Nimloth mark is an original inline SVG: an abstract tree above two water
lines with a single point of light. It appears in light gold beside the wordmark in
the header and footer, inside a thin diamond in the header. The home page
introduction shows a separate image of a glowing fractal tree
(`public/fractal-tree.webp`).

## Responsive Behavior

The momentum matrix retains every forward horizon without horizontal scrolling.
Labels and values reduce progressively on narrow screens, while tooltips become
fixed panels near the bottom edge so their contents remain readable.
