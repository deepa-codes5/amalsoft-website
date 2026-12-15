import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import "./project.css";

import unionTaxi from "../assets/union.jpg";
import sara from "../assets/sara.jpg";
import maya from "../assets/maya.jpg";
import vita from "../assets/vita.jpg";

const projects = [
  {
    id: "01",
    title: "Union Taxi",
    image: unionTaxi,
    category: "Transportation Platform",
    description:
      "Smart taxi booking solution with real-time tracking, driver management, instant booking, and secure payment integration. Built to deliver a seamless commuting experience for both passengers and drivers.",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    id: "02",
    title: "Sara",
    image: sara,
    category: "Business Management",
    description:
      "A complete business automation platform that simplifies daily operations, customer engagement, employee management, and workflow optimization for modern organizations.",
    tech: ["React", "Express", "MySQL"],
  },
  {
    id: "03",
    title: "Maya",
    image: maya,
    category: "Beauty & Lifestyle",
    description:
      "Elegant online platform designed for beauty services, online appointment scheduling, customer engagement, digital branding, and personalized client experiences.",
    tech: ["React", "Firebase", "Cloud Functions"],
  },
  {
    id: "04",
    title: "Vita",
    image: vita,
    category: "Healthcare Solution",
    description:
      "Advanced healthcare management solution offering patient records, appointment scheduling, medical reports, doctor dashboards, and administrative automation.",
    tech: ["React", "Laravel", "MySQL"],
  },
];

const ease = [0.22, 1, 0.36, 1];
const mk = (from, to) => ({ hidden: from, show: to });
const itemV = mk(
  { opacity: 0, y: 28, filter: "blur(6px)" },
  { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } }
);
const rowV = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function ProjectRow({ project, index }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const reverse = index % 2 !== 0;

  /* gentle parallax: the screenshot drifts inside its frame while scrolling */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const visualV = mk(
    { opacity: 0, x: reverse ? 70 : -70, filter: "blur(10px)" },
    { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.95, ease } }
  );

  return (
    <motion.article
      ref={ref}
      className={`pj-row ${reverse ? "reverse" : ""}`}
      variants={rowV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-120px" }}
    >
      <motion.div className="pj-visual" variants={visualV}>
        <span className="pj-glow" aria-hidden="true" />
        <span className="pj-ghost" aria-hidden="true">{project.id}</span>

        <div className="pj-frame">
          <div className="pj-bar" aria-hidden="true">
            <i /><i /><i />
          </div>
          <div className="pj-shot">
            <motion.img
              src={project.image}
              alt={project.title}
              loading="lazy"
              style={reduce ? undefined : { y }}
            />
            <span className="pj-shine" aria-hidden="true" />
          </div>
        </div>
      </motion.div>

      <div className="pj-content">
        <motion.span className="pj-cat" variants={itemV}>
          <b>{project.id}</b>
          {project.category}
        </motion.span>

        <motion.h3 variants={itemV}>{project.title}</motion.h3>

        <motion.p variants={itemV}>{project.description}</motion.p>

        <motion.ul className="pj-tech" variants={itemV}>
          {project.tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </motion.ul>

        <motion.button
          type="button"
          className="pj-btn"
          variants={itemV}
          whileTap={{ scale: 0.96 }}
        >
          View Case Study <Arrow />
        </motion.button>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjects() {
  const head = {
    initial: { opacity: 0, y: 36, filter: "blur(8px)" },
    whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
    viewport: { once: true, margin: "-80px" },
  };

  return (
    <section className="pj-section" id="projects">
      <div className="pj-orb pj-orb--gold" aria-hidden="true" />
      <div className="pj-orb pj-orb--emerald" aria-hidden="true" />
      <div className="pj-grid" aria-hidden="true" />
      <div className="pj-grain" aria-hidden="true" />

      <div className="pj-inner">
        <header className="pj-head">
          <motion.span className="pj-tag" {...head} transition={{ duration: 0.7, ease }}>
            <i /> Portfolio
          </motion.span>

          <motion.h2 {...head} transition={{ duration: 0.8, delay: 0.1, ease }}>
            Featured
            <em>Projects</em>
          </motion.h2>

          <motion.p {...head} transition={{ duration: 0.8, delay: 0.2, ease }}>
            Discover some of the innovative digital products, enterprise
            systems, and business solutions crafted by Amal Soft across
            multiple industries.
          </motion.p>
        </header>

        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
