"use client";

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Services = () => {
  const services = [
    {
      icon: "fas fa-book-open",
      title: "Easy Notes & PDFs",
      desc: "Short, clear notes and previous year papers to help you study only what matters.",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      icon: "fas fa-chalkboard-teacher",
      title: "Live Doubt Help",
      desc: "Talk to mentors anytime. Get help with tough subjects and pass without stress.",
      gradient: "linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)"
    },
    {
      icon: "fas fa-clock",
      title: "3-Day Exam Workshop",
      desc: "Quick 3-day sessions to revise, practice, and pass your backlog exams easily.",
      gradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)"
    }
  ];

  return (
    <div className="container py-5">
      <h1 className="fw-bold display-5 text-center mb-5">
        What <span className="text-gradient">Passing Guru</span> Offers You
      </h1>

      <div className="row g-4">
        {services.map((service, idx) => (
          <div className="col-md-4" key={idx}>
            <div
              className="rounded-4 p-4 h-100 text-white position-relative overflow-hidden shadow-lg service-card"
              style={{
                background: service.gradient,
                transition: "transform 0.3s ease, box-shadow 0.3s ease"
              }}
            >
              <div
                className="bg-white rounded-circle d-flex align-items-center justify-content-center mb-4 mx-auto"
                style={{ width: "80px", height: "80px" }}
              >
                <i className={`${service.icon} fa-2x text-dark`}></i>
              </div>
              <h5 className="fw-semibold text-center mb-3">{service.title}</h5>
              <p className="text-center small">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.25);
        }
        .text-gradient {
          background: linear-gradient(90deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
};

export default Services;
