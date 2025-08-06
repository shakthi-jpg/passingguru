"use client";

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";


const steps = [
  {
    number: 1,
    title: "Focus on Important Topics First",
    description: "We help you identify the most important questions and topics that are likely to appear in exams.",
    iconClass: "fas fa-lightbulb",
  },
  {
    number: 2,
    title: "Backlog-Clearing Made Easy",
    description: "Special plans to help you cover pending subjects quickly without stress or confusion.",
    iconClass: "fas fa-sync-alt",
  },
  {
    number: 3,
    title: "Score More with a Custom Timetable",
    description: "Get a daily & weekly timetable designed for your goals—whether it's clearing backlogs or improving marks.",
    iconClass: "fas fa-clock",
  },
];


const Studyplans = () => {
  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold display-6 mb-5 text-gradient">
        3 Easy Steps to Clear Exams with a Study Plan
      </h1>

      <div className="row align-items-center gy-5">
        {/* Steps */}
        <div className="col-md-6">
          {steps.map((step) => (
            <div className="d-flex align-items-start mb-3 p-3" key={step.number}>
              {/* Icon Box */}
              <div className="position-relative me-4">
                <div
                  className="d-flex align-items-center justify-content-center shadow-lg"
                  style={{
                    width: "100px",
                    height: "100px",
                    background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
                    borderRadius: "2rem",
                    transform: "rotate(-6deg)",
                  }}
                >
                  <i className={`${step.iconClass} fa-2x text-white`}></i>
                </div>

                {/* Step Number */}
                <div
                  className="position-absolute top-0 start-0 translate-middle bg-white text-dark rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                  style={{
                    width: "32px",
                    height: "32px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {step.number}
                </div>
              </div>

              {/* Text */}
              <div>
                <h5 className="fw-bold">{step.title}</h5>
                <p className="text-muted small">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Image */}
        <div className="col-md-6 text-center">
          <img
            src="/images/img3.jpg"
            alt="Study Plan Illustration"
            className="img-fluid rounded-4 shadow"
            style={{ maxWidth: "80%" }}
          />
        </div>
      </div>

      {/* Extra styling */}
      <style jsx>{`
        .text-gradient {
          background: linear-gradient(90deg, #ff758c, #ff7eb3);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
};

export default Studyplans;
