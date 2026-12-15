import React from "react";
import { motion } from "framer-motion";
import "./trust.css";

const trustFeatures = [
  {
    number: "01",
    title: "Expertise & Experience",
    description:
      "Our experienced professionals deliver innovative digital solutions backed by strategic thinking and technical excellence.",
  },
  {
    number: "02",
    title: "Client-First Approach",
    description:
      "Every project is tailored around your business goals, ensuring meaningful and measurable growth.",
  },
  {
    number: "03",
    title: "Innovation & Creativity",
    description:
      "We combine modern technologies with creative thinking to build exceptional digital experiences.",
  },
  {
    number: "04",
    title: "Reliable Partnership",
    description:
      "Beyond project delivery, we remain committed to supporting your long-term success and growth.",
  },
];

export default function WhyTrustUs() {
  return (
    <section className="trust-section">
      <div className="trust-wrapper">

        <motion.div
          className="trust-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="trust-label">
            WHY CHOOSE AMALSOFT
          </span>

          <h2>
            Building Trust
            <span>Through Excellence</span>
          </h2>

          <p>
            We help businesses move forward with confidence by
            delivering innovative digital solutions, creative
            strategies, and long-term support that drives success.
          </p>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            className="trust-btn"
          >
            Start Your Project
          </motion.a>

          <div className="stats-row">

            <div>
              <h3>14+</h3>
              <span>Years Experience</span>
            </div>

            <div>
              <h3>250+</h3>
              <span>Projects Delivered</span>
            </div>

            <div>
              <h3>100%</h3>
              <span>Commitment</span>
            </div>

          </div>
        </motion.div>

        <div className="trust-right">
          {trustFeatures.map((item, index) => (
            <motion.div
              className="feature-card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
            >
              <span className="card-no">
                {item.number}
              </span>

              <div className="card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}