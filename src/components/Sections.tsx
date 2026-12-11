import { useEffect, useMemo, useRef, useState } from "react";
import { GALLERY, IMG, SERVICES, STEPS, TOWNS, WHY } from "../data";
import { Button, FontPairingTitle, Reveal, TitleReveal, clamp } from "./ui";

/* ------------------------------------------------------------------ */
/* History → "Done Right": big title + circle with scroll-flown photos */
/* ------------------------------------------------------------------ */
const POPS = [
  { img: IMG.kitchen, l: 14, t: 24, w: 150, ar: 4 / 3, tag: "Licensed & Insured" },
  { img: IMG.bathroom, l: 82, t: 16, w: 170, ar: 4 / 3, tag: "Locally Owned & Operated" },
  { img: IMG.deck, l: 5, t: 64, w: 190, ar: 3 / 2, tag: "Outdoor Living Experts" },
  { img: IMG.addition, l: 87, t: 60, w: 200, ar: 3 / 2, tag: "Design-Build Specialists" },
  { img: IMG.outdoor, l: 27, t: 86, w: 130, ar: 3 / 4, tag: "Clear Communication" },
  { img: IMG.basement, l: 70, t: 88, w: 160, ar: 4 / 3, tag: "Quality Craftsmanship" },
];

export function History() {
  const col = useRef<HTMLDivElement>(null);
  const cam = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const pops = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const update = () => {
      const c = col.current, cm = cam.current;
      if (!c || !cm) return;
      const r = c.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - r.top) / (vh * 0.95));
      const e = 1 - Math.pow(1 - p, 3);
      cm.style.setProperty("--p", String(e));
      cm.style.opacity = String(clamp(p * 4));
      if (main.current) main.current.style.transform = `translateZ(${(1 - e) * -500}px) scale(${0.55 + 0.45 * e}) rotateX(${(1 - e) * 14}deg)`;
      const W = cm.clientWidth, H = cm.clientHeight;
      pops.current.forEach((el, i) => {
        if (!el) return;
        const d = POPS[i];
        const dx = (50 - d.l) / 100 * W * (1 - e);
        const dy = (50 - d.t) / 100 * H * (1 - e);
        const sc = 0.3 + 0.7 * e;
        const drift = Math.sin(performance.now() / 1500 + i) * 0; // reserved
        el.style.transform = `translate(-50%,-50%) translate3d(${dx}px,${dy + drift}px,0) scale(${sc})`;
        el.style.opacity = String(clamp((e - 0.05) * 2));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const para = "Whether you're a homeowner planning a remodel or a property owner managing a commercial space, our design-build approach keeps projects organized, on schedule, and free of surprises.";

  return (
    <section className="history" id="about">
      <div className="g-row align-center">
        <div className="g-col title-c" style={{ width: "50%", minWidth: 320 }}>
          <TitleReveal>
            <FontPairingTitle lines={[<>Residential <em>&amp;</em> Commercial</>, "Construction", "Done Right"]} />
          </TitleReveal>
          <Reveal delay={0.1}><Button href="#services">Our Services</Button></Reveal>
          <p className="t-headline-6 description">{para}</p>
        </div>
      </div>
      <div className="photos">
        <div className="g-row align-center">
          <div className="pcol" ref={col}>
            <div className="camera" ref={cam}>
              <svg viewBox="0 0 1236 1040" fill="none">
                <circle cx="618" cy="520" r="519.5" />
                <circle className="ring-draw" cx="618" cy="520" r="519.5" strokeWidth="1.5" transform="rotate(-90 618 520)" />
              </svg>
              <div className="main-photo" ref={main}><img src={IMG.structural} alt="Open-concept home remodel with exposed beams by Iron Bison Construction" /></div>
              {POPS.map((d, i) => (
                <div
                  key={i}
                  className="pop"
                  ref={(el) => { pops.current[i] = el; }}
                  style={{ left: `${d.l}%`, top: `${d.t}%`, width: `max(78px, ${d.w / 14.4}vw)` }}
                >
                  <div className="ph" style={{ aspectRatio: String(d.ar) }}><img src={d.img} alt="" loading="lazy" /></div>
                  <span className="tag t-text-2">{d.tag}</span>
                </div>
              ))}
            </div>
            <div className="desc-c"><p className="t-headline-6">{para}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process: path drawn on scroll with 4 stops                          */
/* ------------------------------------------------------------------ */
const PATH = "M -50 1180 C 400 1180, 500 1254, 875 1254 S 1150 717, 1411 717 S 1700 1075, 1972 1075 S 2250 678, 2523 678 S 3100 420, 3450 380";
const NODES = [
  { x: 875, y: 1254 },
  { x: 1411, y: 717 },
  { x: 1972, y: 1075 },
  { x: 2523, y: 678 },
];

export function Process() {
  const box = useRef<HTMLDivElement>(null);
  const live = useRef<SVGPathElement>(null);
  const bean = useRef<HTMLSpanElement>(null);
  const bg = useRef<HTMLImageElement>(null);
  const sec = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const meta = useRef<{ total: number; at: number[] }>({ total: 1, at: [] });

  useEffect(() => {
    const path = live.current!;
    const total = path.getTotalLength();
    const at = NODES.map((n) => {
      let best = 0, bd = Infinity;
      for (let i = 0; i <= 800; i++) {
        const pt = path.getPointAtLength((i / 800) * total);
        const d = (pt.x - n.x) ** 2 + (pt.y - n.y) ** 2;
        if (d < bd) { bd = d; best = i / 800; }
      }
      return best;
    });
    meta.current = { total, at };
    path.style.strokeDasharray = `${total}`;

    const update = () => {
      const b = box.current;
      if (!b) return;
      const r = b.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.1));
      const pt = clamp(p / 0.95);
      path.style.strokeDashoffset = String(total * (1 - pt));
      const pos = path.getPointAtLength(total * pt);
      if (bean.current) {
        bean.current.style.left = `${(pos.x / 3400) * 100}%`;
        bean.current.style.top = `${(pos.y / 1280) * 100}%`;
        bean.current.style.opacity = pt > 0.001 && pt < 0.999 ? "1" : "0";
      }
      setOn(at.filter((a) => pt >= a - 0.005).length);
      if (bg.current && sec.current) {
        const s = sec.current.getBoundingClientRect();
        const prog = clamp((vh - s.top) / (vh + s.height));
        bg.current.style.transform = `translate3d(0,${(prog - 0.5) * -80}px,0) scale(1.15)`;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return (
    <section className="process" id="process" ref={sec}>
      <div className="bgc"><img ref={bg} src={IMG.basement} alt="" /></div>
      <div className="g-row align-center">
        <div className="g-col title-c" style={{ width: "50%", minWidth: 320 }}>
          <TitleReveal><FontPairingTitle lines={[<><em>Our</em> Process</>]} /></TitleReveal>
        </div>
      </div>
      <div className="center-c" ref={box}>
        <div className="inner" style={{ position: "absolute", inset: 0 }}>
          <svg className="wave" viewBox="0 0 3400 1280" preserveAspectRatio="none" aria-hidden="true">
            <path className="base" d={PATH} />
            <path className="live" ref={live} d={PATH} />
          </svg>
          <span className="bean" ref={bean} style={{ opacity: 0 }} />
          {NODES.map((n, i) => (
            <div key={i}>
              <span className={`node ${on > i ? "on" : ""}`} style={{ left: `${(n.x / 3400) * 100}%`, top: `${(n.y / 1280) * 100}%` }}><i /></span>
              <div className={`lbl ${on > i ? "on" : ""}`} style={{ left: `${(n.x / 3400) * 100}%`, top: `${(n.y / 1280) * 100}%` }}>
                <span className="step t-text-4">Step {i + 1}</span>
                <h3 className="t-text-1">{STEPS[i].t}</h3>
                <p>{STEPS[i].d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="g-row align-center">
        <div className="desc-c">
          <Reveal><p className="t-headline-6">A clear, proven design-build approach from first call to final walkthrough</p></Reveal>
          <Reveal delay={0.1}><Button href="#contact">Start Your Project</Button></Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* "DDD" marquee section → Why Iron Bison                               */
/* ------------------------------------------------------------------ */
function Track({ imgs }: { imgs: string[] }) {
  return (
    <div className="track">
      {[...imgs, ...imgs].map((s, i) => (
        <div className="ic" key={i}><img src={s} alt="" loading="lazy" draggable={false} /></div>
      ))}
    </div>
  );
}

export function Why() {
  const up = GALLERY;
  const down = useMemo(() => [...GALLERY].reverse().map((_, i, a) => a[(i + 3) % a.length]), []);
  return (
    <section className="why" id="why">
      <div className="imgs up"><Track imgs={up} /></div>
      <div className="title-c">
        <TitleReveal><FontPairingTitle lines={[<>Why <em>homeowners</em></>, "choose Iron Bison"]} /></TitleReveal>
        <Reveal delay={0.1}>
          <p className="t-headline-6 description">Thoughtfully designed remodeling and outdoor living—built with clear planning, expert craftsmanship, and a streamlined design-build process.</p>
        </Reveal>
        <Reveal delay={0.2}><Button href="#contact">Start a Conversation</Button></Reveal>
      </div>
      <Reveal className="feats-wrap" >
        <div className="feats" style={{ margin: "0 auto 36px" }}>
          {WHY.map((w) => (
            <div key={w.t}>
              <h4 className="t-text-1">{w.t}</h4>
              <p>{w.d}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <div className="imgs down"><Track imgs={down} /></div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services (coffee-culture)                                           */
/* ------------------------------------------------------------------ */
export function Services() {
  return (
    <section className="services paper" id="services">
      <div className="wrap">
        <div className="info">
          <TitleReveal>
            <Reveal><h2 className="t-title-2 info-title">Our Services</h2></Reveal>
          </TitleReveal>
          <Reveal delay={0.05}><p className="t-headline-6 sub">Design-Build Remodeling &amp; Outdoor Living in South Denver</p></Reveal>
          <Reveal delay={0.1}>
            <p className="body">Our design-build approach keeps planning, design, and construction under one coordinated team. Instead of managing architects, designers, and contractors separately, homeowners work with a single point of contact from concept through construction.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="body">This streamlined process improves communication, reduces delays, and helps keep projects aligned with both the design vision and the project budget.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="ideal t-text-2">Ideal for homeowners <strong>planning full remodels, home additions, or outdoor living projects</strong> that require thoughtful planning and coordination.</p>
          </Reveal>
        </div>
        <div className="links">
          {SERVICES.map((s, i) => (
            <Reveal className="lw" key={s.name}>
              <div className="lt">
                <span className="num t-text-4">0{i + 1}</span>
                <h3 className="t-title-4">{s.name}</h3>
                <Button href="#contact">Explore</Button>
              </div>
              <div className="li">
                <div className="img"><img data-par="0.05" data-scale="1.18" src={s.img} alt={s.name} loading="lazy" /></div>
                <p className="t-text-3">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Service areas (rotating rings, like Delta's quiz)                   */
/* ------------------------------------------------------------------ */
export function Areas() {
  const sec = useRef<HTMLElement>(null);
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const s = sec.current;
      if (!s) return;
      const r = s.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp(-r.top / Math.max(1, r.height - vh), -0.2, 1.2);
      const pr = clamp((vh - r.top) / (r.height + vh), 0, 1);
      const a = (clamp(pr) * 120 - 20) * 1;
      if (outer.current) outer.current.style.transform = `rotate(${a}deg)`;
      if (inner.current) inner.current.style.transform = `rotate(${-a * 1.1}deg)`;
      void p;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const ring = (off: number) =>
    Array.from({ length: 18 }, (_, i) => (
      <div className="blend" key={i} style={{ ["--deg" as string]: `${i * 20}deg` }}>
        <div className="card">
          <img src={GALLERY[(i + off) % GALLERY.length]} alt="" loading="lazy" />
          <span>{TOWNS[(i + off) % TOWNS.length]}</span>
        </div>
      </div>
    ));

  return (
    <section className="areas paper" id="areas" ref={sec}>
      <div className="pin">
        <div className="ring outer" ref={outer}>{ring(0)}</div>
        <div className="ring inner" ref={inner}>{ring(3)}</div>
        <div className="content">
          <Reveal><h2 className="t-text-4">Service Areas</h2></Reveal>
          <Reveal delay={0.05}><h3>South Denver Metro</h3></Reveal>
          <Reveal delay={0.1}>
            <p className="t-headline-6">Iron Bison Construction serves homeowners across the South Denver Metro, including Centennial, Greenwood Village, Cherry Hills Village, Lone Tree, Highlands Ranch, Littleton, and surrounding communities.</p>
          </Reveal>
          <Reveal delay={0.15}><p className="t-text-3" style={{ opacity: 0.8 }}>We focus on projects in established neighborhoods where quality planning, craftsmanship, and professional project management matter.</p></Reveal>
          <Reveal delay={0.2}><Button href="#contact">Start Your Project</Button></Reveal>
        </div>
      </div>
    </section>
  );
}
