
import { useEffect, useRef, useState } from "react";
import "./toprated.css";
import { HERO_IMG, LOGO_IMG } from "./heroAssets";


const AVATAR_IMGS = [
  "/images/avatar-1.jpg",
  "/images/avatar-2.jpg",
  "/images/avatar-3.jpg",
  "/images/avatar-4.jpg",
  "/images/avatar-5.jpg"
];

const PROFILES = [
  { bg: "#dbe6ff", skin: "#8d5a3b", hair: "#1b1209", shirt: "#1f4fff", style: "afro" },
  { bg: "#ffe9b3", skin: "#f1c9a5", hair: "#3b2416", shirt: "#0a1a3f", style: "long" },
  { bg: "#d6f5e6", skin: "#c68a5e", hair: "#0d0d0d", shirt: "#ffc83d", style: "short" },
  { bg: "#ffd9e0", skin: "#e8b48f", hair: "#7a3e1d", shirt: "#1233b8", style: "bun" },
  { bg: "#e4dcff", skin: "#5e3a26", hair: "#0d0d0d", shirt: "#ffffff", style: "short" }
];

const CLIENTS = [
  { name: "ramify", cls: "c-ramify" },
  { name: "Chargemap", cls: "c-chargemap" },
  { name: "Teampact", sub: "Ventures", cls: "c-teampact" },
  { name: "galway", cls: "c-galway" },
  { name: "greenly", cls: "c-greenly" }
];

const ICON_LANE = [
  "pen", "quote", "cube", "union",
  "pen", "quote", "cube", "union"
];

function Photo({ src, className, children }) {
  const [failed, setFailed] = useState(false);

  if (failed) return children;

  return (
    <img
      src={src}
      alt=""
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function PersonSvg({ className }) {
  return (
    <svg
      viewBox="0 0 400 480"
      className={className}
      role="img"
      aria-label="Smiling professional"
    >
      <path d="M30 480C30 385 115 338 200 338s170 47 170 142z" fill="#0a1a3f" />
      <path d="M160 338l40 70 40-70z" fill="#f4f6ff" />
      <rect x="172" y="285" width="56" height="62" rx="24" fill="#6f432a" />
      <ellipse cx="200" cy="210" rx="82" ry="98" fill="#8d5a3b" />

      <g fill="#1b1209">
        <circle cx="130" cy="140" r="34" />
        <circle cx="165" cy="108" r="38" />
        <circle cx="210" cy="98" r="40" />
        <circle cx="252" cy="115" r="36" />
        <circle cx="278" cy="152" r="30" />
        <circle cx="118" cy="178" r="22" />
      </g>

      <g fill="none" stroke="#2a2a2a" strokeWidth="5">
        <circle cx="162" cy="205" r="27" />
        <circle cx="238" cy="205" r="27" />
        <path d="M189 203h22" />
      </g>

      <g fill="#1b1209">
        <circle cx="162" cy="205" r="6" />
        <circle cx="238" cy="205" r="6" />
      </g>

      <path
        d="M150 258q50 48 100 0z"
        fill="#fff"
        stroke="#3a2012"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      <path
        d="M170 240q30 10 60 0"
        fill="none"
        stroke="#1b1209"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Logo() {
  return (
    <a href="#top" className="as-brand" aria-label="Amal Soft Solutions">
      <Photo src={LOGO_IMG} className="as-logo-img">
        <svg viewBox="0 0 48 48" className="as-logo-mark" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#ffc83d" />
          <path
            d="M9 36 L21 10 L33 36"
            fill="none"
            stroke="#0a1a3f"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 27h13"
            stroke="#0a1a3f"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M40 16c-3-4-9-3-9 1 0 5 9 4 9 9 0 4-7 5-10 1"
            fill="none"
            stroke="#1f4fff"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </Photo>
    </a>
  );
}

const ICONS = {
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),

  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </>
  ),

  facebook: (
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  )
};

function SocialIcon({ name, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={name}
      className="as-social__link"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONS[name]}
      </svg>
    </a>
  );
}

function LaneIcon({ kind }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 3,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  if (kind === "pen") {
    return (
      <svg viewBox="0 0 64 64" className="as-lane-icon" aria-hidden="true" {...common}>
        <path d="M32 10 L50 44 H14 Z" />
        <path d="M32 22v14" />
        <circle cx="32" cy="38" r="3" />
        <rect x="22" y="48" width="20" height="8" rx="2" />
        <circle cx="32" cy="8" r="3" />
        <circle cx="8" cy="46" r="3" />
        <circle cx="56" cy="46" r="3" />
      </svg>
    );
  }

  if (kind === "quote") {
    return (
      <svg viewBox="0 0 64 64" className="as-lane-icon" aria-hidden="true" fill="currentColor">
        <path d="M10 38c0-12 6-20 16-24l2 5c-6 3-8 7-8 11h8v18H10zM36 38c0-12 6-20 16-24l2 5c-6 3-8 7-8 11h8v18H36z" />
      </svg>
    );
  }

  if (kind === "cube") {
    return (
      <svg viewBox="0 0 64 64" className="as-lane-icon" aria-hidden="true" {...common}>
        <path d="M32 18l14 8v16l-14 8-14-8V26z" />
        <path d="M18 26l14 8 14-8M32 34v16" />
        <path d="M6 18V6h12M58 18V6H46M6 46v12h12M58 46v12H46" />
      </svg>
    );
  }

  return (
    <span className="as-lane-word">
      <b>UNION</b>
      <small>Let’s Ride Into Your Future Together</small>
    </span>
  );
}

function Hero({ className }) {
  return (
    <Photo src={HERO_IMG} className={className}>
      <PersonSvg className={className} />
    </Photo>
  );
}

function AvatarSvg({ p }) {
  const hair = {
    afro: (
      <g fill={p.hair}>
        <circle cx="12" cy="13" r="6" />
        <circle cx="20" cy="9" r="7" />
        <circle cx="28" cy="13" r="6" />
      </g>
    ),

    long: (
      <g fill={p.hair}>
        <path d="M10 38V16a10 10 0 0 1 20 0v22h-5V19H15v19z" />
      </g>
    ),

    short: (
      <g fill={p.hair}>
        <path d="M12 17a8 8 0 0 1 16 0c-4-3-12-3-16 0z" />
      </g>
    ),

    bun: (
      <g fill={p.hair}>
        <circle cx="20" cy="6" r="4.5" />
        <path d="M12 17a8 8 0 0 1 16 0c-4-3-12-3-16 0z" />
      </g>
    )
  }[p.style];

  return (
    <svg viewBox="0 0 40 40" className="as-av">
      <rect width="40" height="40" fill={p.bg} />
      <path d="M5 40c2-9 8-12 15-12s13 3 15 12z" fill={p.shirt} />
      <rect x="17" y="21" width="6" height="8" rx="3" fill={p.skin} />
      <ellipse cx="20" cy="17" rx="7" ry="8" fill={p.skin} />
      {hair}
      <circle cx="17.3" cy="17" r=".9" fill="#1b1209" />
      <circle cx="22.7" cy="17" r=".9" fill="#1b1209" />
      <path
        d="M17 21c1.8 1.6 4.2 1.6 6 0"
        fill="none"
        stroke="#3a2012"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* COUNTER ANIMATION */

function useCountUp(target, duration = 2200) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    let animationFrame;
    let started = false;

    const startCounting = () => {
      if (started) return;

      started = true;
      const startTime = performance.now();

      const animate = (currentTime) => {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const eased = 1 - Math.pow(1 - progress, 3);

        setValue(Math.floor(target * eased));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setValue(target);
        }
      };

      animationFrame = requestAnimationFrame(animate);
    };

    const checkScroll = () => {
      if (!ref.current || started) return;

      const position = ref.current.getBoundingClientRect();

      if (position.top < window.innerHeight * 0.85) {
        startCounting();
        window.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      }
    };

    window.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);

    checkScroll();

    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, [target, duration]);

  return [ref, value];
}

/* MAIN COMPONENT */

function TopRated() {
  const [numRef, projects] = useCountUp(32);

  return (
    <div className="as-page" id="top">

      <aside className="as-sidetab">
        <span className="as-dot" />
        <span className="as-sidetab__text">
          Available For New Projects
        </span>
      </aside>

      {/* HERO SECTION */}

      <section className="as-hero">

        <header className="as-topbar">
          <Logo />

          <p className="as-tagline">
            “IGNITE YOUR EXPERIENCE”
          </p>

          <a href="#contact" className="as-btn as-btn--dark">
            <span className="as-btn__icon">⋯›</span>
            CONTACT US
          </a>
        </header>

        <div className="as-hero__grid">

          <div className="as-content">

            <div className="as-badge">
              Top Rated Tech Partner
            </div>

            <h1 className="as-title">
              Scale Your Business <br />
              with Amal Soft
            </h1>

            <p className="as-lead">
              We deliver IT staffing, mobile and web development, UI/UX design, digital
              marketing, and eCommerce solutions tailored to your business goals.
            </p>

            <div className="as-cta-row">

              <a href="#contact" className="as-btn as-btn--blue">
                <span className="as-btn__icon">⋯›</span>
                GET STARTED
              </a>

              <div className="as-loved">
                <span>LOVED BY FOUNDERS WORLDWIDE</span>

                <div className="as-avatars">
                  {AVATAR_IMGS.map((src, i) => (
                    <Photo
                      key={src}
                      src={src}
                      className="as-av"
                    >
                      <AvatarSvg p={PROFILES[i]} />
                    </Photo>
                  ))}

                  <button className="as-plus" aria-label="More clients">
                    +
                  </button>
                </div>
              </div>

            </div>

            <p className="as-motto">
              © We Build Brands, Websites And Digital{" "}
              <span className="as-muted">
                Experience With Intention, Clarity
              </span>{" "}
              And Care
            </p>

            <footer id="contact" className="as-contact">
              <a href="#contact">Contact Us</a>

              <nav className="as-social">
                <SocialIcon name="linkedin" href="https://linkedin.com" />
                <SocialIcon name="instagram" href="https://instagram.com" />
                <SocialIcon name="facebook" href="https://facebook.com" />
              </nav>
            </footer>

          </div>

          {/* HERO IMAGE ONLY */}

          <div className="as-visual">

            <div className="as-panel">
              <Hero className="as-hero-img" />
            </div>

            <span className="as-chip as-chip--a">
              UI/UX Design
            </span>

            <span className="as-chip as-chip--b">
              Web &amp; Mobile
            </span>

            <span className="as-chip as-chip--c">
              eCommerce
            </span>

          </div>

        </div>
      </section>

      {/* SEPARATE PROJECT COUNTER SECTION */}

      <section className="as-projects-section">

        <div className="as-projects-inner">

          <div className="as-projects-heading">

            <span className="as-projects-label">
              OUR ACHIEVEMENTS
            </span>

            <h2>
              Turning Ideas Into
              <span> Successful Projects.</span>
            </h2>

            <p>
              We help businesses grow with innovative technology,
              creative thinking and reliable digital solutions.
            </p>

          </div>

          <div
            className="as-stat as-stat--standalone"
            ref={numRef}
          >

            <span className="as-status">
              <i className="as-pill" />
              COMPLETED PROJECTS
            </span>

            <strong className="as-stat__num">
              {projects}<em>+</em>
            </strong>

            <p>
              Projects Delivered Across The Globe
            </p>

          </div>

        </div>
      </section>

      {/* CLIENT MARQUEE */}

      <section className="as-marquee" aria-label="Our clients">

        <div className="as-lane as-lane--icons">
          <div className="as-lane__track as-lane__track--left">
            {[...ICON_LANE, ...ICON_LANE].map((k, i) => (
              <LaneIcon key={i} kind={k} />
            ))}
          </div>
        </div>

        <span className="as-split" aria-hidden="true" />

        <div className="as-lane as-lane--clients">
          <div className="as-lane__track as-lane__track--right">
            {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((c, i) => (
              <span key={i} className={`as-client ${c.cls}`}>
                {c.name}
                {c.sub && <small>{c.sub}</small>}
              </span>
            ))}
          </div>
        </div>

      </section>

      <section className="as-navy" />

    </div>
  );
}

export default TopRated;
