// Example sites wearing notchbar, shown inside the tablet and phone on the demo page.
// ?t=lumen (a planning tool, tablet) | grove (a plant shop, phone). ?play=1 runs a hands-off tour.
import { StrictMode, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import { createRoot } from "react-dom/client";
import {
  NewMark,
  Notchbar,
  PanelCards,
  PanelFooter,
  PanelGrid,
  PanelHeader,
  PanelLink,
  PanelRows,
  PanelSplit,
  type NavItem,
} from "../../src";
import "../../src/styles.css";
import "./site.css";

const q = new URLSearchParams(location.search);
const T = q.get("t") === "grove" ? "grove" : "lumen";
const PLAY = q.get("play") === "1";

const ico = (d: string, size = 16) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ================================================================ Lumen */

const LUMEN = "#e5484d";

const lumenItems: NavItem[] = [
  {
    label: "Product",
    width: "33rem",
    panel: () => (
      <>
        <PanelHeader title="Product" aside="Roadmaps 2.0" />
        <PanelCards
          items={[
            { href: "#roadmaps", title: "Roadmaps", text: "Quarters that fit on one screen.", icon: ico("M2.5 4h11M2.5 8h7M2.5 12h9") },
            { href: "#docs", title: "Docs", text: "Specs that live next to the work.", icon: ico("M4 2.5h5.5l2.5 2.5v8.5H4zM6.5 7.5h3M6.5 10h3") },
            { href: "#releases", title: "Releases", text: "Ship notes that write themselves.", icon: ico("M8.5 2 4 9h4l-.5 5L12 7H8z") },
          ]}
        />
        <PanelFooter>
          <span>New: timeline dependencies</span>
          <PanelLink href="#changelog">What changed</PanelLink>
        </PanelFooter>
      </>
    ),
  },
  {
    label: "Resources",
    width: "37rem",
    panel: () => (
      <PanelSplit
        left={
          <>
            <PanelHeader title="Learn" />
            <PanelRows
              rows={[
                { href: "#guides", title: "Guides", meta: "12" },
                { href: "#templates", title: "Templates", meta: "30", badge: <NewMark /> },
                { href: "#changelog", title: "Changelog", meta: "Weekly" },
              ]}
            />
          </>
        }
        right={
          <PanelGrid
            title="Popular templates"
            links={[
              { href: "#t-roadmap", label: "Roadmap" },
              { href: "#t-standup", label: "Standup" },
              { href: "#t-retro", label: "Retro" },
              { href: "#t-okr", label: "OKRs" },
            ]}
          />
        }
      />
    ),
  },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
];

const BARS = [
  { name: "Billing v2", team: "#e5484d", from: 4, len: 30, done: 72, who: ["#f5a097", "#8fb3ff"] },
  { name: "Mobile beta", team: "#f59e0b", from: 18, len: 34, done: 40, who: ["#ffd27a"] },
  { name: "Onboarding", team: "#2f6bff", from: 9, len: 22, done: 100, who: ["#9ad3a8", "#f5a097", "#c8b6ff"] },
  { name: "Search", team: "#1f9d55", from: 30, len: 38, done: 18, who: ["#8fb3ff"] },
  { name: "Q3 launch", team: "#121214", from: 52, len: 22, done: 0, who: ["#ffd27a", "#9ad3a8"] },
  { name: "Docs refresh", team: "#0ea5b7", from: 40, len: 18, done: 55, who: ["#c8b6ff"] },
];

function Avatar({ c, s = 22 }: { c: string; s?: number }) {
  return <i className="l-av" style={{ background: c, width: s, height: s }} />;
}

function LumenApp() {
  return (
    <div className="l-app" aria-hidden>
      <div className="l-app-bar">
        <span className="l-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="l-app-path">Lumen / Product / Q3 roadmap</span>
        <span className="l-app-share">Share</span>
      </div>
      <div className="l-app-body">
        <aside className="l-side">
          <p className="l-ws">
            <span className="l-ws-mark" />
            Northwind
          </p>
          {[
            ["Inbox", "M2.5 9.5h3l1 2h3l1-2h3M2.5 9.5 4 3.5h8l1.5 6v3h-11z", "3"],
            ["My issues", "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM5.8 8l1.5 1.5 3-3", ""],
            ["Roadmap", "M2.5 4h11M2.5 8h7M2.5 12h9", ""],
            ["Docs", "M4 2.5h5.5l2.5 2.5v8.5H4z", ""],
            ["Releases", "M8.5 2 4 9h4l-.5 5L12 7H8z", ""],
          ].map(([l, d, n]) => (
            <p key={l} className={`l-nav${l === "Roadmap" ? " is-on" : ""}`}>
              {ico(d, 14)}
              {l}
              {n && <b>{n}</b>}
            </p>
          ))}
          <p className="l-side-h">Teams</p>
          {[
            ["Payments", "#e5484d"],
            ["Mobile", "#f59e0b"],
            ["Growth", "#2f6bff"],
            ["Platform", "#1f9d55"],
          ].map(([t, c]) => (
            <p key={t} className="l-nav">
              <i className="l-team" style={{ background: c }} />
              {t}
            </p>
          ))}
        </aside>
        <div className="l-main">
          <div className="l-main-head">
            <div>
              <p className="l-crumb">Roadmap</p>
              <h3>Q3 2026</h3>
            </div>
            <div className="l-views">
              <span className="is-on">Timeline</span>
              <span>Board</span>
              <span>List</span>
            </div>
            <div className="l-people">
              {["#f5a097", "#8fb3ff", "#9ad3a8", "#ffd27a"].map((c) => (
                <Avatar key={c} c={c} s={24} />
              ))}
            </div>
          </div>
          <div className="l-time">
            <div className="l-months">
              <span>July</span>
              <span>August</span>
              <span>September</span>
            </div>
            <div className="l-rows">
              <i className="l-today" style={{ left: "47%" }}>
                <b>Today</b>
              </i>
              {BARS.map((b) => (
                <div key={b.name} className="l-row">
                  <div className="l-bar" style={{ "--c": b.team, left: `${b.from}%`, width: `${b.len}%` } as CSSProperties}>
                    <span className="l-bar-fill" style={{ width: `${b.done}%` }} />
                    <span className="l-bar-name">{b.name}</span>
                    <span className="l-bar-who">
                      {b.who.map((c) => (
                        <Avatar key={c} c={c} s={18} />
                      ))}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Lumen() {
  const mark = (
    <span className="s-mark" aria-hidden>
      <svg viewBox="0 0 24 24" width="16" height="16">
        <path d="M12 4a8 8 0 1 0 0 16V4z" fill="currentColor" />
      </svg>
    </span>
  );
  return (
    <div className="s s--lumen" style={{ "--a": LUMEN } as CSSProperties}>
      <Notchbar brand={{ name: "Lumen", href: "#", mark }} items={lumenItems} cta={{ label: "Start planning", href: "#start" }} accent={LUMEN} maxWidth={1040} />
      <header className="l-hero">
        <a className="l-pill" href="#changelog">
          <NewMark />
          <span>Roadmaps 2.0 is out</span>
          {ico("M6 4l4 4-4 4")}
        </a>
        <h1>
          Plan the launch your
          <br />
          whole team can see.
        </h1>
        <p>Roadmaps, docs and releases on one calm surface. Built for teams who ship every week.</p>
        <div className="l-actions">
          <a className="s-btn s-btn--solid" href="#start">
            Start planning free
          </a>
          <a className="s-btn" href="#demo">
            Book a demo
          </a>
        </div>
      </header>
      <LumenApp />
      <section className="l-logos" aria-label="Customers">
        <p>Planning with Lumen</p>
        <div>
          <span className="lg lg-1">Northwind</span>
          <span className="lg lg-2">halcyon</span>
          <span className="lg lg-3">PARALLEL</span>
          <span className="lg lg-4">Kite&amp;Co</span>
          <span className="lg lg-5">orbital</span>
        </div>
      </section>
      <section className="l-feats">
        {[
          { t: "Timelines that move", p: "Drag a bar and everything that depends on it follows.", c: "#ffe1dc" },
          { t: "Docs beside the work", p: "Every project carries its spec, decisions and notes.", c: "#dfe8ff" },
          { t: "Release notes, drafted", p: "Merged work turns into a changelog you can edit.", c: "#dff3e4" },
        ].map((f) => (
          <article key={f.t}>
            <div className="l-feat-art" style={{ background: f.c }}>
              <i />
              <i />
              <i />
            </div>
            <h2>{f.t}</h2>
            <p>{f.p}</p>
          </article>
        ))}
      </section>
      <section className="l-quote">
        <blockquote>“We stopped holding status meetings. The roadmap answers before anyone asks.”</blockquote>
        <p>
          <Avatar c="#f5a097" s={32} />
          <span>
            <b>Maya Okafor</b>
            Head of Product, Northwind
          </span>
        </p>
      </section>
    </div>
  );
}

/* ================================================================ Grove */

const GROVE = "#1f9d55";

const groveItems: NavItem[] = [
  {
    label: "Shop",
    width: "30rem",
    mobile: [
      { label: "All plants", href: "#all", meta: "86" },
      { label: "Easy care", href: "#easy", meta: "24" },
      { label: "Pet safe", href: "#pets", badge: "New" },
      { label: "Big plants", href: "#big", meta: "12" },
    ],
    panel: () => <PanelHeader title="Shop" />,
  },
  {
    label: "Care",
    width: "30rem",
    mobile: [
      { label: "Watering guide", href: "#water" },
      { label: "Ask a botanist", href: "#ask", meta: "Chat" },
    ],
    panel: () => <PanelHeader title="Care" />,
  },
  { label: "Journal", href: "#journal" },
];

/** A potted plant, drawn: leaves fan out from the stem, each with a vein. */
function Plant({ hue = 145, pot = "#d9774b", leaves = 7, h = 160 }: { hue?: number; pot?: string; leaves?: number; h?: number }) {
  const ls = Array.from({ length: leaves }, (_, i) => {
    const t = leaves === 1 ? 0.5 : i / (leaves - 1);
    const a = -62 + t * 124;
    const len = 52 + Math.sin(t * Math.PI) * 26;
    return { a, len, shade: i % 2 };
  });
  return (
    <svg viewBox="0 0 160 170" height={h} aria-hidden className="g-plant">
      {ls.map((l, i) => (
        <g key={i} transform={`translate(80 112) rotate(${l.a})`}>
          <path d={`M0 0 Q2 ${-l.len * 0.5} 0 ${-l.len}`} stroke={`hsl(${hue} 35% 30%)`} strokeWidth="2" fill="none" />
          <path
            d={`M0 ${-l.len * 0.45} C ${l.len * 0.42} ${-l.len * 0.6}, ${l.len * 0.3} ${-l.len * 1.15}, 0 ${-l.len * 1.28} C ${-l.len * 0.3} ${-l.len * 1.15}, ${-l.len * 0.42} ${-l.len * 0.6}, 0 ${-l.len * 0.45} Z`}
            fill={`hsl(${hue} ${l.shade ? 48 : 42}% ${l.shade ? 34 : 42}%)`}
          />
          <path d={`M0 ${-l.len * 0.5} L0 ${-l.len * 1.2}`} stroke={`hsl(${hue} 40% 62% / .7)`} strokeWidth="1.2" />
        </g>
      ))}
      <path d="M50 112h60l-7 50a6 6 0 0 1-6 5H63a6 6 0 0 1-6-5z" fill={pot} />
      <rect x="46" y="106" width="68" height="12" rx="3" fill={pot} />
      <rect x="46" y="106" width="68" height="4" rx="2" fill="#fff" opacity=".18" />
    </svg>
  );
}

const PRODUCTS = [
  { name: "Monstera", price: 48, bg: "#e7efdc", hue: 140, pot: "#d9774b", leaves: 7, tag: "Easy" },
  { name: "Fiddle fig", price: 64, bg: "#f3eadb", hue: 120, pot: "#efe7da", leaves: 5, tag: "Big" },
  { name: "Pothos", price: 22, bg: "#dfeee9", hue: 160, pot: "#2f3a33", leaves: 9, tag: "Pet safe" },
  { name: "Calathea", price: 36, bg: "#f6e3e0", hue: 150, pot: "#c95b4a", leaves: 6, tag: "Easy" },
];

function Grove() {
  const mark = (
    <span className="s-mark" aria-hidden>
      <svg viewBox="0 0 24 24" width="16" height="16">
        <path d="M12 20V11M12 11c0-4 2.6-6.5 7-6.5 0 4.2-2.7 6.5-7 6.5zM12 14c0-3.4-2.3-5.5-6-5.5 0 3.4 2.3 5.5 6 5.5z" fill="currentColor" />
      </svg>
    </span>
  );
  return (
    <div className="s s--grove" style={{ "--a": GROVE } as CSSProperties}>
      <Notchbar brand={{ name: "Grove", href: "#", mark }} items={groveItems} cta={{ label: "Shop", href: "#shop" }} accent={GROVE} />
      <header className="g-hero">
        <p className="g-chip">Free delivery over $40</p>
        <h1>
          Plants delivered,
          <br />
          <span>care included.</span>
        </h1>
        <p className="g-sub">Potted, watered and checked on by a botanist every month.</p>
        <div className="g-feature" aria-hidden>
          <Plant h={210} leaves={8} />
          <span className="g-badge">
            <b>4.9</b>
            <i>★★★★★</i>
            <small>2,300 plant parents</small>
          </span>
        </div>
      </header>
      <div className="g-cats" aria-hidden>
        {["All", "Easy care", "Pet safe", "Big", "Hanging"].map((c, i) => (
          <span key={c} className={i === 0 ? "is-on" : ""}>
            {c}
          </span>
        ))}
      </div>
      <section className="g-grid" aria-label="Plants">
        {PRODUCTS.map((p) => (
          <article key={p.name}>
            <div className="g-pic" style={{ background: p.bg }}>
              <Plant h={120} hue={p.hue} pot={p.pot} leaves={p.leaves} />
              <span className="g-tag">{p.tag}</span>
            </div>
            <div className="g-meta">
              <span>
                <b>{p.name}</b>
                <small>${p.price}</small>
              </span>
              <i aria-hidden>+</i>
            </div>
          </article>
        ))}
      </section>
      <section className="g-care">
        <p className="g-care-k">Grove Care</p>
        <h2>A botanist checks in every month.</h2>
        <span className="g-care-btn">Add for $6</span>
      </section>
    </div>
  );
}

/* ================================================================ the hands-off tour */

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function scrollToY(y: number, ms: number) {
  return new Promise<void>((done) => {
    const from = scrollY,
      t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      scrollTo(0, from + (y - from) * ease(t));
      t < 1 ? requestAnimationFrame(step) : done();
    };
    requestAnimationFrame(step);
  });
}

function useTour(cursor: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (!PLAY || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const el = cursor.current!;
    const touch = innerWidth < 768;
    let cx = innerWidth * (touch ? 0.7 : 0.62),
      cy = innerHeight * 0.72;
    const place = () => (el.style.transform = `translate(${cx}px, ${cy}px)`);
    place();
    const moveTo = (x: number, y: number, ms = 700) =>
      new Promise<void>((done) => {
        const fx = cx,
          fy = cy,
          t0 = performance.now();
        const step = (now: number) => {
          if (!alive) return done();
          const t = Math.min(1, (now - t0) / ms),
            e = ease(t);
          cx = fx + (x - fx) * e;
          cy = fy + (y - fy) * e - Math.sin(t * Math.PI) * 24;
          place();
          t < 1 ? requestAnimationFrame(step) : done();
        };
        requestAnimationFrame(step);
      });
    const press = async (b: HTMLElement) => {
      el.dataset.down = "";
      await sleep(120);
      b.click();
      await sleep(90);
      delete el.dataset.down;
    };
    const centre = (b: Element) => {
      const r = b.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2 + 2] as const;
    };
    const stop = () => {
      alive = false;
      el.style.opacity = "0";
    };
    addEventListener("pointerdown", stop, { once: true });
    addEventListener("wheel", stop, { once: true });
    addEventListener("touchstart", stop, { once: true });

    (async () => {
      await sleep(touch ? 1600 : 900);
      while (alive) {
        el.style.opacity = "1";
        await sleep(400);
        if (!alive) break;
        await scrollToY(touch ? 430 : 560, 1600);
        await sleep(800);
        if (touch) {
          const burger = document.querySelector<HTMLElement>(".nb-burger");
          if (burger) {
            await moveTo(...centre(burger), 800);
            if (!alive) break;
            await press(burger);
            await sleep(2600);
            if (!alive) break;
            await press(burger);
          }
        } else {
          const btns = document.querySelectorAll<HTMLElement>(".nb-item");
          for (const i of [0, 1]) {
            const b = btns[i];
            if (!b || !alive) break;
            await moveTo(...centre(b), i ? 520 : 820);
            if (!alive) break;
            await press(b);
            await sleep(2000);
          }
          if (!alive) break;
          await moveTo(innerWidth * 0.66, innerHeight * 0.74, 800);
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
          (document.activeElement as HTMLElement | null)?.blur();
        }
        await sleep(700);
        if (!alive) break;
        await scrollToY(0, 1400);
        el.style.opacity = "0";
        await sleep(2200);
      }
    })();
    return () => {
      alive = false;
    };
  }, [cursor]);
}

function Cursor({ cref }: { cref: RefObject<HTMLDivElement | null> }) {
  const touch = innerWidth < 768;
  return (
    <div ref={cref} className={`s-cursor${touch ? " s-cursor--touch" : ""}`} aria-hidden>
      {touch ? (
        <span className="s-touch" />
      ) : (
        <svg width="22" height="22" viewBox="0 0 22 22">
          <path d="M4 2.5 17.5 11 11 12.4 8 18.8z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

function Site({ children }: { children: ReactNode }) {
  const cursor = useRef<HTMLDivElement>(null);
  useTour(cursor);
  return (
    <>
      {children}
      <Cursor cref={cursor} />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Site>{T === "grove" ? <Grove /> : <Lumen />}</Site>
  </StrictMode>,
);
