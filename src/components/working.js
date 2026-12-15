import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaCog, FaPenNib, FaCube, FaRocket, FaChartLine, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./working.css";

const processData = [
  {
    number: "01",
    icon: <FaCog />,
    title: "Strategy & Analysis",
    desc: "We start by understanding your business goals, competitors, audience and market opportunities.",
  },
  {
    number: "02",
    icon: <FaPenNib />,
    title: "Design & Development",
    desc: "Creating visually stunning experiences that connect with your audience.",
  },
  {
    number: "03",
    icon: <FaCube />,
    title: "Enhance & Evolve",
    desc: "Refining every detail to maximize performance, user engagement and long-term success.",
  },
  {
    number: "04",
    icon: <FaRocket />,
    title: "Launch & Growth",
    desc: "Executing launch strategies and campaigns that deliver measurable business impact.",
  },
  {
    number: "05",
    icon: <FaChartLine />,
    title: "Optimization",
    desc: "Continuous improvements driven by analytics and customer behavior insights.",
  },
];

const total = processData.length;
const ease = [0.22, 1, 0.36, 1];

function WorkingProcess() {
  const [active, setActive] = useState(0);

  const handleNext = () => setActive((prev) => (prev + 1) % total);
  const handlePrev = () => setActive((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") setActive((p) => (p + 1) % total);
      if (e.key === "ArrowLeft") setActive((p) => (p - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const fade = (delay = 0, x = 0) => ({
    initial: { opacity: 0, y: 36, x, filter: "blur(8px)" },
    whileInView: { opacity: 1, y: 0, x: 0, filter: "blur(0px)" },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section className="wp-section" id="process">
      <div className="wp-orb wp-orb--gold" aria-hidden="true" />
      <div className="wp-orb wp-orb--teal" aria-hidden="true" />
      <div className="wp-grid" aria-hidden="true" />

      <div className="wp-wrapper">
        {/* LEFT CONTENT */}
        <div className="wp-content">
          <motion.span className="wp-tag" {...fade(0)}>
            <i /> Working process
          </motion.span>

          <motion.h2 {...fade(0.1)}>
            Our Working
            <em>Process</em>
          </motion.h2>

          <motion.p className="wp-lead" {...fade(0.2)}>
            We begin by listening, gaining a deep understanding of your goals,
            audience and challenges through research and conversation.
          </motion.p>

          <motion.ol className="wp-steps" {...fade(0.3)}>
            <span
              className="wp-steps-fill"
              style={{ height: `${(active / (total - 1)) * 100}%` }}
              aria-hidden="true"
            />
            {processData.map((item, i) => (
              <li key={item.number}>
                <button
                  type="button"
                  className={`wp-step ${i === active ? "on" : ""} ${i < active ? "done" : ""}`}
                  onClick={() => setActive(i)}
                  aria-current={i === active ? "step" : undefined}
                >
                  <b>{item.number}</b>
                  <span>{item.title}</span>
                </button>
              </li>
            ))}
          </motion.ol>
        </div>

        {/* RIGHT SLIDER */}
        <motion.div className="wp-slider" {...fade(0.15, 60)}>
          <div className="wp-cards">
            {processData.map((item, index) => {
              let position = "hidden";
              if (index === active) position = "center";
              else if (index === (active - 1 + total) % total) position = "left";
              else if (index === (active + 1) % total) position = "right";

              return (
                <button
                  type="button"
                  key={item.number}
                  className={`wp-card ${position}`}
                  onClick={() => setActive(index)}
                  aria-label={`View ${item.title}`}
                  aria-current={index === active ? "step" : undefined}
                  tabIndex={position === "hidden" ? -1 : 0}
                >
                  <span className="wp-ghost" aria-hidden="true">{item.number}</span>
                  <span className="wp-step-label">Step {item.number}</span>

                  <span className="wp-icon">{item.icon}</span>

                  <h3>{item.title}</h3>
                  <span className="wp-divider" />
                  <p>{item.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="wp-nav">
            <button type="button" onClick={handlePrev} aria-label="Previous process">
              <FaArrowLeft />
            </button>

            <div className="wp-dots" role="tablist" aria-label="Process steps">
              {processData.map((item, i) => (
                <button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Step ${item.number}`}
                  className={i === active ? "on" : ""}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>

            <button type="button" onClick={handleNext} aria-label="Next process">
              <FaArrowRight />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WorkingProcess;
