import { useEffect, useRef, type ReactNode, type CSSProperties } from "react";

export const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M11.2 3.6 10 4.8l4.3 4.3H2.5v1.8h11.8L10 15.2l1.2 1.2 6.3-6.4z" />
  </svg>
);

export function Button({
  href = "#",
  children,
  className = "",
  style,
  mini,
  onClick,
}: {
  href?: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  mini?: boolean;
  onClick?: () => void;
}) {
  return (
    <a href={href} onClick={onClick} className={`btn ${mini ? "mini" : ""} ${className}`} style={style}>
      <span className="bg" />
      <div className="icon-wrapper">
        <span className="icon-container"><Arrow /></span>
        <span className="icon-container ghost"><Arrow /></span>
      </div>
      {!mini && (
        <div className="label-outer">
          <span className="label-wrap t-text-3">{children}</span>
        </div>
      )}
    </a>
  );
}

/** Condensed-caps title with serif accent words (Delta's "font pairing title"). */
export function FontPairingTitle({ lines, size = 2, tag = "h2" }: { lines: ReactNode[]; size?: 1 | 2; tag?: "h1" | "h2" }) {
  const Tag = tag;
  return (
    <div className={`fpt fs-${size} rv-title`}>
      <Tag className="title">
        {lines.map((l, i) => (
          <span key={i} style={{ ["--i" as string]: i }}>
            <span style={{ ["--i" as string]: i }}>{l}</span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

/** Adds `.in` to the element when it scrolls into view. */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

/** Wrapper that reveals its children (including titles) on scroll. */
export function Reveal({ children, className = "", delay = 0, as: As = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "p" | "li" }) {
  const ref = useInView<HTMLDivElement>();
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <As ref={ref as any} className={`rv ${className}`} style={{ ["--d" as string]: `${delay}s` }}>
      {children}
    </As>
  );
}

export function TitleReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useInView<HTMLDivElement>(0.3);
  return <div ref={ref} className={className}>{children}</div>;
}

export function clamp(n: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, n));
}
