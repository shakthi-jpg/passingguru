"use client";
import { useState, useEffect } from 'react';

const Button = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <button
          aria-label="Scroll to top"
          className="btn position-fixed bottom-0 end-0 m-4 p-0 rounded-circle bg-dark border border-light shadow"
          style={{ width: "50px", height: "50px", zIndex: 10 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <i className="bi bi-arrow-up text-white"></i>
        </button>
      )}
    </>
  );
};

export default Button;
