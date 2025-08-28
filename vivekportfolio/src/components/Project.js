import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import p1 from '../images/Screenshot 2025-08-11 103232.png'
import p2 from '../images/Screenshot 2025-08-11 104745.png'
import p3 from '../images/Screenshot 2025-08-11 110701.png'
import p4 from '../images/Screenshot 2025-08-11 114606.png'


export default function Projects() {
  const projects = [
    {
      title: "Assignment Management System",
      desc: "MERN stack app with JWT auth, file uploads, role-based access (admin, teacher, student), and batch filtering.",
      img: p1,
      live: "https://minor-project-frontend-8yub.onrender.com",
      code: "https://github.com/vi-vekrajawat/project_backend",
    },
    {
      title: "E-Commerce Platform",
      desc: "A dynamic JavaScript DOM-based e-commerce application featuring product listings, cart management, search & filter functionality, and interactive UI updates without page reloads.",
      img: p3,
      live: "https://taupe-cupcake-e35ae4.netlify.app/",
      code: "https://github.com/vi-vekrajawat/Dom_project.git",
    },
    {
      title: "Flipkart-Inspired Homepage",
      desc: "Responsive HTML & CSS layout with carousel, navigation, and product sections — focused on preserving original design intent.",
      img: p4,
      live: "https://gorgeous-gaufre-9c9d42.netlify.app/",
      code: "https://github.com/vi-vekrajawat/FlipKart_clone.git",
    },
    {
      title: "ATM Simulator (Java Swing)",
      desc: "NetBeans-compatible Java Swing project with MySQL backend and layered architecture (DAO → Service → UI).",
      img: "#",
      live: "#",
      code: "#",
    },
    {
      title: "Cafe Management System",
      desc: "Console + JDBC + MySQL project demonstrating booking flows and layered architecture.",
      img: "https://via.placeholder.com/600x360.png?text=Hotel+Booking+System",
      live: "#",
      code: "#",
    },
    {
      title: "Motivational Quotes",
      desc: "Simple responsive site with dropdown menus and themed UI for daily quotes.",
      img: "https://via.placeholder.com/600x360.png?text=Motivational+Quotes+Site",
      live: "#",
      code: "#",
    },
  ];

  return (
    <div style={{ padding: "2rem", backgroundColor: "#f9f9f9", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <section id="projects" className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ fontWeight: 600, color: "#333" }}>🚀 Featured Projects</h2>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {projects.map((project, index) => (
            <div className="col" key={index}>
              <div
                className="card project-card h-100 shadow-sm"
                style={{
                  transition: "all 0.3s ease",
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: "none",
                }}
              >
                <img
                  src={project.img}
                  className="card-img-top"
                  alt={project.title}
                  style={{ height: "160px", objectFit: "cover", borderBottom: "1px solid #e5e5e5" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title" style={{ color: "#6f42c1", fontWeight: 600 }}>
                    {project.title}
                  </h5>
                  <p className="card-text text-muted">{project.desc}</p>
                  <div className="mt-auto d-flex gap-2">
                    <a href={project.live} className="btn btn-sm btn-outline-primary">
                      Live
                    </a>
                    <a href={project.code} className="btn btn-sm btn-outline-secondary">
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <a
            href="https://github.com/vi-vekrajawat"
            className="btn btn-outline-primary"
            style={{
              width: "180px",
              height: "50px",
              lineHeight: "50px",
              transition: "all 0.3s ease",
              color: "#6f42c1",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            View all on GitHub →
          </a>
        </div>
      </section>
    </div>
  );
}
