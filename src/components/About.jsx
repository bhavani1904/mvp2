import "./About.css";
import { FaLaptopCode, FaUserGraduate, FaChalkboardTeacher } from "react-icons/fa";

function About() {
  return (
    <section className="about">

      <div className="about-header">

        <h2>About MVP2</h2>

        <p>
          At MVP2, we believe learning should be practical, engaging,
          and career-focused. Our mission is to help students develop
          industry-ready skills through expert guidance and real-world projects.
        </p>

      </div>

      <div className="about-cards">

        <div className="about-card">

          <FaLaptopCode className="about-icon" />

          <h3>Hands-on Learning</h3>

          <p>
            Learn by building real-world projects that strengthen your
            practical skills and confidence.
          </p>

        </div>

        <div className="about-card">

          <FaUserGraduate className="about-icon" />

          <h3>Career Focused</h3>

          <p>
            Industry-oriented courses designed to prepare you for
            internships, placements, and future careers.
          </p>

        </div>

        <div className="about-card">

          <FaChalkboardTeacher className="about-icon" />

          <h3>Expert Mentors</h3>

          <p>
            Learn directly from experienced professionals who guide you
            throughout your learning journey.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;