# notchbar

[![npm](https://img.shields.io/npm/v/notchbar?color=e5484d&label=npm)](https://www.npmjs.com/package/notchbar)
[![license](https://img.shields.io/npm/l/notchbar?color=121214)](LICENSE)

**[Live demo](https://notchbar-kappa.vercel.app/)** · [npm](https://www.npmjs.com/package/notchbar) · made by [Dhruv Sharma](https://github.com/dhruxvsharma)

A React navbar that hangs from the top edge of the page like a notch, joined to it by curved shoulders.

At the top of the page it is wide and quiet, in a paper tone. Scroll, and it pulls in to a narrower strip of liquid glass that bends whatever passes under it. Scroll back up and it stretches out again with a little overshoot. Menus open one shared panel that changes size between menus and slides its contents the way your pointer moved.

![notchbar in its glass state with the Product menu open, above the notchbar wordmark](assets/notchbar-hero.png)

![The same nav twice: paper at the top of the page, glass once you scroll](assets/notchbar-states.png)

## What it does

- **One shape, redrawn live.** The tab and its curved shoulders are a single SVG path traced from the tab's current size. The fill, hairline, inner rim and shadow all follow that path, so nothing comes apart mid-animation.
- **Squash and stretch.** As the width springs in, the height dips and then settles, so the tab looks like it keeps its volume. The logo and button trail the edges a little and catch up.
- **Glass that forms.** The paper fades out as the glass forms, a highlight sweeps across it once, and the shadow lands a beat later. In Chromium the backdrop is bent through a displacement filter. Other browsers get plain frosted glass.
- **Menus that change size.** One panel resizes between menus, and the new content slides in from the side your pointer came from.
- **Hover that picks one link.** Pointing at a link dims the rest and draws a hand-drawn marker stroke under it. Links that point to a `#section` underline themselves while that section is on screen.
- **A full phone menu.** Below 768px the links fold into a burger menu, grouped under each menu's heading.
- **Accessible.** It uses real buttons and links, `aria-expanded` and `aria-controls`, and Escape to close. Focus rings show when you use the keyboard. With reduced motion on, the springs are replaced by plain fades.

## Install

```bash
npm i notchbar motion
```

It needs `react` 18 or newer, `react-dom` and [`motion`](https://motion.dev).

## Usage

Import the component and its stylesheet once:

```tsx
import { Notchbar, PanelCards, PanelHeader } from "notchbar";
import "notchbar/styles.css";

export function Header() {
  return (
    <Notchbar
      brand={{ name: "Acme" }}
      cta={{ label: "Get started", href: "/signup" }}
      items={[
        {
          label: "Product",
          panel: () => (
            <>
              <PanelHeader title="Product" />
              <PanelCards
                items={[
                  { href: "/boards", title: "Boards", text: "Plan the week on one shared surface." },
                  { href: "/docs", title: "Docs", text: "Specs that stay next to the work." },
                ]}
              />
            </>
          ),
          mobile: [
            { label: "Boards", href: "/boards" },
            { label: "Docs", href: "/docs" },
          ],
        },
        { label: "Pricing", href: "#pricing" },
      ]}
    />
  );
}
```

The nav is `position: fixed`, so give your page some room at the top (about 80px) so it doesn't sit on top of your content.

### Next.js

The build already starts with `"use client"`. To get client-side navigation, pass your router's link:

```tsx
import Link from "next/link";

<Notchbar linkComponent={Link} brand={{ name: "Acme" }} items={items} />;
```

React Router's `Link` works too. It's given `href`, which React Router reads as `to`, so wrap it if you need to:

```tsx
const RouterLink = ({ href, ...rest }) => <Link to={href} {...rest} />;
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `brand` | `{ name, href?, mark?, label? }` | | The logo link on the left. `mark` replaces the default orbit logo. `label` is the accessible name, which defaults to "*name*, home". |
| `items` | `NavItem[]` | | The links in the middle, in order. See below. |
| `cta` | `{ label, href }` | | The button on the right. Leave it out to hide the button. |
| `linkComponent` | `ElementType` | `"a"` | Your router's link component. |
| `accent` | `string` | `#e5484d` | The marker colour, used for the hover strokes, the button's dot and "New" marks. |
| `maxWidth` | `number` | `1024` | How wide the tab gets at the top of the page, in px. |
| `compactAt` | `number` | `56` | How far down (px) the page scrolls before the tab condenses. |
| `expandAt` | `number` | `24` | How close to the top (px) before it stretches out again. The gap between this and `compactAt` stops it flickering. |
| `state` | `"auto" \| "paper" \| "glass"` | `"auto"` | `"auto"` follows the scroll. `"paper"` or `"glass"` keeps the tab in that state, for pages that should always show one. |
| `className` | `string` | | Added to the outer `<header>`. |

### Items

An item is either a plain link or a menu.

```ts
type NavLinkItem = { label: string; href: string };

type NavMenu = {
  label: string;
  panel: (ctx: { close: () => void; reduced: boolean }) => ReactNode;
  width?: string;        // the panel's width, any CSS length. Default 36rem
  mobile?: MobileLink[]; // what this menu lists in the phone menu
};

type MobileLink = { label: string; href: string; meta?: string; badge?: ReactNode };
```

A link whose `href` starts with `#` marks itself while that section is on screen.

## Panel building blocks

A panel can hold anything. These blocks already match the nav's style and its entrance animation:

| Block | What it is |
|---|---|
| `PanelHeader` | A small mono heading row, with an optional note on the right. |
| `PanelRows` | One link per row, with a note on the right and an arrow that slides in on hover. |
| `PanelCards` | Links with an icon tile, a title and a line of description. |
| `PanelGrid` | A compact two-column grid of short links. |
| `PanelSplit` | Two columns with a hairline between them. |
| `PanelFooter` | A quiet strip along the bottom. |
| `PanelLink` | A link with an underline that draws in from the left. Made for the footer. |
| `NewMark` | "New", circled in marker. |
| `NavLink` | A plain link that uses your `linkComponent`. |
| `usePanel()` | Returns `{ close, reduced }` for your own panel content. Call `close` when someone picks a link. |

```tsx
{
  label: "Resources",
  width: "40rem",
  panel: () => (
    <PanelSplit
      left={<PanelRows rows={[{ href: "/guides", title: "Guides", meta: "12" }]} />}
      right={<PanelGrid title="Popular" links={[{ href: "/roadmaps", label: "Roadmaps" }]} />}
    />
  ),
}
```

## Theming

Everything is plain CSS with `nb-` class names and custom properties. Override them on `.nb` or on any ancestor:

```css
.nb {
  --nb-ink: #111;             /* text */
  --nb-muted: #8f8f8a;        /* secondary text */
  --nb-paper: #efefec;        /* the tab at the top of the page */
  --nb-glass: rgba(255, 255, 255, 0.42); /* the glass tint */
  --nb-font-mono: ui-monospace, Menlo, monospace;
  --nb-font-marker: "Gochi Hand", "Comic Sans MS", cursive;
}
```

The nav takes the font of the page around it. The "New" marks look best with a handwriting font like [Gochi Hand](https://fonts.google.com/specimen/Gochi+Hand).

## Browser support

The tab, the menus and the motion work in every evergreen browser. The bending glass uses an SVG filter inside `backdrop-filter`, which only Chromium supports. Safari and Firefox get frosted glass. When someone has *reduce transparency* turned on, the glass becomes solid.

## Run the demo

The demo site is live at [notchbar-kappa.vercel.app](https://notchbar-kappa.vercel.app/). It shows the nav on two example sites, a tablet and a phone, and every detail running as the real component. To run it yourself:

```bash
git clone https://github.com/dhruxvsharma/notchbar
cd notchbar
npm install
npm run demo        # dev server
npm run demo:build  # static site in demo/dist
```

## Author

Made by **Dhruv Sharma** ([@dhruxvsharma](https://github.com/dhruxvsharma)).

- X: [@Dhruxvsharma](https://x.com/Dhruxvsharma)
- LinkedIn: [dhruxvsharma](https://www.linkedin.com/in/dhruxvsharma/)
- Instagram: [@dhruxvsharma](https://www.instagram.com/dhruxvsharma/)
- GitHub: [@dhruxvsharma](https://github.com/dhruxvsharma)

If notchbar ends up on your site, I'd love to see it. Tag me on X, or open an issue with a link.

## License

MIT © Dhruv Sharma
