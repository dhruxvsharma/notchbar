import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Mark, Notchbar } from "../../src";
import { items } from "./App";
import "../../src/styles.css";
import "./render.css";

const scene = new URLSearchParams(location.search).get("scene") ?? "hero";
const nav = (state: "paper" | "glass", maxWidth = 1080) => (
  <Notchbar brand={{ name: "notchbar" }} items={items} cta={{ label: "Get started", href: "#" }} state={state} maxWidth={maxWidth} />
);

function Hero() {
  return (
    <div className="r-stage r-hero">
      <div className="r-art" />
      <div className="r-frame">{nav("glass")}</div>
      <div className="r-lockup">
        <div className="r-word">
          <span className="r-mark"><Mark /></span>
          notchbar
        </div>
        <p className="r-line">A React navbar that hangs from the top of the page.</p>
        <code className="r-npm">npm i notchbar</code>
      </div>
    </div>
  );
}

function Split() {
  return (
    <div className="r-stage r-split">
      <section className="r-half r-half--paper">
        <div className="r-frame">{nav("paper", 900)}</div>
        <p className="r-say">Paper at the top.</p>
      </section>
      <section className="r-half r-half--glass">
        <div className="r-art" />
        <div className="r-frame">{nav("glass", 900)}</div>
        <p className="r-say">Glass once you scroll.</p>
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode>{scene === "split" ? <Split /> : <Hero />}</StrictMode>);
