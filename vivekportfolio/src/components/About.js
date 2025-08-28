import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function About() {
  const skills = [
    { name: "JavaScript", img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
    { name: "Java (Core)", img: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg" },
    { name: "React.js", img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
    { name: "Node.js", img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg" },
    { name: "Express.js", img: "https://ourcodeworld.com/public-media/articles/articleocw-57e57b89889ad.png" },
    { name: "MongoDB", img: "https://daxg39y63pxwu.cloudfront.net/images/blog/mongodb-projects-ideas/Mongodb_projects_for_beginners.webp" },
    { name: "MySQL", img: "https://upload.wikimedia.org/wikipedia/en/d/dd/MySQL_logo.svg" },
    { name: "Figma", img: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg" },
    { name: "JWT & Auth", img: "https://jwt.io/img/pic_logo.svg" },
    { name: "Bootstrap", img: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Bootstrap_logo.svg" },
    { name: "HTML", img:"https://img.freepik.com/free-photo/programming-background-collage_23-2149901781.jpg?semt=ais_hybrid&w=740&q=80" },
    { name: "CSS", img:"https://png.pngtree.com/thumb_back/fh260/background/20230526/pngtree-css-vector-letter-on-black-background-image_2632807.jpg" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const updateSkill = (index) => {
    setCurrentIndex((index + skills.length) % skills.length);
  };

  const prevSkill = () => updateSkill(currentIndex - 1);
  const nextSkill = () => updateSkill(currentIndex + 1);
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={darkMode ? "dark-theme" : ""} style={{ transition: "background 0.3s, color 0.3s" }}>
      <style>{`
        body, html { margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        body.dark-theme { background: #0d1117; color: #e6edf3; }
        h2.section-title {
          font-size: 2.2rem;
          font-weight: 700;
          background: linear-gradient(90deg, #007bff, #00d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }
        #about p { max-width: 750px; margin: auto; font-size: 1.05rem; line-height: 1.7; }
        .skill-slider { max-width: 520px; margin: auto; text-align: center; position: relative; }
        .skill-slider img { width: 100%; max-height: 300px; object-fit: contain; border-radius: 16px; background: #fff; padding: 12px; box-shadow: 0 6px 20px rgba(0,0,0,0.15); transition: transform 0.4s ease; }
        .skill-slider img:hover { transform: translateY(-5px) scale(1.02); }
        .skill-name { font-size: 1.4rem; font-weight: bold; margin-top: 15px; }
        .slider-btn {
          position: absolute;
          top: 40%;
          transform: translateY(-50%);
          background: rgba(0,0,0,0.6);
          color: white;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.3s;
        }
        .slider-btn:hover { background: #007bff; }
        .slider-btn.left { left: -50px; }
        .slider-btn.right { right: -50px; }
        .card { background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(10px); border-radius: 16px; border: 1px solid rgba(255,255,255,0.15); transition: transform 0.3s ease, box-shadow 0.3s ease; color: inherit; }
        .dark-theme .card { background: #1e1e1e !important; color: #fff !important; }
        .card:hover { transform: translateY(-5px); box-shadow: 0 12px 25px rgba(0,0,0,0.15); }
        li { padding: 6px 0; transition: all 0.3s ease; }
        li:hover { transform: translateY(-3px) scale(1.01); }
        p:hover { transform: translateY(-3px) scale(1.01); }
        .theme-toggle { position: fixed; top: 15px; right: 15px; background: #007bff; border: none; color: white; padding: 8px 12px; border-radius: 5px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.2); z-index: 1000; }
      `}</style>

      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? "☀️" : "🌙"}
      </button>

      <main className="py-5">
        <div className="container">
          <section id="about" className="mb-5 text-center">
            <h2 className="section-title">About Me</h2>
            <p>Hi — I'm <strong>Vivek</strong>. I’ve been building web apps and tools using MERN, Java, and SQL. I focus on practical, maintainable solutions: layered architecture, secure authentication, and intuitive UI. I enjoy turning complex problems into simple, reliable products.</p>
          </section>

          {/* Core Skills Slider */}
          <div className="skill-slider mb-5">
            <button className="slider-btn left" onClick={prevSkill}>&#8592;</button>
            <div>
              <img src={skills[currentIndex].img} alt={skills[currentIndex].name} />
              <div className="skill-name">{skills[currentIndex].name}</div>
            </div>
            <button className="slider-btn right" onClick={nextSkill}>&#8594;</button>
          </div>

          {/* Quick Facts */}
          <div className="card shadow-sm p-4 mt-4">
            <h6 className="fw-bold mb-3">Quick Facts</h6>
            <ul className="list-unstyled mb-0">
              <li><strong>Experience:</strong> Projects in MERN, Java Swing, and full-stack systems</li>
              <li><strong>Preferred Work:</strong> Web apps, dashboards, booking systems, assignment portals</li>
              <li><strong>Availability:</strong> Open for freelancing</li>
              <li><strong>Goal:</strong> Short-term freelancing → scale to startup</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
