// The 1200x630 share card, rendered with the real component and saved as public/og.png.
import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { NewMark, Notchbar, type NavItem } from "../../src";
import "../../src/styles.css";
import "./og.css";

const links = (l: string[]): NavItem[] => l.map((x) => ({ label: x, href: `/${x.toLowerCase()}` }));

function Hang({ children, className }: { children: ReactNode; className: string }) {
  return <div className={`og-hang ${className}`}>{children}</div>;
}

function Card() {
  return (
    <div className="og">
      <Hang className="og-top">
        <Notchbar brand={{ name: "notchbar" }} items={links(["Component", "Resources", "Install"])} cta={{ label: "GitHub", href: "/" }} state="paper" maxWidth={1040} />
      </Hang>
      <div className="og-body">
        <div className="og-copy">
          <p className="og-eyebrow">
            <span>React component</span>
            <NewMark />
          </p>
          <h1>
            The navbar that{" "}
            <span className="og-marked">
              hangs
              <svg viewBox="0 0 80 8" preserveAspectRatio="none" aria-hidden>
                <path d="M2 4.2 C20 5.6 42 3.2 60 3.9 S73 4.9 78 2.8" fill="none" stroke="#e5484d" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            from the top of your page.
          </h1>
          <p className="og-sub">Paper while you read. Liquid glass once you scroll.</p>
        </div>
        <Hang className="og-glass">
          <div className="og-cards" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </div>
          <Notchbar brand={{ name: "Acme" }} items={links(["Docs"])} cta={{ label: "Join", href: "/" }} state="glass" maxWidth={270} />
        </Hang>
      </div>
      <div className="og-foot">
        <code>npm i notchbar motion</code>
        <span>
          by <b>Dhruv Sharma</b> · @dhruxvsharma
        </span>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Card />
  </StrictMode>,
);
