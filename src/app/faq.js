"use client";

import React, { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

const faqs = [
  {
    question: "What is Passing Guru and how does it help me?",
    answer:
      "Passing Guru helps students clear backlogs, improve marks, and prepare for exams with expert notes, study plans, and mentor support.",
  },
  {
    question: "I have backlogs. Can Passing Guru help me clear them?",
    answer:
      "Yes! We give you a smart plan, important notes, and support to finish your backlogs without stress.",
  },
  {
    question: "Will I get a study timetable?",
    answer:
      "Yes, we give you a  timetable based on your subjects and how many days you have before exams.",
  },
  {
    question: "Is Passing Guru free?",
    answer:
      "No, it’s a one-time fee of ₹999. You get full access to study plans, mentor help, notes, and support to pass confidently.",
  },
  {
    question: "Will I get mentor support?",
    answer:
      "Yes. Our mentors are available through chat and calls to help you with doubts, motivation, and planning.",
  },
];


const StylishFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section

    >
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          fontFamily: "'Poppins', sans-serif",
          borderRadius: "2rem",
          boxShadow: "0 0 40px rgba(164, 142, 233, 0.25)",
          background: "#ffffff",
          padding: "4rem 2rem",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "2.0rem",
            fontWeight: "900",
            background: "linear-gradient(90deg,#5b21b6,#9333ea)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",

          }}
        >
          💡 Frequently Asked Questions
        </h2>
        <p
          style={{
            textAlign: "center",
            color: "#6b7280",
            marginBottom: "3rem",
            fontSize: "1.1rem",
          }}
        >
          Everything you need to know about launching your consulting journey.
        </p>

        {faqs.map((faq, index) => (
          <div
            key={index}
            onClick={() => toggle(index)}
            style={{
              background: "#fff",
              borderRadius: "1.5rem",
              padding: "1.5rem 2rem",
              marginBottom: "1.75rem",
              boxShadow: openIndex === index
                ? "0 0 20px rgba(147, 51, 234, 0.25)"
                : "0 6px 20px rgba(0, 0, 0, 0.05)",
              border: openIndex === index
                ? "2px solid #9333ea"
                : "2px solid transparent",
              transition: "all 0.35s ease-in-out",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontWeight: "600",
                fontSize: "1.15rem",
                color: "#1f2937",
              }}
            >
              <span>
                <i
                  className="fas fa-circle-question me-2"
                  style={{
                    color: "#8b5cf6",
                    marginRight: "0.5rem",
                  }}
                ></i>
                {faq.question}
              </span>
              <i
                className={`fas ${openIndex === index ? "fa-chevron-up" : "fa-chevron-down"
                  }`}
                style={{
                  transition: "transform 0.3s ease",
                  transform: openIndex === index ? "rotate(180deg)" : "none",
                  color: "#9333ea",
                }}
              ></i>
            </div>
            <div
              style={{
                maxHeight: openIndex === index ? "500px" : "0",
                overflow: "hidden",
                transition: "max-height 0.4s ease",
              }}
            >
              <div
                style={{
                  marginTop: "1rem",
                  color: "#4b5563",
                  fontSize: "1rem",
                  lineHeight: "1.7",
                }}
              >
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StylishFAQ;
