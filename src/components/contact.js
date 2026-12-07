import { useEffect, useRef, useState } from "react";
import "./contact.css";

const SOCIALS = [
  { name: "Facebook", short: "f", href: "https://facebook.com/" },
  { name: "Instagram", short: "ig", href: "https://instagram.com/" },
  { name: "LinkedIn", short: "in", href: "https://linkedin.com/" },
];

export default function Footer() {
  const footerRef = useRef(null);
  const blobs = useRef([]);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [showTop, setShowTop] = useState(false);


  useEffect(() => {
    const els = footerRef.current.querySelectorAll(".af-rv, .af-big");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("af-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.2 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);


  useEffect(() => {
    const onScroll = () => {
      const y = footerRef.current.getBoundingClientRect().top;
      blobs.current.forEach((b) => {
        if (b) b.style.transform = `translateY(${y * Number(b.dataset.s) * -4}px)`;
      });
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  const onMove = (e) => {
    const r = footerRef.current.getBoundingClientRect();
    footerRef.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    footerRef.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const subscribe = () => {
    const ok = /^\S+@\S+\.\S+$/.test(email.trim());
    setMsg(ok ? "Thanks! You’re subscribed." : "Enter a valid email address.");
    if (ok) setEmail("");
    // TODO: call your newsletter API here
  };

  return (
    <>
      <footer className="af" ref={footerRef} onMouseMove={onMove}>
        <div className="af-blob af-b1" data-s=".08" ref={(el) => (blobs.current[0] = el)} />
        <div className="af-blob af-b2" data-s="-.06" ref={(el) => (blobs.current[1] = el)} />

        <div className="af-grid">
          <div>
            <h2 className="af-rv">
              Stay Connected <span className="af-wave">👋</span>
            </h2>
            <p className="af-lead af-rv" style={{ "--d": ".1s" }}>
              Join our newsletter for tips, updates, and project highlights—only the good stuff.
            </p>

            <div className="af-mail af-rv" style={{ "--d": ".2s" }}>
              <input
                type="email"
                value={email}
                placeholder="Enter your email"
                aria-label="Email"
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && subscribe()}
              />
              <button onClick={subscribe} aria-label="Subscribe">➤</button>
            </div>
            <div className="af-ok">{msg}</div>

            <div className="af-soc">
              {SOCIALS.map((s, i) => (
                <a
                  key={s.name}
                  className="af-rv"
                  style={{ "--d": `${(i + 1) * 0.1}s` }}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.name}
                  <i>{s.short}</i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="af-col af-rv">
              <h3>Contact Us</h3>
              <a href="tel:+918807902321">+91 88079 02321</a>
              <a href="mailto:info@amalsoft.com">info@amalsoft.com</a>
            </div>
            <div className="af-col af-rv" style={{ "--d": ".15s" }}>
              <h3>Office Address</h3>
              <p>Amal Soft Solutions Private Limited</p>
              <p>
                CIN: U62099TN2026PTC191348
                <br />
                Chandrasekaran Avenue, 1st Main Road, Thoraipakkam, Tamil Nadu 600097
              </p>
            </div>
          </div>
        </div>

        <div className="af-big" aria-hidden="true">
          {"AMAL".split("").map((c, i) => (
            <span key={i} style={{ transitionDelay: `${i * 0.12}s` }}>{c}</span>
          ))}
        </div>
      </footer>

      <button
        className={`af-top ${showTop ? "af-show" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ▲
      </button>
    </>
  );
}
