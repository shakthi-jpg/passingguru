"use client";
import React from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Accordion } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const Services = () => {
  return (
    <>
      <Container className="bg-gradient min-vh-100 py-4">
        <header className="text-center mb-4">
          <h1 className="fw-semibold text-dark">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-muted">
            Everything you need to clear backlogs and pass exams with confidence.
          </p>
        </header>

        <Row>
          {/* Left Content */}
          <Col md={8}>
            <Card className="mb-4">
              <Card.Body>
                <h2 className="section-title text-center">What We Offer</h2>

                {/* Services Description */}
                <section className="mb-4">
                  <h4 className="fw-bold text-dark mb-2">Service Overview</h4>
                  <p className="text-muted">
                    At Passing Guru, we specialize in helping students clear academic backlogs and succeed in examinations.
                    Our tailored service packages include everything from personal mentorship to access to study materials and exam simulations.
                    Whether you&apos;re dealing with failed subjects or exam anxiety, our team ensures you&apos;re guided and prepared every step of the way.
                  </p>
                </section>

                {/* Services Offered */}
                <section className="mb-4">
                  <h4 className="fw-bold text-dark mb-3">Included in Our Services</h4>
                  <Row>
                    <Col md={6}>
                      <ul className="list-unstyled text-muted">
                        <li><i className="fas fa-user-graduate me-2"></i> Personalized backlog-clearing plan</li>
                        <li><i className="fas fa-calendar-check me-2"></i>  study targets &amp; mentor check-ins</li>
                        <li><i className="fas fa-chalkboard-teacher me-2"></i> Expert-led 1-on-1 sessions</li>
                      </ul>
                    </Col>
                    <Col md={6}>
                      <ul className="list-unstyled text-muted">
                        <li><i className="fas fa-file-alt me-2"></i> Practice tests &amp; previous year papers</li>
                        <li><i className="fas fa-headset me-2"></i>  academic support</li>
                        <li><i className="fas fa-trophy me-2"></i> Performance reviews and improvement reports</li>
                      </ul>
                    </Col>
                  </Row>
                </section>

                {/* How It Works */}
                <section className="mb-4">
                  <h4 className="fw-bold text-dark mb-3">How It Works</h4>
                  <Accordion>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header>Step 1: Onboarding &amp; Assessment</Accordion.Header>
                      <Accordion.Body>
                        We analyze your academic situation, backlogs, and study habits to design a plan specifically for you.
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                      <Accordion.Header>Step 2:  Plan &amp; Mentor Guidance</Accordion.Header>
                      <Accordion.Body>
                        You&apos;ll receive structured goals, monitored study plans, by our mentors who keep you accountable and motivated.
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="2">
                      <Accordion.Header>Step 3: Practice &amp; Feedback Loop</Accordion.Header>
                      <Accordion.Body>
                        Regular mock tests, assignments, and feedback ensure you&apos;re on the right track and exam-ready.
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                </section>
              </Card.Body>
            </Card>
          </Col>

          {/* Right Content (Sidebar) */}
          <Col md={4}>
            <Card className="mb-4">
              <Card.Img variant="top" src="/images/img7.jpg" />
              <Card.Body>
                <h5 className="fw-bold text-dark">₹999 <span className="text-muted text-decoration-line-through">₹2000</span></h5>
                <ListGroup variant="flush" className="text-muted">
                  <ListGroup.Item className="d-flex justify-content-between align-items-center">
                    <i className="fas fa-users"></i> Ideal For
                    <span className="fw-bold">Academic Students</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between align-items-center">
                    <i className="fas fa-clock"></i> Duration
                    <span className="fw-bold">1 Month Plan</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between align-items-center">
                    <i className="fas fa-language"></i> Language
                    <span className="fw-bold">English / Kannada</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between align-items-center">
                    <i className="fas fa-unlock-alt"></i> Access
                    <span className="fw-bold">Full Access</span>
                  </ListGroup.Item>
                </ListGroup>

                <Button variant="success" className="w-100 mb-2 mt-3">
                  <i className="fas fa-cart-plus me-2"></i>Enroll Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <style jsx>{`
        .text-gradient {
          background: linear-gradient(90deg, #00c9ff, #92fe9d);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </>
  );
};

export default Services;
