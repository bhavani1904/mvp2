import "./Courses.css";
import {
  FaPython,
  FaJava,
  FaBrain,
  FaDatabase,
  FaCode
} from "react-icons/fa";

function Courses() {
  return (
    <section className="courses">

      <div className="courses-header">
        <h2>Our Popular Courses</h2>

        <p>
          Learn the most in-demand technologies with hands-on projects,
          expert mentorship, and placement assistance.
        </p>
      </div>

      <div className="course-container">

        {/* Python */}
        <div className="course-card">
          <FaPython className="course-icon" />

          <h3>Python Full Stack</h3>

          <p>
            HTML, CSS, JavaScript, React, Python,
            Django & MySQL.
          </p>

          <button>View Details →</button>
        </div>

        {/* Java */}
        <div className="course-card">
          <FaJava className="course-icon" />

          <h3>Java Full Stack</h3>

          <p>
            HTML, CSS, JavaScript, React,
            Java, Spring Boot & MySQL.
          </p>

          <button>View Details →</button>
        </div>

        {/* Data Analytics */}
        <div className="course-card">
          <FaDatabase className="course-icon" />

          <h3>Data Analytics</h3>

          <p>
            Excel, SQL, Python,
            Power BI & Tableau.
          </p>

          <button>View Details →</button>
        </div>

        {/* AI & ML */}
        <div className="course-card">
          <FaBrain className="course-icon" />

          <h3>AI & Machine Learning</h3>

          <p>
            Python, Machine Learning,
            Deep Learning & AI Projects.
          </p>

          <button>View Details →</button>
        </div>

        {/* DSA */}
        <div className="course-card">
          <FaCode className="course-icon" />

          <h3>DSA</h3>

          <p>
            Arrays, Trees, Graphs,
            Problem Solving & Interview Prep.
          </p>

          <button>View Details →</button>
        </div>

      </div>

    </section>
  );
}

export default Courses;