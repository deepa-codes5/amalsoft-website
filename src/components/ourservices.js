import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Globe,
  Smartphone,
  Megaphone,
  Palette,
} from "lucide-react";
import "./ourservices.css";

const services = [
  {
    id: "01",
    title: "IT STAFFING",
    icon: <Code size={34} />,
    description:
      "We provide highly skilled IT professionals across all major technology stacks to strengthen your development teams.",
  },
  {
    id: "02",
    title: "WEB DESIGN & DEVELOPMENT",
    icon: <Globe size={34} />,
    description:
      "Custom websites and web applications built with modern technologies, performance, and user experience in mind.",
  },
  {
    id: "03",
    title: "MOBILE APP DEVELOPMENT",
    icon: <Smartphone size={34} />,
    description:
      "Native and hybrid mobile applications designed for Android and iOS with seamless performance.",
  },
  {
    id: "04",
    title: "DIGITAL MARKETING",
    icon: <Megaphone size={34} />,
    description:
      "SEO, social media marketing, paid advertising, and branding strategies that help grow your business.",
  },
  {
    id: "05",
    title: "UI/UX DESIGN",
    icon: <Palette size={34} />,
    description:
      "Product-grade user experiences crafted through research, wireframing, prototyping, and design systems.",
  },
];

const ServiceSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="services-section">
      <div className="services-container">

        <motion.div
          className="service-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span>OUR SERVICES</span>
          <h2>What We Do Best</h2>
        </motion.div>
        

        {services.map((service, index) => (
          <motion.div
            key={service.id}
            className={`service-card ${
              active === index ? "active" : ""
            }`}
            onMouseEnter={() => setActive(index)}
            onClick={() => setActive(index)}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.12,
            }}
            layout
          >
            <div className="service-top">
              <div className="service-left">
                <div className="icon-box">{service.icon}</div>
                <h3>{service.title}</h3>
              </div>

              <span className="service-number">
                {service.id}
              </span>
            </div>

            <AnimatePresence>
              {active === index && (
                <motion.div
                  className="service-content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                >
                  <p>{service.description}</p>

                  <motion.button
                    whileHover={{
                      scale: 1.08,
                    }}
                    whileTap={{
                      scale: 0.96,
                    }}
                    className="start-btn"
                  >
                    Start Now →
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServiceSection;