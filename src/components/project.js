import React from "react";
import { motion } from "framer-motion";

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
      "Smart taxi booking solution with real-time tracking, driver management, instant booking, and secure payment integration.",
    tech: ["React", "Node.js", "MongoDB"],
  },

  {
    id: "02",
    title: "Sara",
    image: sara,
    category: "Business Management",
    description:
      "A complete business automation platform that simplifies daily operations, customer engagement, and workflow management.",
    tech: ["React", "Express", "MySQL"],
  },

  {
    id: "03",
    title: "Maya",
    image: maya,
    category: "Beauty & Lifestyle",
    description:
      "Elegant online platform designed for beauty services, appointment scheduling, customer management, and digital branding.",
    tech: ["React", "Firebase", "Cloud Functions"],
  },

  {
    id: "04",
    title: "Vita",
    image: vita,
    category: "Healthcare Solution",
    description:
      "Modern healthcare management system offering appointment handling, patient records, notifications, and reporting tools.",
    tech: ["React", "Laravel", "MySQL"],
  },
];

export default function FeaturedProjects() {
  return (
    <section className="projects-section">

      <div className="projects-header">
        <span>{`{05}`}</span>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <p>
          Some of the innovative solutions crafted by Amal Soft
          for businesses across multiple industries.
        </p>
      </div>

      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          className={`project-row ${
            index % 2 !== 0 ? "reverse" : ""
          }`}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="project-image"
            whileHover={{ scale: 1.03 }}
          >
            <img
              src={project.image}
              alt={project.title}
            />
          </motion.div>

          <div className="project-content">
            <span className="project-id">
              {project.id}
            </span>

            <h4>{project.category}</h4>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <button className="view-btn">
              View Case Study →
            </button>
          </div>
        </motion.div>
      ))}
    </section>
  );
}