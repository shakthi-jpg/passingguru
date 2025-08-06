"use client";
import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer-section pt-5 pb-4 mt-5 text-white bg-dark">
      <Container>
        <Row className="gy-4">
          {/* Logo & About */}
          <Col lg={3} md={6}>
            <Link href="/">
              <img
                src="/images/logo.png"
                alt="PassingGuru Logo"
                style={{ width: "150px", height: "auto" }}
                className="mb-3"
              />
            </Link>
            <p className="small text-light">
              Empowering Your Learning Journey with smart study plans, expert
              guidance, and community support.
            </p>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <h6 className="fw-semibold mb-3 text-uppercase">Quick Links</h6>
            <ul className="list-unstyled">
              {["services", "studyplan", "contactus"].map((link, i) => (
                <li key={i} className="mb-2">
                  <a href={`/${link}`} className="footer-link text-light text-decoration-none">
                    {link.replace(/^\w/, (c) => c.toUpperCase())}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          {/* Contact */}
          <Col lg={3} md={6}>
            <h6 className="fw-semibold mb-3 text-uppercase">Contact Us</h6>
            <p className="mb-2">
              <i className="bi bi-envelope-fill me-2"></i>
              <a href="mailto:passinggurus@gmail.com" className="footer-link text-light text-decoration-none">
                passinggurus@gmail.com
              </a>
            </p>
            <p className="mb-2">
              <i className="bi bi-telephone-fill me-2"></i>
              <a href="tel:+919380493614" className="footer-link text-light text-decoration-none">
                +91 9380493614
              </a>
            </p>
            <p className="mb-0">
              <i className="bi bi-geo-alt-fill me-2"></i>
              Bangalore, India
            </p>
          </Col>

          {/* Subscribe */}
          <Col lg={4} md={6}>
            <h6 className="fw-semibold mb-3 text-uppercase">Subscribe to PassingGuru</h6>
            <Form className="row gx-2 gy-2 mb-3">
              <Col xs={12} sm>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  className="rounded-2 border-0 shadow-sm bg-secondary text-white"
                />
              </Col>
              <Col xs={12} sm="auto">
                <Button variant="info" className="rounded-2 text-white px-4 w-100">
                  Subscribe
                </Button>
              </Col>
            </Form>
            <div className="d-flex">
              {[
                { href: "https://www.facebook.com/passingguru", icon: "facebook" },
                { href: "https://www.instagram.com/passingguru", icon: "instagram" },
                { href: "https://www.youtube.com/@passingguru", icon: "youtube" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-glow me-3 fs-4 text-white"
                >
                  <i className={`bi bi-${social.icon}`}></i>
                </a>
              ))}
            </div>
          </Col>
        </Row>

        <hr className="border-light mt-5" />
        <p className="small mb-0">
          &copy; {new Date().getFullYear()} <strong>PassingGuru</strong>. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
