import "./Hero.css";

function Hero() {
  return (
   <section className="hero">

    <div className="hero-container">

        <div className="hero-left">

        <span className="badge">
          🚀 Learn from Industry Experts
        </span>

        <h1>
          Learn Today.
          <br />
          Build Tomorrow.
        </h1>

        <p>
          MVP2 helps students become industry-ready through
          practical learning, live projects, expert mentorship,
          and placement assistance.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Explore Courses
          </button>

          <button className="secondary-btn">
            Learn More
          </button>

        </div>

        {/* Features */}

        <div className="hero-features">

          <div className="feature">
            <span>✅ Live Projects</span>
          </div>

          <div className="feature">
            <span>✅ Placement Assistance</span>
          </div>

          <div className="feature">
            <span>✅ Expert Mentors</span>
          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="hero-right">

        <img
          src="/hero.png"
          alt="Hero Illustration"
        />

           </div>

    </div>

</section>
  );
}

export default Hero;