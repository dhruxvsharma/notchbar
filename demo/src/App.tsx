import {
  LiquidTabNav,
  NewMark,
  PanelCards,
  PanelFooter,
  PanelGrid,
  PanelHeader,
  PanelLink,
  PanelRows,
  PanelSplit,
  type NavItem,
} from "../../src";

const icon = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const items: NavItem[] = [
  {
    label: "Product",
    width: "34rem",
    mobile: [
      { label: "Boards", href: "#boards", meta: "Plan" },
      { label: "Docs", href: "#docs", meta: "Write" },
      { label: "Automations", href: "#automations", badge: "New" },
    ],
    panel: () => (
      <>
        <PanelHeader title="Product" aside="v4.2" />
        <PanelCards
          items={[
            { href: "#boards", title: "Boards", text: "Plan the week on one shared surface.", icon: icon("M2.5 3.5h11v9h-11zM6.5 3.5v9M10 3.5v9") },
            { href: "#docs", title: "Docs", text: "Specs that stay next to the work.", icon: icon("M4 2.5h5.5l2.5 2.5v8.5H4zM6.5 7.5h3M6.5 10h3") },
            { href: "#automations", title: "Automations", text: "Move cards when something ships.", icon: icon("M8.5 2 4 9h4l-.5 5L12 7H8z") },
          ]}
        />
        <PanelFooter>
          <span>See what changed this month.</span>
          <PanelLink href="#changelog">Changelog</PanelLink>
        </PanelFooter>
      </>
    ),
  },
  {
    label: "Resources",
    width: "40rem",
    mobile: [
      { label: "Guides", href: "#guides" },
      { label: "Templates", href: "#templates" },
    ],
    panel: () => (
      <PanelSplit
        left={
          <>
            <PanelHeader title="Read" />
            <PanelRows
              rows={[
                { href: "#guides", title: "Guides", meta: "12" },
                { href: "#templates", title: "Templates", meta: "30", badge: <NewMark /> },
                { href: "#webinars", title: "Webinars", meta: "Live" },
              ]}
            />
          </>
        }
        right={
          <PanelGrid
            title="Popular"
            links={[
              { href: "#roadmaps", label: "Roadmaps" },
              { href: "#standups", label: "Standups" },
              { href: "#retros", label: "Retros" },
              { href: "#okrs", label: "OKRs" },
              { href: "#hiring", label: "Hiring" },
              { href: "#launches", label: "Launches" },
            ]}
          />
        }
      />
    ),
  },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
];

export function App() {
  return (
    <>
      <LiquidTabNav brand={{ name: "Acme" }} items={items} cta={{ label: "Get started", href: "#start" }} />
      <main>
        <header className="demo-hero">
          <p className="demo-kicker">liquid-tab-nav</p>
          <h1>A navbar that hangs from the top of the page.</h1>
          <p className="demo-lead">Paper while you read the top. Glass once you scroll. Open a menu, then move between them.</p>
        </header>
        <section id="pricing" className="demo-band demo-band--a">
          <h2>Pricing</h2>
          <p>Scroll past this band and watch the link above mark itself.</p>
        </section>
        <section id="customers" className="demo-band demo-band--b">
          <h2>Customers</h2>
          <p>The glass bends whatever passes under it, in Chromium.</p>
        </section>
        <section className="demo-band demo-band--c">
          <h2>That is the whole thing.</h2>
        </section>
      </main>
    </>
  );
}
