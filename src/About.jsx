import React from "react";
import { Link } from "react-router-dom";

import modernLibrary from "./assets/modernlibrary.jpg";
import systems from "./assets/systems.jpg";

function About() {
  return (
    <>
      {/* ---- Inline CSS inside the component ---- */}
      <style>{`
        .about-page {
          color: #000 !important;
          padding: 20px;
          line-height: 1.6;
          font-family: Arial, sans-serif;
        }

        .about-page h1,
        .about-page h2,
        .about-page h3,
        .about-page p,
        .about-page a,
        .about-page span,
        .about-page strong {
          color: #000 !important;
        }

        .about-page img {
          width: 60%;
          max-height: 250px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 20px;
          display: block;
          margin-left: auto;
          margin-right: auto;
        }

        .about-page a {
          text-decoration: none;
          font-weight: bold;
        }

        .about-page a:hover {
          text-decoration: underline;
        }
      `}</style>

      {/* ---- Page Content ---- */}
      <div className="about-page">
        <h1>About Our LMS</h1>

        <div style={{ textAlign: "center" }}>
          <img src={modernLibrary} alt="Modern Library" />
        </div>

        <p>
          This Learning Management System (LMS) helps students and teachers
          connect, share resources, and manage learning efficiently. It provides
          a centralized platform to access study materials, collaborate on
          assignments, and track progress seamlessly.
        </p>

        <h2>📚 Library</h2>
        <div style={{ textAlign: "center" }}>
          <img src={systems} alt="Library Systems" />
        </div>

        <p>
          Our LMS integrates a <strong>digital library</strong> that gives
          students access to a wide range of resources including textbooks,
          journals, e-books, and reference materials.
        </p>

        <h2>📝 Research Papers</h2>
        <p>
          For higher education and advanced studies, our LMS provides access to
          <strong> research papers</strong> across multiple disciplines.
        </p>

        <p style={{ marginTop: "20px" }}>
          Overall, our LMS is a <strong>complete academic ecosystem</strong> that
          supports education, research, and collaboration.
        </p>

        <Link to="/home" style={{ display: "inline-block", marginTop: "20px" }}>
          ⬅ Back to Home
        </Link>
      </div>
    </>
  );
}

export default About;