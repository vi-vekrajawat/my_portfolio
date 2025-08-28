import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-black shadow-sm sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold text-white" href="#">
            Vivek Singh
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navmenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse text-white" id="navmenu">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item">
                <Link className="nav-link text-white" to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/project">
                  Projects
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/services">
                  Services
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link text-white" >
                  Contact
                </Link>
              </li>
              <li className="nav-item ms-3 text-white">
                <Link to="/contact" className="btn btn-outline-secondary text-white" >
                  Hire Me
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Inline Styles for Hero & Badge */}
      <style>{`
        .hero {
          background: linear-gradient(120deg, rgba(111, 66, 193, 0.08), rgba(6, 182, 212, 0.04));
          padding: 6rem 0 4rem;
        }
        .badge-accent {
          background: linear-gradient(90deg, var(--accent, #6f42c1), var(--accent-2, #06b6d4));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          font-weight: 600;
        }
      `}</style>
    </>
  );
}
