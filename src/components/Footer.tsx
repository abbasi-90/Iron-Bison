import { CONTACT, IMG } from "../data";
import { Button, FontPairingTitle, Reveal, TitleReveal } from "./ui";

export default function Footer() {
  return (
    <footer id="contact">
      <section className="cta">
        <div className="bgc"><img data-par="-0.12" data-scale="1" src={IMG.deck} alt="" /></div>
        <div className="cc">
          <Reveal><span className="up t-text-4">Contact</span></Reveal>
          <TitleReveal>
            <FontPairingTitle size={1} lines={["Start your", <>project <em>conversation</em></>]} />
          </TitleReveal>
          <Reveal delay={0.1}><p className="sub t-headline-6">No pressure. No obligation. Just a conversation.</p></Reveal>
          <Reveal delay={0.2}><Button href={`mailto:${CONTACT.email}`}>Schedule your free consultation today</Button></Reveal>
        </div>
      </section>
      <div className="foot">
        <div className="inner">
          <span className="glass" />
          <div className="top">
            <div className="brand">
              <img src={IMG.logo} alt="Iron Bison Construction" />
              <div>
                <p className="t-headline-2">Iron Bison<br />Construction</p>
                <p className="t-text-3" style={{ marginTop: 10, color: "var(--color-creme-400)" }}>Professional systems. Clear communication. No surprises.</p>
              </div>
            </div>
            <div>
              <h5 className="t-text-4">Explore</h5>
              <ul className="t-text-2">
                <li><a href="#services">Services</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#why">Why Iron Bison</a></li>
                <li><a href="#areas">Service Areas</a></li>
              </ul>
            </div>
            <div>
              <h5 className="t-text-4">Services</h5>
              <ul className="t-text-2">
                <li><a href="#services">Kitchen &amp; Bath</a></li>
                <li><a href="#services">Basements &amp; Additions</a></li>
                <li><a href="#services">Decks &amp; Patios</a></li>
                <li><a href="#services">Commercial TI</a></li>
              </ul>
            </div>
            <div>
              <h5 className="t-text-4">Contact</h5>
              <ul className="t-text-2">
                <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
                <li><a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a></li>
                <li style={{ color: "var(--color-creme-400)" }}>{CONTACT.region}</li>
              </ul>
              <div style={{ marginTop: 18, "--button-color": "var(--color-brown-500)", "--button-bg": "var(--color-creme-100)", "--button-accent": "var(--color-gold)" } as React.CSSProperties}>
                <Button href={`tel:${CONTACT.phone}`}>Call us</Button>
              </div>
            </div>
          </div>
          <div className="big" aria-hidden="true">Iron Bison</div>
          <div className="bottom t-text-4m">
            <span>© 2026 Iron Bison Construction. All rights reserved.</span>
            <span>Licensed &amp; Insured · Locally Owned &amp; Operated</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
