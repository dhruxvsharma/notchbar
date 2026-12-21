// The share card, rendered with the real component.
// og.html            -> 1200x630, saved as public/og.png (X, LinkedIn, Slack, iMessage)
// og.html?github     -> 1280x640, saved as assets/social-preview.png (GitHub's repo preview)
// Screenshot at device scale 2 so it stays sharp on retina feeds.
import { StrictMode, useEffect, useRef, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { NewMark, Notchbar, PanelHeader, PanelRows, type NavItem } from "../../src";
import "../../src/styles.css";
import "./og.css";

const github = new URLSearchParams(location.search).has("github");
document.documentElement.classList.toggle("og-gh", github);

const links = (l: string[]): NavItem[] => l.map((x) => ({ label: x, href: `/${x.toLowerCase()}` }));

const glassItems: NavItem[] = [
  {
    label: "Product",
    width: "19rem",
    panel: () => (
      <>
        <PanelHeader title="Product" aside="v0.2" />
        <PanelRows
          rows={[
            { href: "/boards", title: "Boards", meta: "Plan" },
            { href: "/docs", title: "Docs", badge: <NewMark /> },
            { href: "/sync", title: "Sync", meta: "Live" },
          ]}
        />
      </>
    ),
  },
  { label: "Pricing", href: "/pricing" },
];

function Hang({ children, className }: { children: ReactNode; className: string }) {
  return <div className={`og-hang ${className}`}>{children}</div>;
}

/** The glass nav with its menu open, over a page that has scrolled. */
function Window() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = setTimeout(() => ref.current?.querySelector<HTMLButtonElement>("button[aria-expanded]")?.click(), 120);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="og-window" ref={ref}>
      <div className="og-page" aria-hidden>
        <p className="og-page-kicker">Field notes · Issue 14</p>
        <p className="og-page-title">Small teams, slow mornings.</p>
        <div className="og-page-art">
          <i />
          <i />
          <i />
          <i />
        </div>
        <p className="og-page-line" />
        <p className="og-page-line short" />
      </div>
      <Hang className="og-glass">
        <Notchbar brand={{ name: "Acme" }} items={glassItems} cta={{ label: "Join", href: "/" }} state="glass" maxWidth={420} />
      </Hang>
    </div>
  );
}

function Card() {
  return (
    <div className="og">
      <Hang className="og-top">
        <Notchbar brand={{ name: "notchbar" }} items={links(["Component", "Resources", "Install"])} cta={{ label: "Star on GitHub", href: "/" }} state="paper" maxWidth={1040} />
      </Hang>
      <div className="og-body">
        <div className="og-copy">
          <p className="og-eyebrow">
            <span>React navbar</span>
            <NewMark />
          </p>
          <h1>
            The navbar
            <br />
            that{" "}
            <span className="og-marked">
              hangs
              <svg viewBox="0 0 80 8" preserveAspectRatio="none" aria-hidden>
                <path d="M2 4.2 C20 5.6 42 3.2 60 3.9 S73 4.9 78 2.8" fill="none" stroke="#e5484d" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            from the top
            <br />
            of your page.
          </h1>
          <p className="og-sub">Paper while you read. Liquid glass once you scroll.</p>
          <div className="og-foot">
            <code>npm i notchbar</code>
            <span>
              by <b>Dhruv Sharma</b>
            </span>
          </div>
        </div>
        <Window />
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Card />
  </StrictMode>,
);
