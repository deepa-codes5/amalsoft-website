import React, { useState } from "react";
import "./working.css";
import {
  FaCog,
  FaPenNib,
  FaCube,
  FaRocket,
  FaChartLine,
} from "react-icons/fa";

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

function WorkingProcess() {
  const [active, setActive] = useState(1);

  return (
    <section className="process-section">
      <div className="process-wrapper">
        <div className="process-content">
          <span className="process-tag">
            ● {"{07}"} WORKING PROCESS
          </span>

          <h2>
            Our Working
            <br />
            Process
          </h2>

          <p>
            We begin by listening, gaining a deep understanding
            of your goals, audience and challenges through
            research and conversation.
          </p>
        </div>

        <div className="process-slider">
          <div className="cards-wrapper">

            {processData.map((item, index) => {
              let position = "hidden";

              if (index === active) {
                position = "center";
              } else if (
                index ===
                (active - 1 + processData.length) %
                  processData.length
              ) {
                position = "left";
              } else if (
                index ===
                (active + 1) %
                  processData.length
              ) {
                position = "right";
              }

              return (
                <div
                  key={index}
                  className={`process-card ${position}`}
                  onClick={() => setActive(index)}
                >
                  <div className="number-cap">
                    {item.number}
                  </div>

                  <div className="process-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>

                  <div className="divider"></div>

                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="process-nav">
            <button
              onClick={() =>
                setActive(
                  active === 0
                    ? processData.length - 1
                    : active - 1
                )
              }
            >
              ←
            </button>

            <button
              onClick={() =>
                setActive(
                  active === processData.length - 1
                    ? 0
                    : active + 1
                )
              }
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkingProcess;