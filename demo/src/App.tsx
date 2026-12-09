import {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Mark,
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

const REPO = "https://github.com/dhruxvsharma/notchbar";
const NPM = "https://www.npmjs.com/package/notchbar";
const AUTHOR = "https://github.com/dhruxvsharma";
const INSTALL = "npm i notchbar motion";
const SOCIALS: [string, string, string][] = [
  ["X", "https://x.com/Dhruxvsharma", "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.18h1.7L7.4 4.73H5.58z"],
  ["LinkedIn", "https://www.linkedin.com/in/dhruxvsharma/", "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.93 1.3-1.93 2.64V21h-4z"],
  ["Instagram", "https://www.instagram.com/dhruxvsharma/", "M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 6.86a5.14 5.14 0 1 0 0 10.28 5.14 5.14 0 0 0 0-10.28zm0 8.47a3.33 3.33 0 1 1 0-6.66 3.33 3.33 0 0 1 0 6.66zm5.34-9.87a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"],
  ["GitHub", "https://github.com/dhruxvsharma", "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"],
];
const COL = 1088;

const icon = (d: string, size = 16) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ARROW_OUT = "M5 11 11 5M6.5 5H11v4.5";

/** Links that leave the site open in a new tab. Used for every link on the page, the nav's included. */
export const SmartLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function SmartLink(props, ref) {
  const ext = /^https?:/.test(props.href ?? "");
  return <a ref={ref} {...props} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : null)} />;
});

export const items: NavItem[] = [
  {
    label: "Component",
    width: "34rem",
    mobile: [
      { label: "Demo", href: "#demo" },
      { label: "Details", href: "#details" },
      { label: "Install", href: "#install" },
    ],
    panel: () => (
      <>
        <PanelHeader title="See it move" aside="v0.2.0" />
        <PanelCards
          items={[
            { href: "#demo", title: "Demo", text: "Two sites wearing it, on a tablet and a phone.", icon: icon("M2.5 3.5h11v9h-11zM2.5 6h11") },
            { href: "#details", title: "Details", text: "Glass, strokes, the button and the menus.", icon: icon("M8 2.5c2.5 3 4 5.2 4 7a4 4 0 0 1-8 0c0-1.8 1.5-4 4-7z") },
            { href: "#install", title: "Install", text: "One package, one stylesheet, every prop.", icon: icon("M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10") },
          ]}
        />
        <PanelFooter>
          <span>Plain CSS, themed with variables.</span>
          <PanelLink href={`${REPO}#theming`}>Theming</PanelLink>
        </PanelFooter>
      </>
    ),
  },
  {
    label: "Resources",
    width: "38rem",
    mobile: [
      { label: "README", href: `${REPO}#readme` },
      { label: "npm", href: NPM, meta: "0.2.0" },
      { label: "Releases", href: `${REPO}/releases` },
    ],
    panel: () => (
      <PanelSplit
        left={
          <>
            <PanelHeader title="Read" />
            <PanelRows
              rows={[
                { href: `${REPO}#readme`, title: "README", meta: "Docs" },
                { href: NPM, title: "npm", meta: "0.2.0", badge: <NewMark /> },
                { href: `${REPO}/releases`, title: "Releases", meta: "Log" },
              ]}
            />
          </>
        }
        right={
          <PanelGrid
            title="In the README"
            links={[
              { href: `${REPO}#props`, label: "Props" },
              { href: `${REPO}#items`, label: "Items" },
              { href: `${REPO}#panel-building-blocks`, label: "Panels" },
              { href: `${REPO}#theming`, label: "Theming" },
              { href: `${REPO}#nextjs`, label: "Next.js" },
              { href: `${REPO}#browser-support`, label: "Browsers" },
            ]}
          />
        }
      />
    ),
  },
  { label: "Install", href: "#install" },
];

/* ================================================================ small parts */

/** The nav's own call to action, as a page button: breathing dot, letters that roll, an arrow that draws in. */
function Cta({ label, href, tone = "ink", ext, star, onClick }: { label: string; href?: string; tone?: "ink" | "paper"; ext?: boolean; star?: boolean; onClick?: () => void }) {
  const inner = (
    <>
      <span className="nb-cta-label" aria-hidden>
        {[...label].map((ch, i) => (
          <span key={i} className="nb-cta-char" style={{ "--i": i, width: ch === " " ? "0.3em" : undefined } as CSSProperties}>
            <span>{ch === " " ? " " : ch}</span>
            <span>{ch === " " ? " " : ch}</span>
          </span>
        ))}
      </span>
      <span className="nb-cta-chip" aria-hidden>
        <svg viewBox="0 0 16 16" width="16" height="16">
          {/* star: Pika Icons, solid (pikaicons.com) */}
          {star ? (
            <svg x="0.6" y="0.4" width="14.8" height="14.8" viewBox="0 0 24 24" overflow="visible">
              <path className="nb-cta-dot" d="M13.54 2.42c-.95-.56-2.13-.56-3.08 0-.51.29-.87.79-1.16 1.3-.3.52-.63 1.21-1.03 2.06l-.02.04c-.28.57-.34.68-.41.77-.11.12-.25.22-.4.29-.1.04-.23.06-.86.15h-.04c-.94.13-1.7.23-2.28.35-.57.13-1.16.31-1.6.7-.82.73-1.18 1.85-.95 2.93.13.58.49 1.07.88 1.51.4.44.96.97 1.64 1.62l.03.03c.46.43.55.53.61.62.08.15.14.31.15.47.01.11-.01.24-.12.87l-.01.04c-.17.92-.31 1.68-.37 2.27s-.07 1.19.17 1.74c.44 1.01 1.39 1.7 2.49 1.81.59.06 1.17-.14 1.71-.38s1.21-.6 2.04-1.05l.04-.02c.56-.3.68-.36.78-.39.17-.03.33-.03.5 0 .1.03.22.09.78.39l.04.02c.82.45 1.5.81 2.04 1.05s1.12.44 1.71.38c1.09-.11 2.05-.8 2.49-1.81.24-.55.23-1.15.17-1.74s-.2-1.35-.37-2.27l-.01-.04c-.11-.63-.13-.76-.12-.87.01-.16.07-.32.15-.47.06-.09.15-.19.61-.62l.03-.03c.68-.65 1.24-1.18 1.64-1.62.39-.44.75-.93.88-1.51.23-1.08-.13-2.2-.95-2.93-.45-.39-1.03-.57-1.6-.7-.58-.12-1.34-.22-2.28-.35h-.04c-.63-.09-.76-.11-.86-.15-.15-.07-.29-.17-.4-.29-.07-.09-.13-.2-.41-.77l-.02-.04c-.4-.85-.73-1.54-1.03-2.06-.3-.51-.65-1.01-1.16-1.3" />
            </svg>
          ) : (
            <circle className="nb-cta-dot" cx="8" cy="8" r="3.2" />
          )}
          <path className="nb-cta-arrow" d={ext ? "M4.6 11.4 11.2 4.8M6.4 4.6h4.9v4.9" : "M3.5 8h8.6M8.6 4.4 12.2 8l-3.6 3.6"} pathLength={1} />
        </svg>
      </span>
      {ext && <span className="sr">(opens in a new tab)</span>}
    </>
  );
  const cls = `nb-cta btn btn--${tone}`;
  return href ? (
    <SmartLink className={cls} href={href} aria-label={label}>
      {inner}
    </SmartLink>
  ) : (
    <button type="button" className={cls} aria-label={label} onClick={onClick}>
      {inner}
    </button>
  );
}

function CopyInstall() {
  const [copied, setCopied] = useState(false);
  const t = useRef<number | undefined>(undefined);
  return (
    <button
      type="button"
      className="install"
      data-copied={copied || undefined}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(INSTALL);
          setCopied(true);
          clearTimeout(t.current);
          t.current = window.setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard blocked: the text stays selectable */
        }
      }}
    >
      <span className="install-prompt" aria-hidden>
        $
      </span>
      <code translate="no">{INSTALL}</code>
      <span className="install-icon" aria-hidden>
        <svg viewBox="0 0 16 16" width="15" height="15">
          <rect x="5" y="5" width="8.5" height="8.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M3 10.5V4a1.5 1.5 0 0 1 1.5-1.5H11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 16 16" width="15" height="15">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="sr" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}

/** The nav's hand-drawn strokes, so the page's own highlights match the hover. */
const STROKES = [
  "M2 5.2 C18 3.6 40 3.4 58 4.2 S74 5.6 78 3.2",
  "M2 4.2 C20 5.6 42 3.2 60 3.9 S73 4.9 78 2.8",
  "M2 5 C16 4 36 4.8 54 3.7 S72 3.3 78 4.7",
  "M2 3.9 C22 4.9 44 4.5 62 3.4 S75 3.6 78 5.1",
];

/** A word underlined in marker, drawn when it scrolls into view. */
function Marked({ children, n = 0, delay = 0.2 }: { children: ReactNode; n?: number; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <span className="marked">
      {children}
      <svg viewBox="0 0 80 8" preserveAspectRatio="none" aria-hidden>
        <motion.path
          d={STROKES[n % STROKES.length]}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.4"
          strokeLinecap="round"
         
          initial={{ pathLength: reduced ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: reduced ? 0 : 0.7, ease: [0.55, 0, 0.3, 1], delay: reduced ? 0 : delay }}
        />
      </svg>
    </span>
  );
}

/** A handwritten note in the margin, with a hand-drawn arrow. */
function Note({ children, className, arrow }: { children: ReactNode; className: string; arrow: string }) {
  return (
    <p className={`note ${className}`} aria-hidden>
      <span>{children}</span>
      <svg viewBox="0 0 60 60" width="44" height="44">
        <path d={arrow} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </p>
  );
}

function SectionHead({ n, title, sub, aside }: { n: string; title: ReactNode; sub: string; aside?: ReactNode }) {
  return (
    <div className="band">
      <div className="col head">
        <p className="head-n">{n}</p>
        <div className="head-main">
          <h2>{title}</h2>
          <p className="head-sub">{sub}</p>
        </div>
        {aside && <div className="head-aside">{aside}</div>}
      </div>
    </div>
  );
}

const Hatch = () => <div className="hatch" aria-hidden />;

/* ================================================================ devices */

const TAB = { vw: 1180, vh: 820, bezel: 30, top: 74, r: 52, rs: 22 };
const PHO = { vw: 390, vh: 844, bezel: 13, top: 50, r: 64, rs: 52 };
const tabW = TAB.vw + TAB.bezel * 2,
  tabH = TAB.vh + TAB.bezel * 2;
const phoW = PHO.vw + PHO.bezel * 2,
  phoH = PHO.vh + PHO.bezel * 2;

function Status({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`status${dark ? " status--dark" : ""}`}>
      <span>9:41</span>
      <span className="status-r">
        <svg viewBox="0 0 18 12" width="18" height="12">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" width="16" height="12">
          <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.3 1.3a4.7 4.7 0 0 0-6.6 0zM1 4.4a9.9 9.9 0 0 1 14 0l-1.3 1.3a8.1 8.1 0 0 0-11.4 0z" />
        </svg>
        <span className="battery">
          <i />
        </span>
      </span>
    </div>
  );
}

function Tablet({ s }: { s: number }) {
  const vh = TAB.vh - TAB.top;
  return (
    <div className="dev dev--tablet" style={{ width: tabW * s, height: tabH * s, "--s": s } as CSSProperties}>
      <span className="dev-btn dev-btn--power" />
      <span className="dev-btn dev-btn--vol1" />
      <span className="dev-btn dev-btn--vol2" />
      <div className="dev-bezel">
        <span className="dev-cam" />
        <div className="dev-screen">
          <div className="dev-chrome" style={{ height: TAB.top * s }}>
            <Status />
            <div className="safari">
              <span className="safari-ico">
                <i />
                <i />
              </span>
              <span className="safari-url">
                <svg viewBox="0 0 12 12" width="10" height="10">
                  <rect x="2" y="5" width="8" height="6" rx="1.4" fill="currentColor" />
                  <path d="M4 5V3.6a2 2 0 0 1 4 0V5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>
                lumen.app
              </span>
              <span className="safari-ico safari-ico--r">
                <i />
                <i />
              </span>
            </div>
          </div>
          <div className="dev-view" style={{ height: vh * s }}>
            <iframe src="site.html?t=lumen&play=1" title="Lumen, an example planning site wearing notchbar, on a tablet" width={TAB.vw} height={vh} style={{ transform: `scale(${s})` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone({ s }: { s: number }) {
  const vh = PHO.vh - PHO.top;
  return (
    <div className="dev dev--phone" style={{ width: phoW * s, height: phoH * s, "--s": s } as CSSProperties}>
      <span className="dev-btn dev-btn--action" />
      <span className="dev-btn dev-btn--up" />
      <span className="dev-btn dev-btn--down" />
      <span className="dev-btn dev-btn--side" />
      <div className="dev-bezel">
        <div className="dev-screen">
          <div className="dev-chrome dev-chrome--phone" style={{ height: PHO.top * s }}>
            <Status />
            <span className="island" />
          </div>
          <div className="dev-view" style={{ height: vh * s }}>
            <iframe src="site.html?t=grove&play=1" title="Grove, an example plant shop wearing notchbar, on a phone" width={PHO.vw} height={vh} style={{ transform: `scale(${s})` }} />
          </div>
          <span className="home-bar" />
        </div>
      </div>
    </div>
  );
}

/** A tablet and a phone at the same height, filling the row. */
function Devices() {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current!);
    return () => ro.disconnect();
  }, []);
  const stacked = w > 0 && w < 640;
  const gap = Math.max(24, w * 0.045);
  let H = 0;
  if (stacked) H = w / (tabW / tabH);
  else if (w) H = (w - gap) / (tabW / tabH + phoW / phoH);
  const sT = H / tabH;
  const sP = stacked ? Math.min(w * 0.72, 300) / phoW : H / phoH;
  return (
    <div ref={ref} className="devices" style={{ gap }} data-stacked={stacked || undefined}>
      {w > 0 && (
        <>
          <Tablet s={sT} />
          <Phone s={sP} />
        </>
      )}
    </div>
  );
}

/* ================================================================ bento stages */

/** A box that holds a Notchbar: its transform makes it the fixed nav's containing block. */
function Stage({ h, scale = 1, inner, focus, children, className = "" }: { h: number; scale?: number; inner?: number; focus?: number; children: (w: number) => ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(ref.current!);
    return () => ro.disconnect();
  }, []);
  const iw = inner ?? w / scale;
  const x = focus === undefined ? 0 : w / 2 - focus * scale;
  return (
    <div ref={ref} className={`stage ${className}`} style={{ height: h }}>
      <div className="stage-in" style={{ width: iw, height: h / scale, transform: `translateX(${x}px) scale(${scale})` }}>
        {w > 0 && children(iw)}
      </div>
    </div>
  );
}

function useLoop(n: number, ms: number, active: boolean) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!active || reduced) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms, active, reduced]);
  return [i, setI] as const;
}

/** Hover a nav link from code: React reads pointerover/pointerout for enter and leave. */
function hoverLink(root: HTMLElement | null, index: number | null) {
  if (!root) return;
  const links = root.querySelectorAll<HTMLElement>(".nb-item");
  links.forEach((l) => l.dispatchEvent(new PointerEvent("pointerout", { bubbles: true, pointerType: "mouse", relatedTarget: root })));
  if (index !== null) links[index]?.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }));
}

const linkItems = (labels: string[]): NavItem[] => labels.map((l) => ({ label: l, href: `/${l.toLowerCase()}` }));

function Cell({ n, title, text, span = 1, children, foot, onEnter, onLeave }: { n: string; title: string; text: ReactNode; span?: 1 | 2 | 3; children: ReactNode; foot?: ReactNode; onEnter?: () => void; onLeave?: () => void }) {
  return (
    <article className={`cell cell--${span}`} onPointerEnter={onEnter} onPointerLeave={onLeave}>
      {children}
      <div className="cell-copy">
        <div>
          <p className="cell-n">{n}</p>
          <h3>{title}</h3>
          <p className="cell-p">{text}</p>
        </div>
        {foot}
      </div>
    </article>
  );
}

function Seg<T extends string>({ value, options, onChange, label, id }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string; id: string }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.v} type="button" aria-pressed={value === o.v} onClick={() => onChange(o.v)}>
          {value === o.v && <motion.span layoutId={id} className="seg-pill" transition={{ type: "spring", bounce: 0.18, duration: 0.45 }} />}
          <span>{o.l}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- tiles */

function MaterialTile() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [mode, setMode] = useState<"auto" | "paper" | "glass">("auto");
  const [i] = useLoop(2, 2800, inView && mode === "auto");
  const glass = mode === "auto" ? i === 1 : mode === "glass";
  return (
    <Cell
      n="01 · Material"
      span={3}
      title="Paper at the top. Glass once you scroll."
      text="Past 56px the paper dissolves and glass condenses out of it, with one glint across the top. Pin either look with a prop."
      foot={
        <Seg
          id="mat"
          label="Nav material"
          value={mode}
          onChange={setMode}
          options={[
            { v: "auto", l: "Auto" },
            { v: "paper", l: "Paper" },
            { v: "glass", l: "Glass" },
          ]}
        />
      }
    >
      <div ref={ref}>
        <Stage h={330} className="stage--material">
          {(w) => (
            <>
              <div className="mat-page" data-scrolled={glass || undefined} aria-hidden>
                <div className="mat-hero">
                  <i />
                  <i />
                  <span />
                </div>
                <div className="mat-cards">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="mat-band">
                  <i />
                  <i />
                </div>
              </div>
              <Notchbar brand={{ name: "Acme" }} items={linkItems(["Pricing", "Docs", "Blog"])} cta={{ label: "Sign up", href: "/signup" }} state={glass ? "glass" : "paper"} maxWidth={Math.min(w - 120, 760)} />
            </>
          )}
        </Stage>
      </div>
    </Cell>
  );
}

function ButtonTile() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [user, setUser] = useState(false);
  const [i] = useLoop(2, 1900, inView && !user);
  return (
    <Cell n="02 · Button" title="A button with a pulse." text="The dot breathes like a recording light. Hover and an arrow draws in while the label rolls over, letter by letter." onEnter={() => setUser(true)} onLeave={() => setUser(false)}>
      <div ref={ref} className="stage stage--plain" style={{ height: 230 }}>
        <div className="btn-show" data-hover={(!user && i === 1) || undefined}>
          <Cta label="Get started" onClick={() => {}} />
        </div>
        <p className="mini-note mini-note--a" aria-hidden>
          dot breathes
        </p>
        <p className="mini-note mini-note--b" aria-hidden>
          letters roll
        </p>
      </div>
    </Cell>
  );
}

function StrokeTile() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [user, setUser] = useState(false);
  const [i] = useLoop(4, 1100, inView && !user);
  const at = i < 3 ? i : null;
  useEffect(() => {
    if (user) return;
    hoverLink(ref.current, at);
  }, [at, user]);
  return (
    <Cell n="03 · Hover" title="A stroke drawn by hand." text="Four marker strokes take turns under the links, so no two look stamped. Each hover draws its stroke fresh." onEnter={() => setUser(true)} onLeave={() => setUser(false)}>
      <div ref={ref} className="stage-wrap">
        <Stage h={230} scale={1.4} inner={520} focus={262} className="stage--dots">
          {() => <Notchbar brand={{ name: "Acme" }} items={linkItems(["Pricing", "Docs", "Blog"])} state="paper" maxWidth={460} />}
        </Stage>
        <div className="strokes" aria-hidden>
          {STROKES.map((d, k) => (
            <span key={k}>
              <svg viewBox="0 0 80 8" preserveAspectRatio="none">
                <path d={d} fill="none" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
              <small>{k + 1}</small>
            </span>
          ))}
        </div>
      </div>
    </Cell>
  );
}

function NewTile() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [i] = useLoop(1000, 3200, inView);
  return (
    <Cell n="04 · Marks" title="“New”, circled in marker." text={<>Badge any menu row. The ring draws itself and overshoots its start, the way a real pen does.</>}>
      <div ref={ref} className="stage stage--plain" style={{ height: 230 }}>
        <div className="new-show" key={inView ? i : "idle"}>
          <NewMark />
        </div>
        <p className="mini-note mini-note--c" aria-hidden>
          overshoots, like a pen
        </p>
      </div>
    </Cell>
  );
}

const menuItems: NavItem[] = [
  {
    label: "Product",
    width: "21rem",
    panel: () => (
      <>
        <PanelHeader title="Product" />
        <PanelRows
          rows={[
            { href: "/boards", title: "Boards", meta: "Plan" },
            { href: "/docs", title: "Docs", meta: "Write" },
          ]}
        />
      </>
    ),
  },
  {
    label: "Resources",
    width: "28rem",
    panel: () => (
      <PanelGrid
        title="Popular"
        links={[
          { href: "/roadmaps", label: "Roadmaps" },
          { href: "/standups", label: "Standups" },
          { href: "/retros", label: "Retros" },
          { href: "/launches", label: "Launches" },
        ]}
      />
    ),
  },
  { label: "Pricing", href: "/pricing" },
];

function MenusTile() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [user, setUser] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (user || reduced || !inView) return;
    let k = 0;
    const t = setInterval(() => {
      const btns = ref.current?.querySelectorAll<HTMLButtonElement>("button.nb-item");
      if (!btns?.length) return;
      const open = ref.current!.querySelector<HTMLButtonElement>("button.nb-item[aria-expanded='true']");
      if (k % 3 === 2) open?.click();
      else btns[k % 3]?.click();
      k++;
    }, 1700);
    return () => clearInterval(t);
  }, [user, reduced, inView]);
  return (
    <Cell n="05 · Panel" span={2} title="One panel for every menu." text="It resizes between menus and slides its content in from the side you came from. Point at them yourself." onEnter={() => setUser(true)} onLeave={() => setUser(false)}>
      <div ref={ref}>
        <Stage h={330} className="stage--dots">
          {(w) => <Notchbar brand={{ name: "Acme" }} items={menuItems} cta={{ label: "Sign up", href: "/signup" }} state="paper" maxWidth={Math.min(w - 80, 620)} />}
        </Stage>
      </div>
    </Cell>
  );
}

function SquashTile() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [i] = useLoop(2, 2100, inView);
  const [m, setM] = useState({ x: 0, y: 0, w: 0, h: 0 });
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const tick = () => {
      const root = ref.current;
      const tab = root?.querySelector<HTMLElement>(".nb-tab");
      const box = root?.querySelector<HTMLElement>(".stage");
      if (tab && box) {
        const a = tab.getBoundingClientRect(),
          b = box.getBoundingClientRect();
        setM((p) => {
          const n = { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
          return Math.abs(n.w - p.w) < 0.5 && Math.abs(n.h - p.h) < 0.5 && Math.abs(n.x - p.x) < 0.5 ? p : n;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);
  return (
    <Cell n="06 · Squash" title="It squashes as it springs." text="The height dips while the width pulls in, so the tab keeps its volume. Watch the numbers.">
      <div ref={ref} className="stage-wrap">
        <Stage h={330} className="stage--dots">
          {(w) => <Notchbar brand={{ name: "Acme" }} items={linkItems(["Docs"])} cta={{ label: "Join", href: "/join" }} state={i ? "glass" : "paper"} maxWidth={Math.min(w - 130, 300)} />}
        </Stage>
        {m.w > 0 && (
          <div className="dims" aria-hidden>
            <span className="dim-h" style={{ left: m.x, top: m.y + m.h + 26, width: m.w }}>
              <b>{Math.round(m.w)}</b>
            </span>
            <span className="dim-v" style={{ left: m.x + m.w + 26, top: m.y, height: m.h }}>
              <b>{Math.round(m.h)}</b>
            </span>
          </div>
        )}
      </div>
    </Cell>
  );
}

const SWATCHES = [
  { name: "Red", accent: "#e5484d", paper: "#efede8" },
  { name: "Blue", accent: "#2f6bff", paper: "#e9edf6" },
  { name: "Green", accent: "#1f9d55", paper: "#e6eee2" },
  { name: "Orange", accent: "#f76b15", paper: "#f3ebe2" },
  { name: "Ink", accent: "#121214", paper: "#ecebe8" },
];

function ColoursTile() {
  const ref = useRef<HTMLDivElement>(null);
  const [c, setC] = useState(1);
  const sw = SWATCHES[c];
  useEffect(() => {
    hoverLink(ref.current, null);
    const t = setTimeout(() => hoverLink(ref.current, 1), 120);
    return () => clearTimeout(t);
  }, [c]);
  return (
    <Cell
      n="07 · Colour"
      span={2}
      title="Your colour, not ours."
      text="One accent prop tints the hover strokes, the button's dot and every “New”. The paper is a CSS variable."
      foot={
        <div className="swatches" role="group" aria-label="Accent colour">
          {SWATCHES.map((s, k) => (
            <button key={s.name} type="button" aria-label={s.name} aria-pressed={k === c} style={{ "--sw": s.accent } as CSSProperties} onClick={() => setC(k)} />
          ))}
        </div>
      }
    >
      <div ref={ref} style={{ "--tp": sw.paper, "--accent": sw.accent, "--nb-accent": sw.accent } as CSSProperties} className="tint">
        <Stage h={300} className="stage--dots">
          {(w) => (
            <>
              <Notchbar brand={{ name: "Acme" }} items={linkItems(["Pricing", "Docs", "Blog"])} cta={{ label: "Sign up", href: "/signup" }} accent={sw.accent} state="paper" maxWidth={Math.min(w - 80, 600)} />
              <div className="colour-page" aria-hidden>
                <p className="colour-code">
                  <span className="tk-p">{"<"}</span>
                  <span className="tk-t">Notchbar</span> <span className="tk-a">accent</span>
                  <span className="tk-p">=</span>
                  <span className="tk-s">"{sw.accent}"</span>
                  <span className="tk-p">{" />"}</span>
                </p>
                <div className="colour-row">
                  <span className="colour-btn" style={{ background: sw.accent }} />
                  <NewMark key={c} />
                </div>
              </div>
            </>
          )}
        </Stage>
      </div>
    </Cell>
  );
}

function RefractTile() {
  return (
    <Cell n="08 · Refraction" title="Glass that bends the light." text="In Chromium the edge displaces what passes under it, like the rim of a water drop. Other browsers get clean frosted glass.">
      <Stage h={300} scale={1.6} inner={560} focus={140} className="stage--refract">
        {() => (
          <>
            <div className="refract-ground" aria-hidden />
            <Notchbar brand={{ name: "Acme" }} items={[]} cta={{ label: "Join", href: "/join" }} state="glass" maxWidth={420} />
          </>
        )}
      </Stage>
    </Cell>
  );
}

/* ================================================================ code */

type Tok = [string, string];
const KW = /^(import|from|export|const|function|return|type)$/;
function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  const re = /(\/\/[^\n]*)|("[^"\n]*"|'[^'\n]*')|(<\/?)([A-Z][\w.]*)|([A-Za-z_$][\w$]*)(?==)|([A-Za-z_$][\w$]*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m[1]) out.push(["c", m[1]]);
    else if (m[2]) out.push(["s", m[2]]);
    else if (m[3]) {
      out.push(["p", m[3]]);
      out.push(["t", m[4]]);
    } else if (m[5]) out.push(["a", m[5]]);
    else if (m[6]) out.push([KW.test(m[6]) ? "k" : /^[A-Z]/.test(m[6]) ? "t" : "x", m[6]]);
    else if (m[7]) out.push(["w", m[7]]);
    else out.push(["p", m[8]]);
  }
  return out;
}

const FILES = [
  {
    name: "Header.tsx",
    hl: [7, 8, 9, 10, 11, 12],
    code: `import { Notchbar } from "notchbar";
import "notchbar/styles.css";
import { items } from "./items";

export function Header() {
  return (
    <Notchbar
      brand={{ name: "Acme" }}
      items={items}
      cta={{ label: "Sign up", href: "/signup" }}
      accent="#e5484d"
    />
  );
}`,
  },
  {
    name: "items.tsx",
    hl: [6, 7, 8, 9, 10, 11, 12, 13, 14],
    code: `import { PanelRows, NewMark, type NavItem } from "notchbar";

export const items: NavItem[] = [
  {
    label: "Product",
    panel: () => (
      <PanelRows
        rows={[
          { href: "/boards", title: "Boards", meta: "Plan" },
          { href: "/docs", title: "Docs", badge: <NewMark /> },
        ]}
      />
    ),
  },
  { label: "Pricing", href: "/pricing" },
];`,
  },
  {
    name: "Next.js",
    hl: [1, 9],
    code: `"use client";
import Link from "next/link";
import { Notchbar } from "notchbar";
import { items } from "./items";

export function Header() {
  return (
    <Notchbar
      linkComponent={Link}
      brand={{ name: "Acme", href: "/" }}
      items={items}
    />
  );
}`,
  },
];

function CodeWindow() {
  const [f, setF] = useState(0);
  const [copied, setCopied] = useState(false);
  const t = useRef<number | undefined>(undefined);
  const file = FILES[f];
  const lines = file.code.split("\n");
  return (
    <div className="code">
      <div className="code-bar">
        <div className="code-tabs" role="tablist" aria-label="Example files">
          {FILES.map((x, k) => (
            <button key={x.name} type="button" role="tab" aria-selected={k === f} onClick={() => setF(k)}>
              {k === f && <motion.span layoutId="codetab" className="code-tab-pill" transition={{ type: "spring", bounce: 0.15, duration: 0.4 }} />}
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="code-copy"
          data-copied={copied || undefined}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(file.code);
              setCopied(true);
              clearTimeout(t.current);
              t.current = window.setTimeout(() => setCopied(false), 1600);
            } catch {
              /* blocked */
            }
          }}
        >
          <span className="code-copy-l">{copied ? "Copied" : "Copy"}</span>
          <span className="sr" aria-live="polite">
            {copied ? "Code copied" : ""}
          </span>
        </button>
      </div>
      <pre role="tabpanel" aria-label={file.name}>
        <code translate="no">
          {lines.map((ln, k) => (
            <span key={`${f}-${k}`} className="ln" data-hl={file.hl.includes(k + 1) || undefined}>
              <span className="ln-n" aria-hidden>
                {k + 1}
              </span>
              <span className="ln-c">
                {tokenize(ln).map(([c, s], j) => (
                  <span key={j} className={`tk-${c}`}>
                    {s}
                  </span>
                ))}
                {ln === "" ? " " : null}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

const PROPS: [string, string, string, string][] = [
  ["brand", "{ name, href?, mark?, label? }", "required", "Name and logo on the left."],
  ["items", "NavItem[]", "required", "Links, and menus with a panel."],
  ["cta", "{ label, href }", "—", "The button on the right."],
  ["accent", "string", '"#e5484d"', "Marker colour: strokes, the dot, “New” marks."],
  ["state", '"auto" | "paper" | "glass"', '"auto"', "Follow the scroll, or pin one material."],
  ["maxWidth", "number", "1024", "Widest the paper tab gets, in px."],
  ["compactAt", "number", "56", "Scroll distance that turns it to glass."],
  ["expandAt", "number", "24", "Scroll distance under which it stretches back."],
  ["linkComponent", "ElementType", '"a"', "Your router's Link, for Next.js or React Router."],
];

/* ================================================================ page */

const rise = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: (i: number) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { delay: 0.1 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }),
};

/** The live width of the page's own tab, for the dimension line under it. */
function useTabWidth() {
  const [w, setW] = useState(COL);
  useEffect(() => {
    const tab = document.querySelector<HTMLElement>(".site-nav .nb-tab");
    if (!tab) return;
    const ro = new ResizeObserver(() => setW(tab.offsetWidth));
    ro.observe(tab);
    return () => ro.disconnect();
  }, []);
  return w;
}

export function App() {
  const reduced = useReducedMotion();
  const enter = (i: number) => (reduced ? {} : { variants: rise, initial: "hidden", animate: "show", custom: i });
  const tabW = useTabWidth();
  return (
    <div className="page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="site-nav">
        <Notchbar brand={{ name: "notchbar" }} items={items} cta={{ label: "GitHub", href: REPO }} maxWidth={COL} linkComponent={SmartLink} />
      </div>

      <main id="main">
        {/* ---------------------------------------------------------------- hero */}
        <header className="band band--top">
          <div className="col hero">
            <div className="dim-top" aria-hidden>
              <span>{tabW}</span>
            </div>
            <Note className="note--hero" arrow="M50 52C34 48 18 38 12 12M12 12 6 22M12 12l9 7">
              it hangs from
              <br />
              the top edge
            </Note>
            <motion.p className="eyebrow" {...enter(0)}>
              <span className="eyebrow-tag">React component</span>
              <span>v0.2.0</span>
              <NewMark />
            </motion.p>
            <motion.h1 {...enter(1)}>
              The navbar that <Marked n={1} delay={0.9}>hangs</Marked>
              <br className="br-md" /> from the top of your page.
            </motion.h1>
            <motion.p className="hero-sub" {...enter(2)}>
              Paper while you read, liquid glass once you scroll, and one panel that reshapes itself as you move between menus.
            </motion.p>
            <motion.div className="actions" {...enter(3)}>
              <Cta label="Star on GitHub" href={REPO} ext star />
              <CopyInstall />
              <p className="star-note" aria-hidden>
                <span>
                  a star
                  <br />
                  really helps
                </span>
                <svg viewBox="0 0 96 44" width="96" height="44">
                  <path d="M20 3C19 22 36 33 90 34M90 34l-8.5-6.5M90 34l-8.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            </motion.div>
            <motion.p className="byline" {...enter(4)}>
              Designed and built by{" "}
              <SmartLink className="ulink" href={AUTHOR}>
                Dhruv Sharma
              </SmartLink>
            </motion.p>
          </div>
        </header>
        <div className="band">
          <ul className="col specs">
            {[
              ["M3 5.5h10M3 10.5h10", "Paper at rest, glass after 56px of scroll"],
              ["M2.5 4.5h11v7h-11zM6 4.5v7", "One panel morphs between every menu"],
              ["M2 11c2-6 4-6 6 0s4 6 6 0", "Springs with squash, drag and overshoot"],
              ["M5 4 2 8l3 4M11 4l3 4-3 4", "Real links, Escape to close, reduced motion"],
            ].map(([d, t]) => (
              <li key={t}>
                <span className="spec-ico">{icon(d)}</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <Hatch />

        {/* ---------------------------------------------------------------- demo */}
        <section id="demo" aria-labelledby="demo-h">
          <SectionHead
            n="01"
            title={
              <span id="demo-h">
                Same nav, every <Marked n={2}>screen</Marked>.
              </span>
            }
            sub="Two made-up sites wearing it. Both are live: scroll inside, open the menus, tap the burger."
            aside={<p className="hint">Touch either screen to take over</p>}
          />
          <div className="band">
            <div className="col demo">
              <Note className="note--demo" arrow="M8 10C30 8 46 20 50 46M50 46l-8-5M50 46l3-9">
                these are real,
                <br />
                not recordings
              </Note>
              <Devices />
            </div>
          </div>
        </section>

        <Hatch />

        {/* ---------------------------------------------------------------- details */}
        <section id="details" aria-labelledby="details-h">
          <SectionHead
            n="02"
            title={
              <span id="details-h">
                Small <Marked n={3}>details</Marked>, all of them real.
              </span>
            }
            sub="Every tile runs the actual component. Hover any of them to take over."
          />
          <div className="band">
            <div className="col bento">
              <MaterialTile />
              <ButtonTile />
              <StrokeTile />
              <NewTile />
              <MenusTile />
              <SquashTile />
              <ColoursTile />
              <RefractTile />
            </div>
          </div>
        </section>

        <Hatch />

        {/* ---------------------------------------------------------------- install */}
        <section id="install" aria-labelledby="install-h">
          <SectionHead
            n="03"
            title={
              <span id="install-h">
                Three steps to <Marked n={0}>hang</Marked> it.
              </span>
            }
            sub="React 18 and up, with motion for the springs. Works with Next.js and React Router."
          />
          <div className="band">
            <div className="col install-grid">
              <ol className="steps">
                <li>
                  <span className="step-n">1</span>
                  <div>
                    <h3>Install the package</h3>
                    <CopyInstall />
                  </div>
                </li>
                <li>
                  <span className="step-n">2</span>
                  <div>
                    <h3>Import the stylesheet once</h3>
                    <p>
                      <code className="inline">import "notchbar/styles.css"</code>
                    </p>
                  </div>
                </li>
                <li>
                  <span className="step-n">3</span>
                  <div>
                    <h3>Render it at the top</h3>
                    <p>Give it a brand, your items and a button. Menus take any panel you build.</p>
                  </div>
                </li>
              </ol>
              <CodeWindow />
            </div>
          </div>
          <div className="band">
            <div className="col props-wrap">
              <div className="props-head">
                <h3>Props</h3>
                <SmartLink className="ulink" href={`${REPO}#props`}>
                  Full reference in the README
                </SmartLink>
              </div>
              <div className="props" role="table" aria-label="Notchbar props">
                <div className="props-row props-row--h" role="row">
                  <span role="columnheader">Prop</span>
                  <span role="columnheader">Type</span>
                  <span role="columnheader">Default</span>
                  <span role="columnheader">What it does</span>
                </div>
                {PROPS.map(([p, t, d, w]) => (
                  <div key={p} className="props-row" role="row">
                    <code role="cell" className="p-name">
                      {p}
                    </code>
                    <code role="cell" className="p-type">
                      {t}
                    </code>
                    <code role="cell" className="p-def">
                      {d}
                    </code>
                    <span role="cell" className="p-what">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Hatch />

        {/* ---------------------------------------------------------------- close */}
        <section className="band" aria-labelledby="close-h">
          <div className="col close">
            <h2 id="close-h">
              Hang it from your <Marked n={1}>header</Marked>.
            </h2>
            <p>One package, one stylesheet, and your nav has a material.</p>
            <div className="actions">
              <Cta label="Star on GitHub" href={REPO} ext star />
              <CopyInstall />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="band">
          <div className="col foot-grid">
            <div className="foot-brand">
              <p className="foot-logo">
                <Mark />
                notchbar
              </p>
              <p className="foot-line">A React navbar that hangs from the top of your page.</p>
              <p className="foot-by">
                Made by{" "}
                <SmartLink className="ulink" href={AUTHOR}>
                  Dhruv Sharma
                </SmartLink>
                <span className="foot-handle">@dhruxvsharma</span>
              </p>
              <ul className="socials" aria-label="Dhruv Sharma elsewhere">
                {SOCIALS.map(([label, href, d]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="me noopener noreferrer" aria-label={`${label} (opens in a new tab)`} title={label}>
                      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
                        <path d={d} fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <nav className="foot-col" aria-label="On this page">
              <p className="foot-h">On this page</p>
              <a href="#demo">Demo</a>
              <a href="#details">Details</a>
              <a href="#install">Install</a>
            </nav>
            <nav className="foot-col" aria-label="Docs">
              <p className="foot-h">Docs</p>
              <SmartLink href={`${REPO}#readme`}>README</SmartLink>
              <SmartLink href={`${REPO}#props`}>Props</SmartLink>
              <SmartLink href={`${REPO}#theming`}>Theming</SmartLink>
            </nav>
            <nav className="foot-col" aria-label="Elsewhere">
              <p className="foot-h">Elsewhere</p>
              <SmartLink href={REPO}>GitHub</SmartLink>
              <SmartLink href={NPM}>npm</SmartLink>
              <SmartLink href={`${REPO}/issues`}>Report an issue</SmartLink>
            </nav>
          </div>
        </div>
        <div className="band">
          <div className="col foot-bottom">
            <span>© 2026 Dhruv Sharma</span>
            <span>
              <SmartLink className="ulink" href={`${REPO}/blob/main/LICENSE`}>
                MIT License
              </SmartLink>
            </span>
          </div>
        </div>
        <div className="band band--word">
          <div className="col foot-word" aria-hidden>
            <span>notchbar</span>
            <svg viewBox="0 0 80 8" preserveAspectRatio="none">
              <motion.path
                d={STROKES[3]}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="3"
                strokeLinecap="round"
               
                initial={{ pathLength: reduced ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduced ? 0 : 1, ease: [0.55, 0, 0.3, 1], delay: 0.2 }}
              />
            </svg>
          </div>
        </div>
      </footer>
    </div>
  );
}
