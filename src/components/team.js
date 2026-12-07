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

function Avatar({ m }) {
  const hasExt = /^https?:/.test(m.image || "") || /\.\w{3,4}$/.test(m.image || "");
  const list = hasExt ? [m.image] : EXTS.map((e) => m.image + e);
  const [i, setI] = useState(0);

  if (!m.image || i >= list.length) return <span>{initials(m.name)}</span>;
  return (
    <img
      src={list[i]}
      alt=""
      draggable="false"
      onError={() => {
        console.warn("[Team] image not found:", list[i]);
        setI(i + 1);
      }}
    />
  );
}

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
      const d = dir < 0 ? SIDE - k : k + 1; // distance from centre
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
      <motion.h2
        className="tc-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Meet Our Leadership Team
      </motion.h2>

      <div className="tc-row">
        <button className="tc-nav tc-prev" onClick={() => step(-1)}>
          Prev <i />
        </button>

        <div className="tc-side tc-left">{side(-1).map(render)}</div>

       
        <div className="tc-center">
          <div className="tc-ring tc-ring1" />
          <div className="tc-ring tc-ring2" />
          <div className="tc-arc" />
          <div className="tc-orbit"><b /></div>

          <AnimatePresence mode="wait">
            <motion.div
              key={"info" + active}
              className="tc-info"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={"photo" + active}
              className="tc-photo"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <Avatar m={m} />
            </motion.div>
          </AnimatePresence>

          <div className="tc-social">
            <a href={m.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            <a href={m.x} target="_blank" rel="noreferrer" aria-label="X">𝕏</a>
          </div>
        </div>

        <div className="tc-side tc-right">{side(1).map(render)}</div>

        <button className="tc-nav tc-next" onClick={() => step(1)}>
          <i /> Next
        </button>
      </div>
    </section>
  );
}
