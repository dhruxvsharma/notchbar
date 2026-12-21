# notchbar

**A liquid glass React navbar that hangs from the top of your page.**

It sits like paper while you read, turns to liquid glass once you scroll, and opens one menu panel that reshapes itself as you move between menus. Works with Next.js, React Router and plain React.

[![npm](https://img.shields.io/npm/v/notchbar?color=e5484d&label=npm)](https://www.npmjs.com/package/notchbar)
[![downloads](https://img.shields.io/npm/dm/notchbar?color=121214)](https://www.npmjs.com/package/notchbar)
[![bundle size](https://img.shields.io/bundlephobia/minzip/notchbar?color=121214&label=min%2Bgzip)](https://bundlephobia.com/package/notchbar)
[![types](https://img.shields.io/npm/types/notchbar?color=121214)](https://www.npmjs.com/package/notchbar)
[![license](https://img.shields.io/npm/l/notchbar?color=121214)](LICENSE)
[![stars](https://img.shields.io/github/stars/dhruxvsharma/notchbar?style=flat&color=121214)](https://github.com/dhruxvsharma/notchbar/stargazers)

**[See it live →](https://notchbar-kappa.vercel.app/)**

[![notchbar, a liquid glass React navbar, in its glass state with the Product menu open](assets/notchbar-hero.png)](https://notchbar-kappa.vercel.app/)

## Why you might like it

- **It feels physical.** The tab squashes and stretches as it springs, like it has weight.
- **Glass that forms, not swaps.** The paper dissolves, a glint sweeps across, and in Chrome the edges bend what passes under them.
- **One panel for every menu.** It resizes between menus and slides in from the side you came from.
- **Small touches.** Hand-drawn hover strokes, a breathing dot on the button, "New" circled in marker.
- **Works for everyone.** Real links and buttons, keyboard support, Escape to close, a phone menu below 768px, and plain fades when someone asks for reduced motion.

![The same nav twice: paper at the top of the page, glass once you scroll](assets/notchbar-states.png)

## Get started

```bash
npm i notchbar motion
```

```tsx
import { Notchbar } from "notchbar";
import "notchbar/styles.css";

export function Header() {
  return (
    <Notchbar
      brand={{ name: "Acme" }}
      items={[
        { label: "Pricing", href: "/pricing" },
        { label: "Docs", href: "/docs" },
      ]}
      cta={{ label: "Sign up", href: "/signup" }}
    />
  );
}
```

That's it. The nav is fixed to the top, so leave about 80px of space above your content.

Needs React 18 or newer and [motion](https://motion.dev).

## Add a menu

Give an item a `panel` instead of an `href`, and build the panel from ready-made blocks:

```tsx
import { Notchbar, PanelHeader, PanelRows, NewMark } from "notchbar";

const items = [
  {
    label: "Product",
    panel: () => (
      <>
        <PanelHeader title="Product" />
        <PanelRows
          rows={[
            { href: "/boards", title: "Boards", meta: "Plan" },
            { href: "/docs", title: "Docs", badge: <NewMark /> },
          ]}
        />
      </>
    ),
    // what this menu shows in the phone menu
    mobile: [
      { label: "Boards", href: "/boards" },
      { label: "Docs", href: "/docs" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];
```

A panel can hold anything you like. The blocks just save you the styling:

| Block | What it is |
|---|---|
| `PanelHeader` | A small heading row, with an optional note on the right |
| `PanelRows` | One link per row, with an arrow that slides in on hover |
| `PanelCards` | Links with an icon, a title and a line of text |
| `PanelGrid` | A compact two-column grid of short links |
| `PanelSplit` | Two columns side by side |
| `PanelFooter` and `PanelLink` | A quiet strip along the bottom, with an underlined link |
| `NewMark` | "New", circled in marker |
| `usePanel()` | Gives you `close()` for your own panel content |

Links whose `href` starts with `#` underline themselves while that section is on screen.

## Next.js and React Router

Pass your router's link so navigation stays client-side:

```tsx
import Link from "next/link";

<Notchbar linkComponent={Link} brand={{ name: "Acme" }} items={items} />;
```

The build already includes `"use client"`. For React Router, wrap its `Link` so it reads `href`:

```tsx
const RouterLink = ({ href, ...rest }) => <Link to={href} {...rest} />;
```

## Make it yours

One prop sets your colour. It tints the hover strokes, the button's dot and every "New":

```tsx
<Notchbar accent="#2f6bff" ... />
```

Everything else is plain CSS variables:

```css
.nb {
  --nb-ink: #111;                         /* text */
  --nb-muted: #8f8f8a;                    /* secondary text */
  --nb-paper: #efefec;                    /* the tab at the top of the page */
  --nb-glass: rgba(255, 255, 255, 0.42);  /* the glass tint */
  --nb-font-marker: "Gochi Hand", cursive; /* for the "New" marks */
}
```

The nav uses your page's font. "New" marks look best with a handwriting font like [Gochi Hand](https://fonts.google.com/specimen/Gochi+Hand).

## Props

| Prop | Default | What it does |
|---|---|---|
| `brand` | required | `{ name, href?, mark?, label? }`. The logo on the left. `mark` swaps in your own logo. |
| `items` | required | The links and menus in the middle. |
| `cta` | none | `{ label, href }`. The button on the right. |
| `accent` | `#e5484d` | The marker colour. |
| `state` | `"auto"` | `"auto"` follows the scroll. `"paper"` or `"glass"` pins one look. |
| `maxWidth` | `1024` | How wide the paper tab gets, in px. |
| `compactAt` | `56` | How far you scroll (px) before it turns to glass. |
| `expandAt` | `24` | How close to the top (px) before it stretches back. |
| `linkComponent` | `"a"` | Your router's link. |
| `className` | none | Added to the outer `<header>`. |

<details>
<summary>Item types</summary>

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

</details>

<details>
<summary>Browser support</summary>

Everything works in every modern browser. The bending glass uses an SVG filter that only Chromium supports, so Safari and Firefox get clean frosted glass instead. With *reduce transparency* turned on, the glass becomes solid.

</details>

## Run the demo locally

```bash
git clone https://github.com/dhruxvsharma/notchbar
cd notchbar
npm install
npm run demo
```

## Made by

**Dhruv Sharma** · [X](https://x.com/Dhruxvsharma) · [LinkedIn](https://www.linkedin.com/in/dhruxvsharma/) · [Instagram](https://www.instagram.com/dhruxvsharma/) · [GitHub](https://github.com/dhruxvsharma)

If notchbar ends up on your site, I'd love to see it. Tag me on X, or open an issue with a link.

If it saved you some time, a ⭐ on the repo helps other people find it.

## License

MIT © Dhruv Sharma
