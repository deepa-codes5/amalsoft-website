import React from "react";
import { motion } from "framer-motion";
import "./trust.css";

const trustFeatures = [
  {
    number: "01",
    title: "Expertise & Experience",
    description:
      "Our skilled professionals bring technical knowledge and industry experience to deliver reliable digital solutions.",
  },
  {
    number: "02",
    title: "Client-First Approach",
    description:
      "We understand your business goals and create customized solutions that match your vision and requirements.",
  },
  {
    number: "03",
    title: "Innovation & Creativity",
    description:
      "We combine fresh ideas with modern technologies to build meaningful digital experiences.",
  },
  {
    number: "04",
    title: "Reliable Support",
    description:
      "Our commitment continues beyond delivery with dependable support and a focus on long-term success.",
  },
];

export default function WhyTrustUs() {
  return (
    <section className="trust-section">

      <div className="bg-glow glow1"></div>
      <div className="bg-glow glow2"></div>

      <div className="trust-wrapper">

        <motion.div
          className="trust-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="trust-label">
            WHY CHOOSE AMALSOFT
          </span>

          <h2>
            Why Brands
            <span> Trust Us.</span>
          </h2>

          <p>
            We combine technology, creativity,
            and commitment to help businesses
            move forward with confidence.
          </p>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            className="trust-btn"
          >
            Start Your Project
          </motion.a>

          <div className="trust-highlight">

            <div>
              <h3>100%</h3>
              <span>Commitment</span>
            </div>

            <div>
              <h3>Creative</h3>
              <span>Solutions</span>
            </div>

            <div>
              <h3>Future</h3>
              <span>Focused</span>
            </div>

          </div>
        </motion.div>

        <div className="trust-right">

          {trustFeatures.map((item, index) => (
            <motion.div
              className="feature-card"
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
            >

              <div className="card-number">
                {item.number}
              </div>

              <h3>{item.title}</h3>

              <p>
                {item.description}
              </p>

              <div className="hover-line"></div>

            </motion.div>
          ))}

        </div>

      </div>

      <motion.div
        className="bottom-banner"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        ✦ Your Vision. Our Expertise. One Successful Journey. ✦
      </motion.div>

    </section>
  );
}