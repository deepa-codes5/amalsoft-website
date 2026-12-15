import { useEffect, useMemo, useRef, useState } from "react";
import "./latestinghts.css";

const articles = [
  {
    id: 1,
    category: "Artificial Intelligence",
    date: "Dec 04, 2026",
    time: "6 min read",
    title: "How Artificial Intelligence Is Transforming Modern Businesses",
    description:
      "AI-powered solutions help businesses automate workflows, enhance customer experiences and improve strategic decision-making.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200",
    link: "#",
  },
  {
    id: 2,
    category: "Web Development",
    date: "Nov 28, 2026",
    time: "5 min read",
    title: "Building Powerful Web Applications",
    description:
      "Scalable technologies for modern and responsive web experiences.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200",
    link: "#",
  },
  {
    id: 3,
    category: "Mobile Applications",
    date: "Nov 21, 2026",
    time: "7 min read",
    title: "The Future Of Mobile Development",
    description:
      "Creating high-performance mobile experiences for tomorrow.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200",
    link: "#",
  },
  {
    id: 4,
    category: "Digital Transformation",
    date: "Nov 15, 2026",
    time: "4 min read",
    title: "Digital Transformation For Growth",
    description:
      "Technology-driven business innovation strategies.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
    link: "#",
  },
  {
    id: 5,
    category: "Cyber Security",
    date: "Nov 08, 2026",
    time: "6 min read",
    title: "Essential Cybersecurity Practices",
    description:
      "Protecting modern businesses from evolving threats.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200",
    link: "#",
  },
  {
    id: 6,
    category: "Cloud Computing",
    date: "Oct 30, 2026",
    time: "5 min read",
    title: "How Cloud Technology Builds Scalability",
    description:
      "Leverage cloud infrastructure for flexibility and growth.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200",
    link: "#",
  },
  {
    id: 7,
    category: "Artificial Intelligence",
    date: "Oct 20, 2026",
    time: "5 min read",
    title: "AI Trends Every Business Should Watch",
    description:
      "Emerging AI innovations changing industries worldwide.",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200",
    link: "#",
  },
  {
    id: 8,
    category: "Design",
    date: "Oct 15, 2026",
    time: "4 min read",
    title: "Modern UI/UX Design Principles",
    description:
      "Creating engaging digital experiences through design.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200",
    link: "#",
  },
];

const categories = ["All", ...new Set(articles.map((a) => a.category))];

const Arrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, className = "" }) {
  const [ref, visible] = useInView();

  return (
    <div
      ref={ref}
      className={`rv ${visible ? "in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function SmoothImg({
  src,
  alt,
  eager = false,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      className={`sm-img ${
        loaded ? "is-loaded" : ""
      }`}
      onLoad={() => setLoaded(true)}
    />
  );
}

function Card({ article }) {
  const [ref, visible] = useInView();

  return (
    <a
      href={article.link}
      ref={ref}
      className={`card ${
        visible ? "in" : ""
      }`}
    >
      <div className="card-img">
        <SmoothImg
          src={article.image}
          alt={article.title}
        />

        <div className="card-overlay">
          {article.category}
        </div>
      </div>

      <div className="card-body">
        <h4>{article.title}</h4>

        <p>{article.description}</p>

        <div className="card-foot">
          <span>{article.date}</span>

          <b>
            Read More
            <Arrow />
          </b>
        </div>
      </div>
    </a>
  );
}

export default function LatestInsights() {
  const [active, setActive] =
    useState("All");

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [email, setEmail] =
    useState("");

  const [status, setStatus] =
    useState("idle");

  const listRef = useRef(null);

  const filtered = useMemo(() => {
    const keyword =
      search.toLowerCase();

    return articles.filter(
      (article) =>
        (active === "All" ||
          article.category === active) &&
        (
          article.title +
          article.description +
          article.category
        )
          .toLowerCase()
          .includes(keyword)
    );
  }, [active, search]);

  const [featured, ...others] =
    filtered;

  const perPage = 6;

  const totalPages = Math.ceil(
    others.length / perPage
  );

  const displayedArticles =
    others.slice(
      (page - 1) * perPage,
      page * perPage
    );

  const subscribe = (e) => {
    e.preventDefault();

    setStatus("loading");

    setTimeout(() => {
      setStatus("done");
      setEmail("");
    }, 1000);
  };

  return (
    <section className="ins">
      <div className="wrap">

        <Reveal>
          <header className="head">

            <div className="head-text">

              <span className="badge">
                Latest Insights
              </span>

              <h2>
                Insights &
                <span>
                  {" "}
                  Innovation
                </span>
              </h2>

              <p>
                Explore cutting-edge
                technologies, AI-driven
                solutions, digital
                transformation and
                future-focused business
                strategies.
              </p>

            </div>

            <div className="stats">

              <div>
                <h3>50+</h3>
                <p>Articles</p>
              </div>

              <div>
                <h3>12K+</h3>
                <p>Readers</p>
              </div>

              <div>
                <h3>15+</h3>
                <p>Topics</p>
              </div>

            </div>

          </header>
        </Reveal>

        <Reveal>
          <div className="filters">

            <div className="chips">

              {categories.map((cat) => (
                <button
                  key={cat}
                  className={
                    active === cat
                      ? "chip on"
                      : "chip"
                  }
                  onClick={() => {
                    setActive(cat);
                    setPage(1);
                  }}
                >
                  {cat}
                </button>
              ))}

            </div>

            <div className="search">
              <input
                type="text"
                placeholder="Search insights..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />
            </div>

          </div>
        </Reveal>

        <div
          className="list"
          ref={listRef}
        >

          {featured && (

            <Reveal>
              <a
                href={featured.link}
                className="feat"
              >

                <div className="feat-img">

                  <SmoothImg
                    src={
                      featured.image
                    }
                    alt={
                      featured.title
                    }
                    eager
                  />

                  <span className="feat-tag">
                    Featured Story
                  </span>

                </div>

                <div className="feat-body">

                  <span className="pill">
                    {
                      featured.category
                    }
                  </span>

                  <h3>
                    {featured.title}
                  </h3>

                  <p>
                    {
                      featured.description
                    }
                  </p>

                  <div className="feat-foot">

                    <span className="meta">
                      {
                        featured.date
                      }
                      {" • "}
                      {
                        featured.time
                      }
                    </span>

                    <span className="cta">
                      Read Article
                      <Arrow />
                    </span>

                  </div>

                </div>

              </a>
            </Reveal>

          )}

          <div className="grid">

            {displayedArticles.map(
              (article) => (
                <Card
                  key={article.id}
                  article={article}
                />
              )
            )}

          </div>

          {totalPages > 1 && (

            <div className="pager">

              {[
                ...Array(
                  totalPages
                ),
              ].map(
                (_, index) => (
                  <button
                    key={index}
                    className={
                      page ===
                      index + 1
                        ? "current"
                        : ""
                    }
                    onClick={() =>
                      setPage(
                        index + 1
                      )
                    }
                  >
                    {index + 1}
                  </button>
                )
              )}

            </div>

          )}

        </div>

        <Reveal>

          <div className="news">

            <div className="news-text">

              <h2>
                Stay Ahead Of
                Technology Trends
              </h2>

              <p>
                Receive weekly
                insights, emerging
                technology updates and
                innovation stories.
              </p>

            </div>

            {status === "done" ? (

              <div className="news-ok">
                ✅ Successfully
                Subscribed
              </div>

            ) : (

              <form
                onSubmit={
                  subscribe
                }
                className="news-form"
              >

                <input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  required
                />

                <button
                  type="submit"
                >
                  {status ===
                  "loading"
                    ? "Subscribing..."
                    : "Subscribe Now"}
                </button>

              </form>

            )}

          </div>

        </Reveal>

      </div>
    </section>
  );
}