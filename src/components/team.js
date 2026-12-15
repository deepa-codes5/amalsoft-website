import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./team.css";

const members = [
  { name: "Mohammed Yousuf", role: "Founder & CEO", image: "/images/founder-thumb.jpg", linkedin: "https://linkedin.com/", x: "https://x.com/" },
  { name: "Abdul Rahman", role: "Project Manager", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop&crop=faces", linkedin: "https://linkedin.com/", x: "https://x.com/" },
  { name: "Sara", role: "UI/UX Designer", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&h=500&fit=crop&crop=faces", linkedin: "https://linkedin.com/", x: "https://x.com/" },
  { name: "Maya", role: "Marketing Head", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=500&fit=crop&crop=faces", linkedin: "https://linkedin.com/", x: "https://x.com/" },
  { name: "David", role: "Full Stack Developer", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop&crop=faces", linkedin: "https://linkedin.com/", x: "https://x.com/" },
];

const AUTOPLAY = false;
const n = members.length;
const SIDE = Math.min(4, Math.floor((n - 1) / 2));
const initials = (s) => s.split(" ").map((w) => w[0]).slice(0, 2).join("");
const EXTS = [".jpg", ".jpeg", ".png", ".webp"];
const pad = (v) => String(v).padStart(2, "0");
const ease = [0.16, 1, 0.3, 1];

function Avatar({ m }) {
  const hasExt = /^https?:/.test(m.image || "") || /\.\w{3,4}$/.test(m.image || "");
  const list = hasExt ? [m.image] : EXTS.map((e) => m.image + e);
  const [i, setI] = useState(0);

  if (!m.image || i >= list.length) return <span>{initials(m.name)}</span>;
  return (
    <img
      src={list[i]}
      alt={m.name}
      draggable="false"
      onError={() => {
        console.warn("[Team] image not found:", list[i]);
        setI(i + 1);
      }}
    />
  );
}

const LinkedIn = () => (
  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.82-1.85 3.75-1.85 4 0 4.74 2.5 4.74 5.75v5.6h-4v-5c0-1.2-.02-2.75-1.8-2.75-1.8 0-2.07 1.3-2.07 2.66v5.09h-4v-11Z" />
  </svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

export default function TeamCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const m = members[active];

  const step = (d) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    if (!AUTOPLAY || paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 4500);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const side = (dir) =>
    Array.from({ length: SIDE }, (_, k) => {
      const d = dir < 0 ? SIDE - k : k + 1;
      const idx = (active + dir * d + n * 10) % n;
      return { d, idx, member: members[idx] };
    });

  const render = ({ d, idx, member }) => (
    <motion.button
      key={member.name}
      layout="position"
      transition={{ type: "spring", stiffness: 220, damping: 28 }}
      className="tc-mini"
      data-d={d}
      aria-label={`Show ${member.name}`}
      onClick={() => setActive(idx)}
    >
      <Avatar m={member} />
    </motion.button>
  );

  return (
    <section
      className="tc-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="tc-orb tc-orb--gold" aria-hidden="true" />
      <div className="tc-orb tc-orb--teal" aria-hidden="true" />
      <div className="tc-grain" aria-hidden="true" />

      <motion.h2
        className="tc-title"
        initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
      >
        Meet Our Leadership Team
      </motion.h2>

      <motion.div
        className="tc-row"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, delay: 0.15, ease }}
      >
        <button className="tc-nav tc-prev" onClick={() => step(-1)} aria-label="Previous member">
          <i /> Prev
        </button>

        <div className="tc-side tc-left">{side(-1).map(render)}</div>

        <div className="tc-center">
          <div className="tc-ring tc-ring1" />
          <div className="tc-ring tc-ring2" />
          <div className="tc-arc" />
          <div className="tc-orbit"><b /></div>

          <AnimatePresence mode="wait">
            <motion.div
              key={"photo" + active}
              className="tc-photo"
              initial={{ opacity: 0, scale: 0.78, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.55, ease }}
            >
              <Avatar m={m} />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={"info" + active}
              className="tc-info"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease }}
            >
              <span className="tc-count">
                {pad(active + 1)} <b>/ {pad(n)}</b>
              </span>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="tc-social">
            <a href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`}>
              <LinkedIn />
            </a>
            <a href={m.x} target="_blank" rel="noreferrer" aria-label={`${m.name} on X`}>
              <XIcon />
            </a>
          </div>
        </div>

        <div className="tc-side tc-right">{side(1).map(render)}</div>

        <button className="tc-nav tc-next" onClick={() => step(1)} aria-label="Next member">
          Next <i />
        </button>
      </motion.div>
    </section>
  );
}
