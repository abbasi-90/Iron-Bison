import { useEffect, useState } from "react";
import { CONTACT, IMG, SERVICES } from "../data";

const SHAPE =
  "M525.591 24C515.809 41.2666 510.797 53.761 504.926 70H23C10.2975 70 0 59.7025 0 47C0 34.2975 10.2975 24 23 24H525.591ZM1093 24C1105.7 24 1116 34.2975 1116 47C1116 59.7025 1105.7 70 1093 70H609.3C602.996 53.061 597.183 39.7513 588.31 24H1093Z";

const Chevron = () => (
  <svg className="chev" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 12.2 3.6 6.6 2.5 7.7l7.5 7.7 7.5-7.6-1.1-1.1z" />
  </svg>
);

export default function Menu({ ready }: { ready: boolean }) {
  const [introDone, setIntroDone] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setIntroDone(true), 2600);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".menu-container")) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const go = () => { setOpen(false); setMobile(false); };

  return (
    <div className={`menu ${ready ? "ready" : ""} ${introDone ? "intro-done" : ""}`}>
      <div className="menu-container" onMouseLeave={() => setOpen(false)}>
        <div className="menu-main">
          <svg className="menu-shape" viewBox="0 0 1116 94" preserveAspectRatio="none" aria-hidden="true">
            <path d={SHAPE} />
          </svg>
          <div className="menu-intro t-headline-2">
            <span className="cb"><p>Iron Bison</p></span>
            <span className="cb"><p><em>Construction</em></p></span>
          </div>
          <a className="menu-home" href="#top" aria-label="Iron Bison Construction – home" />
          <img className="menu-logo" src={IMG.logo} alt="Iron Bison Construction" />
          <div className="menu-items">
            <ul>
              <li>
                <button className={`lnk t-text-4 ${open ? "open" : ""}`} onClick={(e) => { e.stopPropagation(); setOpen(!open); }} onMouseEnter={() => setOpen(true)}>
                  <span>Services</span><Chevron />
                </button>
              </li>
              <li><a className="lnk t-text-4" href="#process"><span>Process</span></a></li>
              <li><a className="lnk t-text-4" href="#why"><span>Why Iron Bison</span></a></li>
            </ul>
            <ul>
              <li><a className="lnk t-text-4" href="#areas"><span>Service Areas</span></a></li>
              <li><a className="lnk t-text-4" href="#contact"><span>Contact</span></a></li>
              <li><a className="lnk t-text-4" href={`tel:${CONTACT.phone}`}><span>{CONTACT.phone}</span></a></li>
            </ul>
          </div>
          <div className={`menu-sub ${open ? "active" : ""}`}>
            <div className="top-row">
              {SERVICES.slice(0, 6).map((s) => (
                <a key={s.name} href="#services" className="tile t-text-2" onClick={go}>
                  <img src={s.img} alt="" loading="lazy" />
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
            <div className="bottom-row t-text-4m">
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <span>Licensed &amp; Insured · South Denver Metro</span>
              <a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
            </div>
          </div>
        </div>
      </div>

      {/* mobile */}
      <div className="m-bar">
        <a href="#top"><img src={IMG.logo} alt="Iron Bison Construction" /></a>
        <button className={`burger ${mobile ? "open" : ""}`} onClick={() => setMobile(!mobile)} aria-label="Menu"><i /></button>
      </div>
      <div className={`m-panel ${mobile ? "open" : ""}`}>
        <nav className="t-title-4">
          <a className="big" href="#services" onClick={go}>Services</a>
          <a className="big" href="#process" onClick={go}>Process</a>
          <a className="big" href="#why" onClick={go}>Why Iron Bison</a>
          <a className="big" href="#areas" onClick={go}>Service Areas</a>
          <a className="big" href="#contact" onClick={go}>Contact</a>
        </nav>
        <div className="t-text-2" style={{ color: "var(--color-creme-400)" }}>
          <p>{CONTACT.email}</p>
          <p>{CONTACT.phone}</p>
        </div>
      </div>
    </div>
  );
}
