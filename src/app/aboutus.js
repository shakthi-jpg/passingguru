"use client";

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Link from "next/link";

const Aboutus = () => {
  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold display-5 mb-4">
        <span style={styles.gradientText}>Passing Guru</span> – Helping You Pass with Confidence
      </h1>

      <div className="row align-items-center justify-content-center mt-5 g-4">
        {/* Left Side Image */}
        <div className="col-lg-6">
          <img
            src="/images/img2.jpg"
            alt="Student studying and succeeding"
            className="img-fluid rounded-4 shadow"
            style={{ width: "90%", height: "auto" }}
          />
        </div>

        {/* Right Side Text Content */}
        <div className="col-lg-6">
          <p className="text-muted mb-4 fs-5">
            Passing Guru is here to help you pass your exams , improve percentages and clear your backlogs. We provide easy-to-follow study plans, expert help, and practice papers that can help you improve and succeed in your exams.
          </p>
          <ul className="list-unstyled">
            {[
              "Personalized study plans for all subjects",
              "Proven methods to clear backlogs and improve grades",
              "Expert guidance and practice papers",
              "mentor support via chat and zoom meetings",
            ].map((text, index) => (
              <li className="d-flex align-items-center mb-3" key={index}>
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    background: styles.gradientBg.background,
                    width: "42px",
                    height: "42px",
                    borderRadius: "50%",
                    marginRight: "15px",
                  }}
                >
                  <i className="fas fa-check text-white"></i>
                </div>
                <span className="fw-semibold">{text}</span>
              </li>
            ))}
          </ul>
          <a
            href="/contactus"
            className="btn btn-lg text-white mt-4"
            style={styles.ctaButton}
          >
            <i className="fas fa-graduation-cap me-2"></i> Get Started Now
          </a>
        </div>
      </div>

    </div>
  );
};

// Styles
const styles = {
  gradientText: {
    background: "linear-gradient(to right, #8b5cf6, #4f46e5)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  gradientBg: {
    background: "linear-gradient(to right, #8b5cf6, #4f46e5)",
  },
  ctaButton: {
    background: "linear-gradient(to right, #8b5cf6, #4f46e5)",
    border: "none",
    padding: "0.75rem 2rem",
    borderRadius: "50px",
    fontWeight: "600",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
  },
};

export default Aboutus;
