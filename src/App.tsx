import { useEffect, useState } from "react";
import Lenis from "lenis";
import Menu from "./components/Menu";
import Hero from "./components/Hero";
import { Areas, History, Process, Services, Why } from "./components/Sections";
import Footer from "./components/Footer";
import { IMG } from "./data";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [started, setStarted] = useState(false);

  /* preloader → reveal */
  useEffect(() => {
    const imgs = [IMG.hero, IMG.logo];
    let done = false;
    const finish = () => { if (!done) { done = true; setLoaded(true); setTimeout(() => setStarted(true), 500); } };
    const min = new Promise((r) => setTimeout(r, 1700));
    const all = Promise.all(imgs.map((s) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = s; })));
    Promise.all([min, all]).then(finish);
    const fail = setTimeout(finish, 5000);
    return () => clearTimeout(fail);
  }, []);

  /* smooth scroll (Delta uses a custom smooth scroller) + parallax + anchors */
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);

    const par = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-par]").forEach((el) => {
        const host = (el.parentElement as HTMLElement) || el;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const f = parseFloat(el.dataset.par || "0");
        const s = parseFloat(el.dataset.scale || "1");
        const off = (r.top + r.height / 2 - vh / 2) * f * -1;
        el.style.transform = `translate3d(0,${off}px,0) scale(${s})`;
      });
    };
    lenis.on("scroll", par);
    window.addEventListener("resize", par);
    par();

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      if (id === "#" ) { e.preventDefault(); return; }
      const t = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (t === null) return;
      e.preventDefault();
      lenis.scrollTo(t as HTMLElement | number, { duration: 1.6 });
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); document.removeEventListener("click", onClick); window.removeEventListener("resize", par); };
  }, []);

  return (
    <>
      <div className={`preloader ${loaded ? "done" : ""}`} aria-hidden={loaded}>
        <img src={IMG.logo} alt="" />
        <div className="pl-line"><i /></div>
      </div>
      <Menu ready={loaded} />
      <Hero started={started} />
      <main>
        <History />
        <Process />
        <Why />
        <Services />
        <Areas />
      </main>
      <Footer />
    </>
  );
}
