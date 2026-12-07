
import React, { useState } from "react";
import "./projectinquiry.css";

const services = [
  "WEB DEVELOPMENT",
  "WEB DESIGN",
  "SEO",
  "BRANDING",
  "UI / UX DESIGN",
  "MOBILE APP",
];

function ProjectInquiry() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    budget: "",
    company: "",
    message: "",
    updates: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);

  
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setFormData({
        fullName: "",
        email: "",
        budget: "",
        company: "",
        message: "",
        updates: false,
      });
    }, 1500);
  };

  return (
    <main className="project-inquiry">

      {/* BACKGROUND DECORATION */}

      <div className="inquiry-glow inquiry-glow-one"></div>
      <div className="inquiry-glow inquiry-glow-two"></div>
      <div className="inquiry-orbit orbit-one"></div>
      <div className="inquiry-orbit orbit-two"></div>

     

      <div className="service-marquee marquee-top">
        <div className="marquee-track">
          {[...services, ...services, ...services].map((item, index) => (
            <span key={index}>
              {item} <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      

      <section className="inquiry-wrapper">

        <div className="inquiry-topline">
          <span className="inquiry-live-dot"></span>
          <span>PROJECT INQUIRY</span>
          <span className="inquiry-response">
            TYPICAL RESPONSE TIME: 1 HOUR
          </span>
        </div>

        <h1>
          Tell Details About
          <br />
          <span>Your Project.</span>
        </h1>

        <p className="inquiry-description">
          Have an idea? Let's turn it into something extraordinary.
          Tell us about your project and let's make it happen.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="inquiry-form-grid">

            

            <div className="inquiry-field">
              <label htmlFor="fullName">
                Full Name <span>*</span>
              </label>

              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            

            <div className="inquiry-field">
              <label htmlFor="email">
                Email Address <span>*</span>
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Best email for a quick reply"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            

            <div className="inquiry-field">
              <label htmlFor="budget">
                Your Budget <span>*</span>
              </label>

              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required
              >
                <option value="">Select your budget</option>
                <option value="Below ₹25,000">Below ₹25,000</option>
                <option value="₹25,000 - ₹50,000">
                  ₹25,000 - ₹50,000
                </option>
                <option value="₹50,000 - ₹1,00,000">
                  ₹50,000 - ₹1,00,000
                </option>
                <option value="₹1,00,000 - ₹5,00,000">
                  ₹1,00,000 - ₹5,00,000
                </option>
                <option value="Above ₹5,00,000">
                  Above ₹5,00,000
                </option>
                <option value="Not Decided">Not decided yet</option>
              </select>
            </div>

            

            <div className="inquiry-field">
              <label htmlFor="company">
                Company <span>*</span>
              </label>

              <input
                id="company"
                type="text"
                name="company"
                placeholder="Your company or brand name"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          

          <div className="inquiry-field inquiry-message">
            <label htmlFor="message">
              Tell Us About Your Project <span>*</span>
            </label>

            <textarea
              id="message"
              name="message"
              placeholder="Share your project idea, requirements, goals and any important details..."
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
            ></textarea>
          </div>

          
          <label className="inquiry-checkbox">
            <input
              type="checkbox"
              name="updates"
              checked={formData.updates}
              onChange={handleChange}
            />

            <span className="custom-check"></span>

            <span>
              Yes — send occasional product updates and hiring insights
              (no spam).
            </span>
          </label>

         

          <div className="inquiry-submit-row">

            <div className="inquiry-team">

              <div className="team-avatar avatar-one">A</div>
              <div className="team-avatar avatar-two">M</div>
              <div className="team-avatar avatar-three">S</div>

              <div className="team-info">
                <strong>Amal Soft Team</strong>
                <span>Project Support Team</span>
              </div>

            </div>

            <button
              type="submit"
              className="inquiry-submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="submit-spinner"></span>
                  Sending...
                </>
              ) : (
                <>
                  Submit Now <span>↗</span>
                </>
              )}
            </button>

          </div>

          {success && (
            <div className="inquiry-success">
              <span>✓</span>
              Thank you! Your project inquiry has been submitted.
            </div>
          )}

        </form>

        <div className="inquiry-bottom-note">
          <span>✳</span>
          LET'S BUILD SOMETHING AMAZING TOGETHER
        </div>

      </section>

      

      <div className="service-marquee marquee-bottom">
        <div className="marquee-track reverse-track">
          {[...services, ...services, ...services].map((item, index) => (
            <span key={index}>
              {item} <b>✳</b>
            </span>
          ))}
        </div>
      </div>

    </main>
  );
}

export default ProjectInquiry;
