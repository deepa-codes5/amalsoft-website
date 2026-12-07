import { useEffect, useRef, useState } from "react";
import "./test.css";

const reviews = [
  {
    name: "Deepa Sharma",
    role: "Founder, Retail Brand",
    rating: "5.0",
    quote: "Amazing work! Our online store feels smooth to use, and the support team is always quick to help.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=450&fit=crop&crop=faces",
  },
  {
    name: "Rahul Reddy",
    role: "Product Manager",
    rating: "5.0",
    quote: "The team delivered exactly what we needed. Their design quality and strategic approach exceeded our expectations.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=450&fit=crop&crop=faces",
  },
  {
    name: "Priya Menon",
    role: "Creative Director",
    rating: "5.0",
    quote: "Creative ideas, strong communication and excellent execution. We couldn't be happier with the results.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=450&fit=crop&crop=faces",
  },
];

const n = reviews.length;
const AUTOPLAY = true;
const initials = (s) => s.split(" ").map((w) => w[0]).slice(0, 2).join("");

function Photo({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="fb-photo">
      {failed ? (
        <div className="fb-fallback">{initials(item.name)}</div>
      ) : (
        <img src={item.image} alt={item.name} loading="lazy" onError={() => setFailed(true)} />
      )}
      <span className="fb-score">★ {item.rating}</span>
    </div>
  );
}

function Card({ item, idx, order, featured, onSelect }) {
  return (
    <article
      className={`fb-card ${featured ? "fb-featured" : ""}`}
      style={{ "--i": order }}
      onClick={featured ? undefined : () => onSelect(idx)}
      onKeyDown={(e) => !featured && e.key === "Enter" && onSelect(idx)}
      tabIndex={featured ? -1 : 0}
      role={featured ? undefined : "button"}
      aria-label={featured ? undefined : `Show review by ${item.name}`}
    >
      <Photo item={item} />
      <div className="fb-body">
        <span className="fb-stars" aria-label="5 out of 5 stars">★★★★★</span>
        <p className="fb-quote">{item.quote}</p>
        <div className="fb-user">
          <h3>{item.name}</h3>
          <p>{item.role}</p>
        </div>
      </div>
    </article>
  );
}

export default function Feedback() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);

  const idx = (o) => (active + o + n * 3) % n;
  const go = (d) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!AUTOPLAY || paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      ref={ref}
      className={`fb ${seen ? "fb-seen" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="fb-glow fb-g1" />
      <div className="fb-glow fb-g2" />

      <header className="fb-head">
        <span className="fb-tag">Client Testimonials</span>
        <h2>Customer <span>Feedback</span></h2>
        <p>Real stories from the people we work with.</p>
      </header>

      <div className="fb-stage" key={active}>
        {[-1, 0, 1].map((o, k) => {
          const i = idx(o);
          return (
            <Card key={reviews[i].name} item={reviews[i]} idx={i} order={k} featured={o === 0} onSelect={setActive} />
          );
        })}
      </div>

      <div className="fb-controls">
        <button onClick={() => go(-1)} aria-label="Previous review">←</button>
        <div className="fb-dots">
          {reviews.map((r, i) => (
            <button key={r.name} className={active === i ? "on" : ""} onClick={() => setActive(i)} aria-label={`Show review ${i + 1}`} />
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next review">→</button>
      </div>

      <div className="fb-cta">
        <div>
          <h3>Join our growing list of happy clients</h3>
          <p>Let’s build something great together.</p>
        </div>
        <a href="#contact">Start a Project <span>→</span></a>
      </div>
    </section>
  );
}
