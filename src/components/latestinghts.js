import { useMemo, useState } from "react";
import "./latestinghts.css";

const articles = [
  {
    id: 1, category: "Artificial Intelligence", date: "Dec 04, 2026", time: "6 min read",
    title: "How Artificial Intelligence Is Transforming Modern Businesses",
    description: "How AI-powered solutions help businesses automate workflows, improve customer experiences and make smarter decisions.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000",
  },
  {
    id: 2, category: "Web Development", date: "Nov 28, 2026", time: "5 min read",
    title: "Building Powerful Web Applications With Modern Technologies",
    description: "Modern frameworks and scalable architecture for fast, responsive web apps.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400",
  },
  {
    id: 3, category: "Mobile Applications", date: "Nov 21, 2026", time: "7 min read",
    title: "The Future of Mobile App Development",
    description: "The latest mobile approaches for better digital experiences.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
  },
  {
    id: 4, category: "Digital Transformation", date: "Nov 15, 2026", time: "4 min read",
    title: "Why Digital Transformation Matters for Growing Businesses",
    description: "Technology that streamlines operations and creates new growth.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
  },
  {
    id: 5, category: "Cyber Security", date: "Nov 08, 2026", time: "6 min read",
    title: "Essential Cybersecurity Practices Every Business Needs",
    description: "Practical strategies to protect business data and infrastructure.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400",
  },
  {
    id: 6, category: "Cloud Computing", date: "Oct 30, 2026", time: "5 min read",
    title: "How Cloud Technology Helps Businesses Scale Faster",
    description: "Cloud platforms for flexibility, performance and growth.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400",
  },
];

const categories = ["All", ...new Set(articles.map((a) => a.category))];

function Img({ a, className }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`li-fb ${className || ""}`}>{a.category[0]}</div>
  ) : (
    <img className={className} src={a.image} alt={a.title} loading="lazy" onError={() => setFailed(true)} />
  );
}

export default function LatestInsights() {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (cat === "All" || a.category === cat) &&
        (!q || `${a.title} ${a.description} ${a.category}`.toLowerCase().includes(q))
    );
  }, [cat, search]);

  const [first, ...rest] = list;

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
    
  };

  return (
    <main className="li">
      <div className="li-glow" />

      <header className="li-head">
        <div>
          <span className="li-tag">Insights</span>
          <h1>Latest <span>Insights</span></h1>
        </div>
        <label className="li-search">
          <span aria-hidden="true">⌕</span>
          <input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
      </header>

      <nav className="li-cats" aria-label="Categories">
        {categories.map((c) => (
          <button key={c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>
        ))}
      </nav>

      {first ? (
        <div className="li-layout" key={cat + search}>
          {/* Featured */}
          <a className="li-feat" href={`/insights/${first.id}`}>
            <Img a={first} />
            <div className="li-feat-body">
              <span className="li-pill">{first.category}</span>
              <h2>{first.title}</h2>
              <p>{first.description}</p>
              <div className="li-feat-foot">
                <span>{first.date} · {first.time}</span>
                <b>Read <em>→</em></b>
              </div>
            </div>
          </a>

         
          <div className="li-list">
            {rest.map((a, i) => (
              <a className="li-row" key={a.id} href={`/insights/${a.id}`} style={{ "--i": i }}>
                <span className="li-num">{String(i + 2).padStart(2, "0")}</span>
                <div className="li-rthumb"><Img a={a} /></div>
                <div className="li-rtext">
                  <small>{a.category}</small>
                  <h3>{a.title}</h3>
                  <span>{a.date} · {a.time}</span>
                </div>
                <em className="li-arrow">↗</em>
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div className="li-empty">No articles found. Try another search or category.</div>
      )}

      <section className="li-band">
        <p>
          <strong>Ideas worth reading, delivered to you.</strong>
          <a href="/contact">Have a project? Get in touch →</a>
        </p>
        <form onSubmit={subscribe}>
          <div className="li-field">
            <input type="email" required placeholder={done ? "Thank you, you're subscribed" : "Your email address"} value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit">Subscribe</button>
          </div>
        </form>
      </section>
    </main>
  );
}
