import React from "react";
function About() {
  return (
    <div className="about-container">
  <h1>About Our Institution</h1>

  <p>
    We provide quality education with modern technology and industry-oriented
    training.
  </p>

  <div className="about-cards">
    <div className="card">
      <h3>Vision</h3>
      <p>Empowering students through innovation.</p>
    </div>

    <div className="card">
      <h3>Mission</h3>
      <p>Providing world-class learning opportunities.</p>
    </div>

    <div className="card">
      <h3>Values</h3>
      <p>Integrity, Excellence and Leadership.</p>
    </div>
  </div>
</div>
  );
}

export default About;