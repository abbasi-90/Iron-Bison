import { useCallback, useEffect, useRef, useState } from "react";
import { SERVICES, SLIDES } from "../data";
import { Arrow, Button } from "./ui";

const DUR = 6000;

function Carousel() {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const state = useRef({ x: 0, drag: false, startX: 0, startOff: 0, moved: 0, hover: false });

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      const s = state.current;
      const el = inner.current;
      if (el) {
        const half = el.scrollWidth / 2;
        if (!s.drag) s.x -= (s.hover ? 0.012 : 0.045) * dt;
        if (half > 0) {
          s.x = ((s.x % half) - half) % half;
        }
        el.style.transform = `translate3d(${s.x}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const down = (e: React.PointerEvent) => {
    const s = state.current;
    s.drag = true; s.startX = e.clientX; s.startOff = s.x; s.moved = 0;
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.drag) return;
    s.moved = Math.abs(e.clientX - s.startX);
    s.x = s.startOff + (e.clientX - s.startX);
  };
  const up = () => { state.current.drag = false; };

  const list = [...SERVICES, { name: "Commercial TI", img: SERVICES[0].img, c: "#2c2a26", c2: "#d8c294", desc: "" }];
  const items = [...list, ...list];

  return (
    <div
      ref={wrap}
      className="carousel"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerLeave={() => { up(); state.current.hover = false; }}
      onPointerEnter={() => (state.current.hover = true)}
      onClickCapture={(e) => { if (state.current.moved > 6) e.preventDefault(); }}
    >
      <div className="inner" ref={inner}>
        {[0, 1].map((k) => (
          <ul className="list" key={k} aria-hidden={k === 1}>
            {items.slice(k * list.length, (k + 1) * list.length).map((s, i) => (
              <li key={i} className="pcard" style={{ ["--c" as string]: s.c, ["--c2" as string]: s.c2 }}>
                <a href="#services" draggable={false}>
                  <div className="ic"><img src={s.img} alt={s.name} draggable={false} /></div>
                  <div className="tt">
                    <h2 className="t-display-6">{s.name}</h2>
                    <span className="pill"><Arrow /></span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Hero({ started }: { started: boolean }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([]);
  const [key, setKey] = useState(0);
  const next = useCallback(() => {
    setActive((a) => { setSeen((s) => (a === SLIDES.length - 1 ? [] : [...s, a])); return (a + 1) % SLIDES.length; });
    setKey((k) => k + 1);
  }, []);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!started) return;
    timer.current = window.setTimeout(next, DUR);
    return () => clearTimeout(timer.current);
  }, [active, started, next, key]);

  const pick = (i: number) => {
    setSeen(SLIDES.map((_, n) => n).filter((n) => n < i));
    setActive(i);
    setKey((k) => k + 1);
  };

  return (
    <header className="hero" id="top">
      <div className="atf">
        <div className="bgc">
          {SLIDES.map((s, i) => (
            <div key={i} className={`bgi ${started && i === active ? "active" : ""} ${!started && i === 0 ? "active" : ""}`}>
              <img src={s.img} alt="" />
            </div>
          ))}
        </div>
        <div className="content">
          <div className="top">
            <div className="titles">
              {SLIDES.map((s, i) => {
                const Tag = i === 0 ? "h1" : "h2";
                const on = started && i === active;
                return (
                  <div key={i} className={`it ${on ? "active" : ""}`}>
                    <Tag className="t-title-1">
                      {s.title.split("\n").map((l, n) => (
                        <span key={n} style={{ transitionDelay: on ? `${0.25 + n * 0.1}s` : "0s" }}>{l}</span>
                      ))}
                    </Tag>
                    <Button href={s.href}>{s.label}</Button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bottom">
            <div className="thumbs">
              <div className="list">
                {SLIDES.map((s, i) => (
                  <button
                    key={i}
                    className={`item ${started && i === active ? "is-active" : ""} ${seen.includes(i) ? "seen" : ""}`}
                    style={{ ["--dur" as string]: `${DUR}ms` }}
                    onClick={() => pick(i)}
                  >
                    <span className="pc"><i key={`${i}-${key}-${active === i}`} /></span>
                    <div className="mc"><img src={s.img} alt="" /></div>
                    <div className="tc">
                      <p className="t-text-4m">0{i + 1}</p>
                      <p className="t-text-4m">{s.thumb}</p>
                    </div>
                  </button>
                ))}
              </div>
              <span className="remain" />
            </div>
          </div>
        </div>
      </div>
      <Carousel />
    </header>
  );
}
