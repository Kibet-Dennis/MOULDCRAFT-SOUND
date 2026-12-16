"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  AudioLines,
  Camera,
  Menu,
  MessageCircle,
  X,
  Zap
} from "lucide-react";
import { useEffect, useState } from "react";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { AudioService } from "@/features/services/audio-service";
import { ElectricalService } from "@/features/services/electrical-service";
import type { MediaItem, ServiceKey } from "@/features/services/types";
import { VisualService } from "@/features/services/visual-service";

const reasons = [
  ["Technical expertise", "Skilled professionals who understand the system, the space and the stakes."],
  ["Reliable by design", "Quality equipment and careful planning, with dependable delivery from start to finish."],
  ["Creative thinking", "Practical, imaginative solutions shaped around your audience and your vision."],
  ["Support that stays", "Clear communication and hands-on technical support at every stage of your project."]
];

const servicePanelStorageKey = "mouldcraft.active-service";

function isServiceKey(value: string | null): value is ServiceKey {
  return value === "audio" || value === "visual" || value === "electrical";
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<ServiceKey>("audio");
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  useEffect(() => {
    const hashPanels: Record<string, ServiceKey> = {
      "#portfolio": "audio",
      "#visual-production": "visual",
      "#electrical-solutions": "electrical"
    };
    const syncActivePanel = () => {
      const panel = hashPanels[window.location.hash];
      if (panel) {
        window.sessionStorage.setItem(servicePanelStorageKey, panel);
        setActivePanel(panel);
        return;
      }

      const savedPanel = window.sessionStorage.getItem(servicePanelStorageKey);
      if (isServiceKey(savedPanel)) setActivePanel(savedPanel);
    };

    syncActivePanel();
    window.addEventListener("hashchange", syncActivePanel);
    return () => window.removeEventListener("hashchange", syncActivePanel);
  }, []);

  const showService = (panel: ServiceKey) => {
    setActivePanel(panel);
    window.sessionStorage.setItem(servicePanelStorageKey, panel);
    window.history.replaceState(null, "", `#${panel === "audio" ? "portfolio" : panel === "visual" ? "visual-production" : "electrical-solutions"}`);
    requestAnimationFrame(() => {
      document.getElementById("service-details")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <a className="brand" href="#top" aria-label="Mouldcraft Sound home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="brand-name">MOULDCRAFT <b>SOUND</b></span>
        </a>
        <button
          className="menu-toggle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`primary-nav ${menuOpen ? "is-open" : ""}`} id="primary-nav" aria-label="Main navigation">
          <a href="#top" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#service-details" onClick={closeMenu}>Portfolio</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Request a quote <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-image" role="img" aria-label="Live concert stage illuminated by blue lights" />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <p className="eyebrow"><span className="status-dot" /> Technical production · Nairobi, Kenya</p>
            <Reveal>
              <h1 id="hero-title">Engineering Sound.<br /><span>Connecting Experiences.</span></h1>
              <p className="hero-intro">MOULDCRAFT SOUND delivers the technical precision behind unforgettable moments.</p>
              <p className="hero-services">Professional Audio <i /> Visual Production <i /> Electrical Solutions</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#services">Explore our services <ArrowUpRight size={15} /></a>
                <a className="button button-quiet" href="#contact">Request a quote <ArrowUpRight size={15} /></a>
              </div>
              <div className="hero-meta"><span>NAIROBI, KENYA</span><span>EVENTS · CHURCHES · CONFERENCES · CORPORATE</span></div>
            </Reveal>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={14} /> Scroll to explore</a>
          <div className="hero-index" aria-hidden="true">01 <span>/</span> 04</div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-width intro-grid">
            <Reveal className="section-kicker"><span>01 / WHO WE ARE</span><span className="kicker-line" /></Reveal>
            <Reveal className="intro-copy">
              <h2>Precision in every signal.<br /><span>Excellence in every detail.</span></h2>
              <p className="lead">We are a technical solutions company bringing sound, visuals and power together to make every production work beautifully.</p>
              <p>From a carefully tuned church installation to a complex live event, Mouldcraft Sound pairs experienced technical personnel with dependable equipment and thoughtful engineering. We plan every detail, deliver with care and stay on hand to make sure it all comes together.</p>
              <a className="text-link" href="#contact">Let’s build something remarkable <ArrowUpRight size={15} /></a>
            </Reveal>
            <Reveal className="intro-stat"><strong>01<span>—</span>∞</strong><span>One trusted team.<br />Every technical detail.</span></Reveal>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="page-width">
            <Reveal className="section-heading">
              <div><p className="eyebrow">02 / WHAT WE DO</p><h2>Technology that brings<br /><span>people together.</span></h2></div>
              <p>Integrated technical solutions, engineered for the room, the moment and the people in it.</p>
            </Reveal>
            <div className="service-grid">
              <Reveal className="service-card">
                <div className="service-top"><span>01</span><AudioLines className="service-symbol" size={23} /></div>
                <h3>Professional<br />Audio</h3>
                <p>Clear, powerful, beautifully balanced sound—designed around your space and audience.</p>
                <ul>{["Professional PA systems", "Live sound reinforcement & mixing", "Microphone systems", "Church sound installations", "Conference and event audio", "System design & configuration"].map((item) => <li key={item}>{item}</li>)}</ul>
                <button className={`button button-primary audio-work-button ${activePanel === "audio" ? "is-active" : ""} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light`} type="button" aria-controls="portfolio" aria-expanded={activePanel === "audio"} onClick={() => showService("audio")}>View Audio Production Work <ArrowUpRight size={15} /></button>
                <a className="card-link" href="#contact">Discuss your audio needs <ArrowUpRight size={15} /></a>
              </Reveal>
              <Reveal className="service-card service-featured" delay={0.08}>
                <div className="service-top"><span>02</span><Camera className="service-symbol" size={23} /></div>
                <h3>Visual<br />Production</h3>
                <p>Bring your message to life with confident, seamless visual storytelling.</p>
                <ul>{["LED screens and video walls", "Live & multi-camera production", "Video switching", "Projectors and display systems", "Livestreaming solutions", "Event visual management"].map((item) => <li key={item}>{item}</li>)}</ul>
                <button className={`button button-primary service-work-button ${activePanel === "visual" ? "is-active" : ""} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light`} type="button" aria-controls="visual-production" aria-expanded={activePanel === "visual"} onClick={() => showService("visual")}>View Visual Production Work <ArrowUpRight size={15} /></button>
                <a className="card-link" href="#contact">Plan your production <ArrowUpRight size={15} /></a>
              </Reveal>
              <Reveal className="service-card" delay={0.16}>
                <div className="service-top"><span>03</span><Zap className="service-symbol" size={23} /></div>
                <h3>Electrical<br />Solutions</h3>
                <p>Safe, reliable infrastructure that keeps every system running as it should.</p>
                <ul>{["Electrical installations", "Power distribution", "Event power solutions", "Technical infrastructure", "Electrical maintenance", "Power management & integration"].map((item) => <li key={item}>{item}</li>)}</ul>
                <button className={`button button-primary service-work-button ${activePanel === "electrical" ? "is-active" : ""} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light`} type="button" aria-controls="electrical-solutions" aria-expanded={activePanel === "electrical"} onClick={() => showService("electrical")}>View Electrical Solutions <ArrowUpRight size={15} /></button>
                <a className="card-link" href="#contact">Power your next project <ArrowUpRight size={15} /></a>
              </Reveal>
            </div>
          </div>
        </section>

        <div id="service-details" className="service-detail-anchor" />
        <AnimatePresence mode="wait" initial={false}>
          {activePanel === "audio" && <AudioService key="audio" onSelect={setSelectedMedia} />}
          {activePanel === "visual" && <VisualService key="visual" onSelect={setSelectedMedia} />}
          {activePanel === "electrical" && <ElectricalService key="electrical" />}
        </AnimatePresence>

        <section className="reasons-section section-pad">
          <div className="page-width reasons-layout">
            <Reveal className="reasons-heading">
              <p className="eyebrow">06 / THE MOULDCRAFT DIFFERENCE</p>
              <h2>Technical confidence.<br /><span>Human connection.</span></h2>
              <p>We believe great production is more than equipment. It’s preparation, partnership and people who care about getting it right.</p>
              <a className="text-link" href="#contact">Meet your technical team <ArrowUpRight size={15} /></a>
            </Reveal>
            <div className="reason-list">{reasons.map(([title, description], index) => <Reveal className="reason" key={title} delay={index * 0.04}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={15} /></Reveal>)}</div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-width contact-layout">
            <Reveal className="contact-copy">
              <p className="eyebrow"><span className="status-dot" /> LET’S MAKE IT HAPPEN</p>
              <h2>Your next event<br />deserves <span>to be heard.</span></h2>
              <p>Tell us what you’re planning. We’ll help you work out the technical details.</p>
              <div className="contact-details">
                <div><span>LOCATION</span><b>Nairobi, Kenya</b></div>
                <div><span>WHATSAPP</span><a href="https://wa.me/254796595826" target="_blank" rel="noreferrer"><b>+254 796 595 826</b></a></div>
                <div><span>TELEPHONE</span><a href="tel:+254796595826"><b>0796 595 826</b></a></div>
                <div><span>EMAIL</span><a href="mailto:mouldingsenterprise@gmail.com"><b>mouldingsenterprise@gmail.com</b></a></div>
              </div>
              <a className="button button-whatsapp" href="https://wa.me/254796595826?text=Hello%20Mouldcraft%20Sound%2C%20I%27d%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noreferrer"><MessageCircle size={16} /> Enquire on WhatsApp <ArrowUpRight size={15} /></a>
            </Reveal>
            <Reveal className="contact-form-wrap"><QuoteForm /></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="Mouldcraft Sound home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><span className="brand-name">MOULDCRAFT <b>SOUND</b></span></a>
            <p>Engineering Sound.<br />Connecting Experiences.</p>
            <small>Professional Audio <i /> Visual Production <i /> Electrical Solutions</small>
          </div>
          <div className="footer-nav"><span>EXPLORE</span><a href="#about">About us</a><a href="#services">Services</a><a href="#service-details">Selected work</a><a href="#contact">Contact</a></div>
          <div className="footer-location"><span>FIND US</span><p>Nairobi, Kenya<br /><span>Serving Kenya and beyond.</span></p><a href="#contact">Start a conversation <b>↗</b></a></div>
        </div>
        <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Mouldcraft Sound. All rights reserved.</span><span>Built for better experiences.</span></div>
      </footer>

      <AnimatePresence>
        {selectedMedia && (
          <motion.div className="media-backdrop" role="presentation" onClick={() => setSelectedMedia(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="media-dialog" role="dialog" aria-modal="true" aria-label={selectedMedia.title} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") setSelectedMedia(null); }} tabIndex={-1} initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 12 }}>
              <button type="button" className="lightbox-close" onClick={() => setSelectedMedia(null)} aria-label="Close media viewer"><X size={21} /></button>
              {selectedMedia.video ? <video src={selectedMedia.src} controls autoPlay playsInline /> : <img src={selectedMedia.src} alt={selectedMedia.description} />}
              <p>{selectedMedia.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
