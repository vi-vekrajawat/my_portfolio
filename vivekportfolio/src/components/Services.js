import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Services() {
  const slides = [
    {
      title: "Web Development",
      desc: "Custom MERN or Node+MySQL apps — dashboards, admin panels, booking & management systems.",
      img: "https://www.simplilearn.com/ice9/free_resources_article_thumb/is_web_development_good_career.jpg",
    },
    {
      title: "Frontend & UI Improvements",
      desc: "Pixel-perfect responsive pages, redesigns, and UI component work (React or static HTML/CSS).",
      img: "https://builtin.com/sites/www.builtin.com/files/2022-07/what-is-ui.jpg",
    },
    {
      title: "API & Backend",
      desc: "Secure REST APIs, authentication, database design, and performance improvements.",
      img: "https://kodakco.sgp1.digitaloceanspaces.com/blog/wp-content/uploads/2024/06/03182158/Backend-Dev.-New-background-1024x421.jpg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div style={{ backgroundColor: "#121212", color: "white", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-black shadow-sm sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold text-white" href="#">Vivek Singh</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse text-white" id="navmenu">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item"><a className="nav-link" href="./about.html">About</a></li>
              <li className="nav-item"><a className="nav-link" href="./view-project.html">Projects</a></li>
              <li className="nav-item"><a className="nav-link" href="./services.html">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
              <li className="nav-item ms-3"><a className="btn btn-outline-secondary text-white" href="#contact">Hire Me</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Services Section */}
      <section id="services" className="mb-5">
        <h2 style={{ textAlign: "center", margin: "40px 0 20px", fontSize: "2rem", color: "#fff" }}>Services</h2>

        <div className="slider-container" style={{ position: "relative", maxWidth: "1000px", margin: "auto", overflow: "hidden" }}>
          <div
            className="slider-track"
            style={{
              display: "flex",
              transition: "transform 0.5s ease-in-out",
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {slides.map((slide, index) => (
              <div key={index} className="slide" style={{ minWidth: "100%", boxSizing: "border-box", padding: "20px" }}>
                <div
                  className="card"
                  style={{
                    background: "#1e1e1e",
                    borderRadius: "12px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
                    height: "420px",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                >
                  <img src={slide.img} alt={slide.title} style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "12px 12px 0 0" }} />
                  <div className="card-content" style={{ padding: "20px", flex: 1 }}>
                    <h5 style={{ fontSize: "1.4rem", marginBottom: "10px", color: "#ffcc00" }}>{slide.title}</h5>
                    <p style={{ color: "#ccc", fontSize: "1rem" }}>{slide.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="nav-buttons" style={{ textAlign: "center", marginTop: "15px" }}>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              style={{
                width: "12px",
                height: "12px",
                margin: "5px",
                border: "none",
                borderRadius: "50%",
                backgroundColor: currentIndex === index ? "#ffcc00" : "#555",
                cursor: "pointer",
                transition: "background-color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#ff9900")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = currentIndex === index ? "#ffcc00" : "#555")}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
