"use client";
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const CoursesLanding = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Content */}
        <div className="col-lg-6 mb-5 mb-lg-0">
          <h1 className="display-4 fw-bold text-dark">
            Passing Guru – Turn Failures  –  <span style={styles.gradientText}>Into Success </span>

          </h1>
          <p className="text-muted mt-4 fs-5">
          <span className='fw-bold'>Backlogs? Low scores? It&apos;s time for a reset.</span>
          <br />
            Passing Guru is your 3-days power-packed workshop to help you break through academic barriers, master exam strategies, and finally start winning in your degree journey.
          </p>

          {/* Info Cards */}
          <div className="row g-3 mt-4">
            <div className="col-12 col-sm-6 col-lg-4">
              <InfoCard
                icon="fas fa-book-open"
                number="6+"
                text="study materials and expert guidance"
                gradient="linear-gradient(to right, #a78bfa, #6366f1)"
              />
            </div>
            <div className="col-12 col-sm-6 col-lg-4">
              <InfoCard
                icon="fas fa-user-tie"
                number="35+"
                text="Previous Year Question Paper "
                gradient="linear-gradient(to right, #fbbf24, #f59e0b)"
              />
            </div>
            <div className="col-12 col-sm-6 col-lg-4">
              <InfoCard
                icon="fas fa-file-alt"
                number="25+"
                text="personalized study plans"
                gradient="linear-gradient(to right, #38bdf8, #0ea5e9)"
              />
            </div>

          </div>
        </div>

        {/* Right Content */}
        <div className="col-lg-6 text-center">
          <div className="position-relative">
            <img
              src="/images/img1.jpg"
              alt="Illustration"
              className="img-fluid"
              style={{ borderRadius: '1.5rem', objectFit: 'cover' }}
            />
            {/* Optional overlay effect */}
            {/* <div className="position-absolute top-0 start-0 w-100 h-100 rounded" style={styles.glowOverlay}></div> */}
          </div>
        </div>
      </div>

      {/* Optional Scoped CSS */}
      <style jsx>{`
        @media (max-width: 576px) {
          .info-card {
            min-width: 100% !important;
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

// Reusable InfoCard component
const InfoCard = ({ icon, number, text, gradient }) => (
  <div
    className="info-card d-flex align-items-center p-3 rounded shadow w-100"
    style={{
      background: gradient,
      color: '#fff',
      borderRadius: '1rem',
      boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
      transition: 'transform 0.3s ease',
    }}
    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
  >
    <div className="me-3 fs-4">
      <i className={icon}></i>
    </div>
    <div>
      <div className="fw-bold fs-5">{number}</div>
      <div className="small">{text}</div>
    </div>
  </div>
);

// Gradient text and optional glow overlay styles
const styles = {
  gradientText: {
    background: 'linear-gradient(to right, #8b5cf6, #4f46e5)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  glowOverlay: {
    background: 'radial-gradient(circle at top left, rgba(164, 142, 233, 0.2), transparent)',
    zIndex: 0,
  },
};

export default CoursesLanding;
