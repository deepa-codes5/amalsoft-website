
import { useEffect, useRef, useState } from "react";
import "./toprated.css";
import { HERO_IMG, LOGO_IMG } from "./heroAssets";

const CLIENTS = [
  { name: "ramify", cls: "c-ramify" },
  { name: "Chargemap", cls: "c-chargemap" },
  { name: "Teampact", sub: "Ventures", cls: "c-teampact" },
  { name: "galway", cls: "c-galway" },
  { name: "greenly", cls: "c-greenly" }
];

const PROJECTS = [
  { number: "01", name: "Digital Experience", type: "UI / UX DESIGN", theme: "preview-one" },
  { number: "02", name: "Business Platform", type: "WEB DEVELOPMENT", theme: "preview-two" },
  { number: "03", name: "Creative Commerce", type: "ECOMMERCE", theme: "preview-three" },
  { number: "04", name: "Brand Identity", type: "BRANDING", theme: "preview-four" },
  { number: "05", name: "Mobile Innovation", type: "MOBILE APP", theme: "preview-five" }
];

function Logo() {
  return (
    <a href="#top" className="as-brand" aria-label="Amal Soft Solutions">
      <img src={LOGO_IMG} alt="Amal Soft Solutions" />
    </a>
  );
}

function ProjectCard({ project, className = "" }) {
  return (
    <article className={`as-orbit-card ${project.theme} ${className}`}>
      <div className="as-card-browser">
        <span />
        <span />
        <span />
        <small>{project.name.toLowerCase().replaceAll(" ", "")}.com</small>
      </div>

      <div className="as-card-art">
        <div className="as-art-top">
          <i />
          <i />
          <i />
        </div>
        <div className="as-art-heading" />
        <div className="as-art-line" />
        <div className="as-art-line short" />
        <div className="as-art-shape">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="as-card-caption">
        <span>{project.number} / 05</span>
        <strong>{project.type}</strong>
      </div>
    </article>
  );
}

function HeroPortrait() {
  return (
    <div className="as-portrait-wrap">
      <div className="as-portrait-glow" />
      <div className="as-portrait">
        <img src={HERO_IMG} alt="Amal Soft creative professional" />
      </div>
      <div className="as-portrait-caption">
        <span>AMAL SOFT SOLUTIONS</span>
        <i />
        <span>CREATIVE TECHNOLOGY</span>
      </div>
    </div>
  );
}

function useCountUp(target, duration = 2200) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame;
    let started = false;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;

      const start = performance.now();

      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setValue(Math.floor(target * eased));

        if (progress < 1) {
          frame = requestAnimationFrame(animate);
        } else {
          setValue(target);
        }
      };

      frame = requestAnimationFrame(animate);
      observer.disconnect();
    }, { threshold: 0.25 });

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return [ref, value];
}

function TopRated() {
  const [numRef, projects] = useCountUp(32);

  return (
    <main className="as-page" id="top">

      {/* HERO */}

      <section className="as-hero">

        <header className="as-topbar">
          <Logo />

          <div className="as-topbar-center">
            <span className="as-live-dot" />
            AVAILABLE FOR NEW PROJECTS
          </div>

          <a href="#contact" className="as-contact-btn">
            CONTACT US <span>↗</span>
          </a>
        </header>

        <div className="as-hero-stage">

          <div className="as-stage-label as-stage-label-left">
            <span>INDEPENDENT DIGITAL STUDIO</span>
            <strong>DESIGNING WHAT'S NEXT.</strong>
          </div>

          <div className="as-orbit">
            <div className="as-orbit-track">
              {PROJECTS.map((project, index) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  className={`as-orbit-position-${index + 1}`}
                />
              ))}
            </div>
          </div>

          <HeroPortrait />

          <div className="as-stage-label as-stage-label-right">
            <span>OUR CREATIVE APPROACH</span>
            <strong>Ideas become experiences.</strong>
            <p>
              We combine creativity, technology and strategy
              to build meaningful digital experiences.
            </p>
          </div>

          <div className="as-scroll-indicator">
            <span>SCROLL TO EXPLORE</span>
            <i />
          </div>

        </div>

        <div className="as-hero-bottom">

          <div className="as-hero-copy">
            <span className="as-eyebrow">
              <i /> TOP RATED TECH PARTNER
            </span>

            <h1>
              Scale Your Business
              <br />
              <em>with Amal Soft.</em>
            </h1>

            <p>
              We deliver IT staffing, mobile and web development,
              UI/UX design, digital marketing, and eCommerce
              solutions tailored to your business goals.
            </p>

            <div className="as-bottom-actions">
              <a href="#contact" className="as-primary-btn">
                GET STARTED <span>↗</span>
              </a>

              <span className="as-trust-label">
                LOVED BY FOUNDERS WORLDWIDE
              </span>
            </div>
          </div>

          <div className="as-hero-signature">
            <span>OUR PHILOSOPHY</span>
            <p>
              “We build brands, websites and digital
              experiences with intention, clarity and care.”
            </p>
            <strong>Amal Soft</strong>
          </div>

        </div>

      </section>

      {/* ACHIEVEMENTS */}

      <section className="as-achievements">

        <div className="as-achievement-heading">
          <span className="as-section-label">OUR ACHIEVEMENTS</span>
          <h2>
            Turning Ideas Into
            <br />
            <em>Successful Projects.</em>
          </h2>
          <p>
            We help businesses grow with innovative technology,
            creative thinking and reliable digital solutions.
          </p>
        </div>

        <div className="as-arch-area">

          <div className="as-arch-glow" />

          <div className="as-arch">
            <div className="as-arch-inner">
              <span>AMAL SOFT SOLUTIONS</span>
              <strong ref={numRef}>{projects}<em>+</em></strong>
              <p>PROJECTS DELIVERED</p>
              <div className="as-arch-line" />
              <small>CREATING DIGITAL IMPACT</small>
            </div>
          </div>

          <div className="as-achievement-side as-achievement-left">
            <span>01 / EXPERIENCE</span>
            <strong>Creative Thinking</strong>
            <p>Ideas shaped into meaningful experiences.</p>
          </div>

          <div className="as-achievement-side as-achievement-right">
            <span>02 / TECHNOLOGY</span>
            <strong>Smart Solutions</strong>
            <p>Technology built around business goals.</p>
          </div>

        </div>

        <div className="as-stat-row">

          <div className="as-stat-item">
            <strong>32<em>+</em></strong>
            <span>PROJECTS DELIVERED</span>
          </div>

          <div className="as-stat-item">
            <strong>50<em>+</em></strong>
            <span>HAPPY CLIENTS</span>
          </div>

          <div className="as-stat-item">
            <strong>30<em>%</em></strong>
            <span>BUSINESS GROWTH</span>
          </div>

          <div className="as-stat-item">
            <strong>4.8<em>★</em></strong>
            <span>CLIENT RATING</span>
          </div>

        </div>

      </section>

      {/* CLIENTS */}

      <section className="as-clients-section">

        <div className="as-clients-heading">
          <span className="as-section-label">TRUSTED PARTNERS</span>
          <h2>Built on collaboration.</h2>
        </div>

        <div className="as-marquee">
          <div className="as-marquee-track">
            {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, index) => (
              <div className={`as-client ${client.cls}`} key={index}>
                {client.name}
                {client.sub && <small>{client.sub}</small>}
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* CONTACT */}

      <footer className="as-footer" id="contact">
        <div>
          <span className="as-section-label">LET'S CREATE SOMETHING GREAT</span>
          <h2>Have a project in mind?</h2>
        </div>

        <a href="mailto:hello@amalsoftsolutions.com" className="as-footer-btn">
          LET'S TALK <span>↗</span>
        </a>

        <div className="as-footer-bottom">

          <p>© Amal Soft Solutions. All rights reserved.</p>

          <nav>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          </nav>
        </div>
      </footer>

    </main>
  );
}

export default TopRated;
