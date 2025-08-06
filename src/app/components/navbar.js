"use client";
import React, { useState } from "react";
import Link from "next/link";
import "./navbar.css";
import { FaEnvelope, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

const Navbar = () => {
    const [isNavbarCollapsed, setIsNavbarCollapsed] = useState(true);

    const handleLinkClick = () => {
        setIsNavbarCollapsed(true);
    };

    const toggleNavbar = () => {
        setIsNavbarCollapsed(!isNavbarCollapsed);
    };

    return (
        <>
            {/* Top Info Bar */}
            <nav className="background-1 d-none d-lg-block">
                <div className="container py-2">
                    <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center gap-3">
                            <FaEnvelope className="text-white" />
                            <Link href="mailto:passingguru1@gmail.com" target="_blank" className="text-white text-decoration-none">
                                passinggurus@gmail.com
                            </Link>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                            <span className="text-white">Follow Us On :</span>
                            <Link href="https://www.facebook.com/passing.guru/" target="_blank"><FaFacebookF className="text-white" /></Link>
                            <Link href="https://www.instagram.com/passingguru/" target="_blank"><FaInstagram className="text-white" /></Link>
                            <Link href="#" target="_blank"><FaYoutube className="text-white" /></Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Navbar */}
            <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm">
                <div className="container">
                    <Link href="/" className="navbar-brand">
                        <img
                            src="/images/logo.png"
                            alt="Logo"
                            className="img-fluid"
                            style={{ width: "150px", height: "50px" }}
                        />

                    </Link>

                    <button
                        className={`navbar-toggler ${!isNavbarCollapsed ? "open" : ""}`}
                        type="button"
                        onClick={toggleNavbar}
                        aria-controls="navbarNav"
                        aria-expanded={!isNavbarCollapsed}
                        aria-label="Toggle navigation"
                    >
                        <span className="toggler-bar top"></span>
                        <span className="toggler-bar middle"></span>
                        <span className="toggler-bar bottom"></span>
                    </button>


                    <div className={`collapse navbar-collapse ${!isNavbarCollapsed ? "show" : ""}`} id="navbarNav">
                        <ul className="navbar-nav ms-auto text-center">
                            {["Home", "services", "studyplan", "ContactUs"].map((item, index) => {
                                // Create clean URLs like /study-plans
                                const path = item === "Home" ? "/" : `/${item.toLowerCase().replace(/\s+/g, "-")}`;

                                return (
                                    <li key={index} className="nav-item h6">
                                        <a href={path} className="nav-link text-black">
                                            {item}
                                        </a>
                                    </li>
                                );
                            })}

                            {/* Mobile-only Social Icons */}
                            <li className="nav-item d-lg-none ">
                                <div className="d-flex flex-column align-items-center gap-2">
                                    
                                    <div className="d-flex justify-content-center gap-3 mt-2">
                                        <Link href="https://www.facebook.com/passing.guru/" target="_blank"><FaFacebookF className="h5" /></Link>
                                        <Link href="https://www.instagram.com/passingguru/" target="_blank"><FaInstagram className="text-danger h5" /></Link>
                                        <Link href="#" target="_blank"><FaYoutube className="text-danger h5" /></Link>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
