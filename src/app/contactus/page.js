"use client";
import React, { useState } from 'react';
import {
  FaUserGraduate, FaWhatsapp, FaPhone, FaUniversity,
  FaCalendarAlt, FaCity, FaPeopleArrows, FaRegClock
} from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    contact: '',
    college: '',
    semester: '',
    year: '',
    city: '',
    status: '',
    hearFrom: '',
    examDate: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: "8b3e060a-4580-462f-bc93-d9e698e876b9", // 🔑 Replace with your real key
        subject: "New Contact from Passing Guru",
        ...formData,
      }),
    });

    if (res.ok) {
      toast.success("Form submitted successfully!");
      setFormData({
        name: '',
        whatsapp: '',
        contact: '',
        college: '',
        semester: '',
        year: '',
        city: '',
        status: '',
        hearFrom: '',
        examDate: '',
      });
    } else {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="contact-bg py-5 px-3 min-vh-100 d-flex align-items-center">
      <ToastContainer position="top-center" />
      <div className="container">
        <h2 className="text-center fw-bold display-5 mb-4 text-shadow">
          Connect with <span>Passing Guru</span>
        </h2>
        <p className="text-center fs-5 mb-5">
          Fill in your details – let’s plan your success journey!
        </p>

        <div className="gradient-border p-1 rounded-4 shadow-lg">
          <div className="inner-form bg-white text-dark p-4 rounded-4">
            <form className="row g-3" onSubmit={handleSubmit}>
              <div className="col-md-6">
                <label className="form-label">
                  <FaUserGraduate className="me-2 text-primary" />Full Name
                </label>
                <input type="text" className="form-control" placeholder="Enter your full name"
                  name="name" value={formData.name} onChange={handleChange} required />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  <FaWhatsapp className="me-2 text-success" />WhatsApp Number
                </label>
                <input type="tel" className="form-control" placeholder="+91-9876543210"
                  name="whatsapp" value={formData.whatsapp} onChange={handleChange} />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  <FaPhone className="me-2 text-danger" />Contact Number
                </label>
                <input type="tel" className="form-control" placeholder="Alternate mobile number"
                  name="contact" value={formData.contact} onChange={handleChange} />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  <FaUniversity className="me-2 text-warning" />College Name
                </label>
                <input type="text" className="form-control" placeholder="Your college"
                  name="college" value={formData.college} onChange={handleChange} />
              </div>

              <div className="col-md-3">
                <label className="form-label">
                  <FaCalendarAlt className="me-2 text-info" />Semester
                </label>
                <select className="form-select" name="semester" value={formData.semester} onChange={handleChange}>
                  <option>Choose...</option>
                  <option>I</option><option>II</option><option>III</option><option>IV</option>
                  <option>V</option><option>VI</option><option>VII</option><option>VIII</option>
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label">
                  <FaCalendarAlt className="me-2 text-info" />Year
                </label>
                <select className="form-select" name="year" value={formData.year} onChange={handleChange}>
                  <option>Choose...</option><option>2025</option><option>2024</option><option>2023</option>
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label">
                  <FaCity className="me-2 text-secondary" />City
                </label>
                <select className="form-select" name="city" value={formData.city} onChange={handleChange}>
                  <option>Choose City</option>
                  <option>Bengaluru</option><option>Chennai</option><option>Hyderabad</option>
                  <option>Mumbai</option><option>Pune</option><option>Delhi</option>
                  <option>Kolkata</option><option>Coimbatore</option><option>Other</option>
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label">
                  <FaPeopleArrows className="me-2 text-dark" />Fresher/Studying
                </label>
                <select className="form-select" name="status" value={formData.status} onChange={handleChange}>
                  <option>Choose...</option><option>Fresher</option><option>Still Studying</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  <FaPeopleArrows className="me-2 text-primary" />How did you hear about us?
                </label>
                <select className="form-select" name="hearFrom" value={formData.hearFrom} onChange={handleChange}>
                  <option>Choose...</option>
                  <option>Friend</option><option>Social Media</option><option>College</option>
                  <option>School</option><option>Other</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  <FaRegClock className="me-2 text-warning" />When is your Exam?
                </label>
                <input type="date" className="form-control"
                  name="examDate" value={formData.examDate} onChange={handleChange} />
              </div>

              <div className="col-12 text-center mt-3">
                <button type="submit" className="btn btn-lg btn-light px-5 rounded-pill shadow">
                  Submit Now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .gradient-border {
          background: linear-gradient(135deg, rgb(203, 136, 240), rgb(27, 122, 223));
        }
        .inner-form {
          background: white;
        }
        .text-shadow {
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
        }
      `}</style>
    </div>
  );
};

export default ContactUs;
