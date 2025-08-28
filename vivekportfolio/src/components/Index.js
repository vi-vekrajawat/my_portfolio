import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import myImage from "../images/vvek_picture.jpg"
import Header from "./Header";
import { Link } from "react-router-dom";
export default function Portfolio() {
  return (
    <>
    <Header></Header>
      {/* Hero Section */}
      <header className="hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <small className="text-uppercase text-muted">
                Full-Stack Developer • Freelancer • Founder-to-be
              </small>
              <h1 className="display-5 mt-2">
                I build reliable, scalable web apps —{" "}
                <span className="badge-accent">MERN & Java</span>
              </h1>
              <p className="lead text-muted">
                I design and develop responsive web applications with clean
                architecture (DAO/Service), JWT authentication, and
                database-backed systems using MongoDB & MySQL.
              </p>
              <div className="d-flex gap-2 mt-3">
                <Link to="/contact" className="btn cta-primary btn-lg">
                  Hire Me
                </Link>
                <Link to="/project"
                  
                  className="btn btn-outline-primary view-project btn-lg"
                >
                  View Projects
                </Link>
              </div>
              <div className="mt-4">
                <span className="me-3">
                  <strong>Location:</strong> India
                </span>
                <span>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:vkthakur@example.com">
                    iamvivekrajawat@gmail.com
                  </a>
                </span>
              </div>
            </div>
            <div className="col-lg-5 text-center mt-4 mt-lg-0">
              <img
                src={myImage}
                alt="VK Thakur"
                className="rounded-circle shadow"
                style={{ width: "220px", height: "220px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Footer */}
      <footer className="footer">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <strong>Vivek Thakur</strong>
            <div className="text-muted">Full-Stack Developer • MERN & Java</div>
          </div>
          <div className="text-end">
            <small>Built with ❤️ • Ready for freelancing</small>
          </div>
        </div>
      </footer>

      {/* Smooth Scroll */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
          document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', function (e) {
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            });
          });
        `,
        }}
      />
    </>
  );
}
