import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaPaperPlane, FaEnvelope, FaTag, FaGlobe, FaDesktop, FaServer, FaClock, FaMoon, FaSun } from "react-icons/fa";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function ContactSection() {
  useEffect(() => {
    // Fade in animation on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, observerOptions);

    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

    // Professional hover effects for links
    document.querySelectorAll(".contact-link").forEach((link) => {
      link.addEventListener("mouseenter", function () {
        this.style.transform = "translateX(3px)";
      });
      link.addEventListener("mouseleave", function () {
        this.style.transform = "translateX(0)";
      });
    });
  }, []);

  const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
  };

  const handleFormSubmit = (e) => {
    // Optional: You can prevent default to handle form via API
    // e.preventDefault();
    const button = e.target.querySelector(".btn-primary-custom");
    button.innerHTML = "<i class='fas fa-check me-2'></i>Message Sent!";
    button.style.background = "#27ae60";
  };

  return (
    <div className="contact-section">
      <style>{`
        * {margin:0;padding:0;box-sizing:border-box;}
        body {background:#f8f9fa; font-family:'Inter', sans-serif; line-height:1.6; color:#2c3e50;}
        .contact-section {padding:80px 0; background: linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%);}
        .section-header {text-align:center; margin-bottom:60px;}
        .section-title {font-size:2.5rem; font-weight:700; color:#2c3e50; margin-bottom:16px; position:relative;}
        .section-title::after {content:''; position:absolute; bottom:-8px; left:50%; transform:translateX(-50%); width:60px; height:3px; background:#3498db; border-radius:2px;}
        .section-subtitle {font-size:1.1rem; color:#7f8c8d; max-width:600px; margin:0 auto;}
        .contact-card {background:white; border-radius:12px; padding:40px; box-shadow:0 5px 30px rgba(0,0,0,0.08); border:1px solid #e9ecef; height:100%; transition: all 0.3s ease;}
        .contact-card:hover {transform:translateY(-5px); box-shadow:0 15px 40px rgba(0,0,0,0.12);}
        .form-group {margin-bottom:24px;}
        .form-label {font-weight:600;color:#2c3e50;margin-bottom:8px;font-size:14px;}
        .form-control {border:2px solid #e9ecef; border-radius:8px; padding:14px 16px; font-size:15px; transition:all 0.3s ease; background:#fafafa;}
        .form-control:focus {border-color:#3498db; box-shadow:0 0 0 3px rgba(52,152,219,0.1); background:white; outline:none;}
        .btn-primary-custom {background:#2c3e50; border:none; border-radius:8px; padding:16px 32px; font-weight:600; font-size:16px; transition:all 0.3s ease; position:relative; overflow:hidden;}
        .btn-primary-custom:hover {background:#34495e; transform:translateY(-2px); box-shadow:0 8px 25px rgba(44,62,80,0.3);}
        .info-card {background:#2c3e50; color:white; border-radius:12px; padding:40px; height:100%; position:relative; overflow:hidden;}
        .info-card::before {content:''; position:absolute; top:0; right:0; width:100px; height:100px; background:rgba(255,255,255,0.05); border-radius:50%; transform:translate(30px,-30px);}
        .contact-info-item {display:flex; align-items:center; margin-bottom:24px; padding:16px; background:rgba(255,255,255,0.1); border-radius:8px; transition: all 0.3s ease;}
        .contact-info-item:hover {background:rgba(255,255,255,0.15); transform:translateX(5px);}
        .contact-icon {width:44px; height:44px; background:rgba(255,255,255,0.2); border-radius:8px; display:flex; align-items:center; justify-content:center; margin-right:16px; font-size:18px;}
        .contact-link {color:white; text-decoration:none; transition: color 0.3s ease;}
        .contact-link:hover {color:#3498db;}
        .pricing-section {margin-top:32px; padding-top:32px; border-top:1px solid rgba(255,255,255,0.2);}
        .pricing-item {background: rgba(255,255,255,0.1); border-radius:8px; padding:16px 20px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; transition: all 0.3s ease;}
        .pricing-item:hover {background: rgba(255,255,255,0.15);}
        .pricing-title {color:white; font-weight:600; margin-bottom:20px; font-size:1.2rem;}
        .price-tag {color:#3498db; font-weight:700;}
        .availability-badge {display:inline-flex; align-items:center; background:#27ae60; color:white; padding:6px 12px; border-radius:20px; font-size:12px; font-weight:600; margin-bottom:20px;}
        .availability-dot {width:8px; height:8px; background:white; border-radius:50%; margin-right:8px; animation:pulse-dot 2s infinite;}
        @keyframes pulse-dot {0%,100%{opacity:1;}50%{opacity:0.5;}}
        .fade-in {opacity:0; transform:translateY(20px); transition: all 0.6s ease;}
        .fade-in.visible {opacity:1; transform:translateY(0);}
      `}</style>

      <div className="container">
        {/* Section Header */}
        <div className="section-header fade-in">
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-subtitle">
            Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
          </p>
        </div>

        <div className="row g-4">
          {/* Contact Form */}
          <div className="col-lg-7 fade-in">
            <div className="contact-card">
              <h3 className="mb-4 fw-bold" style={{ color: "#2c3e50" }}>
                <FaPaperPlane className="me-2" style={{ color: "#3498db" }} /> Send Message
              </h3>

              <form action="https://formspree.io/f/xyzdzavk" method="post" onSubmit={handleFormSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Name</label>
                      <input type="text" className="form-control" name="name" required placeholder="Your full name" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" name="email" required placeholder="your.email@example.com" />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input type="text" className="form-control" name="subject" placeholder="Project inquiry, collaboration, etc." />
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" name="message" rows="6" required placeholder="Tell me about your project requirements, timeline, and budget..."></textarea>
                </div>

                <button type="submit" className="btn btn-primary-custom w-100 text-white">
                  <FaPaperPlane className="me-2" /> Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-lg-5 fade-in">
            <div className="info-card">
              <div className="availability-badge">
                <div className="availability-dot"></div> Available for new projects
              </div>

              <h3 className="fw-bold mb-4">Contact Information</h3>

              <div className="contact-info-item">
                <div className="contact-icon"><FaEnvelope /></div>
                <div>
                  <div className="fw-semibold">Email</div>
                  <a href="mailto:iamvivekrajawat@gmail.com" className="contact-link">iamvivekrajawat@gmail.com</a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon"><FaLinkedin /></div>
                <div>
                  <div className="fw-semibold">LinkedIn</div>
                  <a href="http://www.linkedin.com/in/Vivek-singh-648618315" target="_blank" className="contact-link">Professional Profile</a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon"><FaGithub /></div>
                <div>
                  <div className="fw-semibold">GitHub</div>
                  <a href="https://github.com/vi-vekrajawat" target="_blank" className="contact-link">View Repositories</a>
                </div>
              </div>

              <div className="pricing-section">
                <h4 className="pricing-title"><FaTag className="me-2" /> Starting Prices</h4>
                <div className="pricing-item"><span><FaGlobe className="me-2" />Landing Page</span><span className="price-tag">₹2,500</span></div>
                <div className="pricing-item"><span><FaDesktop className="me-2" />Web Application</span><span className="price-tag">₹8,000</span></div>
                <div className="pricing-item"><span><FaServer className="me-2" />Backend/API</span><span className="price-tag">₹5,000+</span></div>

                <div className="mt-4 p-3" style={{ background: "rgba(255,255,255,0.1)", borderRadius: "8px" }}>
                  <small><FaClock className="me-2" /> Response time: Within 24 hours</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="text-center p-4" style={{ background: "white", borderRadius: "12px", boxShadow: "0 5px 30px rgba(0,0,0,0.08)" }}>
              <h4 className="mb-3" style={{ color: "#2c3e50" }}>Ready to Start Your Project?</h4>
              <p className="text-muted mb-4">Let's discuss your requirements and create something exceptional together.</p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a href="mailto:iamvivekrajawat@gmail.com" className="btn btn-primary-custom text-white"><FaEnvelope className="me-2" />Email Me</a>
                <a href="http://www.linkedin.com/in/Vivek-singh-648618315" target="_blank" className="btn" style={{ border: "2px solid #2c3e50", color:"#2c3e50", padding:"16px 32px", borderRadius:"8px", fontWeight:"600", textDecoration:"none", transition:"all 0.3s ease" }}><FaLinkedin className="me-2" />Connect on LinkedIn</a>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Dark Mode Toggle */}
      <div className="position-fixed" style={{ top: "20px", right: "20px", zIndex: 1000 }}>
        <button className="btn btn-outline-secondary btn-sm" onClick={toggleDarkMode} style={{ borderRadius: "20px", padding: "8px 16px" }}>
          <FaMoon />
        </button>
      </div>
    </div>
  );
}
