import "./aboutus.css";
import { motion } from "framer-motion";
import { FaBullseye, FaEye } from "react-icons/fa";
import CountUp from "react-countup";

export default function AboutSection() {
  const founderImage = `${process.env.PUBLIC_URL}/images/founder-thumb.jpg`;

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 80,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="about">
      <div className="about-wrapper">
        
        <motion.div
          className="image-section"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <img
            className="founder-main-image"
            src={founderImage}
            alt="Founder"
          />

          <motion.div
            className="founder-info"
            animate={{ y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
          >
            <img
              src={founderImage}
              alt="Founder"
            />

            <div className="founder-details">
              <span className="founder-label">
                FOUNDER & CEO
              </span>

              <h4>Yousuf K</h4>

              <p>Amal Soft Solutions</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="content-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
        >
          <span className="tag">
            ● {"{01}"} ABOUT US
          </span>

          <motion.h1
            className="modern-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            viewport={{ once: true }}
          >
            <span>
              Helping Brands & Industries
            </span>

            <span className="orange">
              Grow Through Digital Solutions
            </span>
          </motion.h1>

          <p>
            AmalSoft is a growing technology partner focused on
            reliable, scalable, and practical digital solutions.
            We combine technical excellence with business
            understanding to deliver measurable outcomes for
            startups and enterprises.
          </p>

          <motion.div
            className="experience"
            whileHover={{
              scale: 1.05,
              y: -8,
            }}
          >
            <h2>
              <CountUp
                end={14}
                duration={3}
              />
              +
            </h2>

            <span>
              YEARS OF EXPERIENCE
            </span>
          </motion.div>
        </motion.div>

        <div className="cards-section">
          <motion.div
            className="card mission"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            whileHover={{
              y: -12,
            }}
          >
            <div className="icon-box">
              <FaBullseye />
            </div>

            <h3>Our Mission</h3>

            <p>
              We help businesses grow with reliable technology,
              strong teams, and clear delivery, so every project
              creates real impact.
            </p>
          </motion.div>

          <motion.div
            className="card vision"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            whileHover={{
              y: -12,
            }}
          >
            <div className="icon-box">
              <FaEye />
            </div>

            <h3>Our Vision</h3>

            <p>
              Deliver scalable digital solutions that empower
              businesses to innovate, grow and stay ahead in
              the evolving market.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}