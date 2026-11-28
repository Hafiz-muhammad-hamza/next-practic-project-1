import React from 'react';

const page = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About <span>Us</span></h1>
        <p>Welcome to our website! We are passionate about creating amazing digital experiences.</p>
      </section>
      <section className="about-container">

        <div className="about-image">
          <div className="image-box">🚀</div>
        </div>

        <div className="about-content">
          <h2>Who <span>We Are?</span></h2>
          <p> We are a creative team dedicated to building modern, beautiful and user-friendly websites. Our goal is to turn ideas into reality through technology, creativity and innovation.</p>
          <button>Explore More →</button>
        </div>
      </section>

      <section className="about-cards">
        <div className="about-card">
          <h2>🎯 Our Mission</h2>
          <p>Our mission is to provide quality digital solutions and create a better online experience. </p>
        </div>

        <div className="about-card">
          <h2>👁️ Our Vision</h2>
          <p> Our vision is to become a trusted name through creativity, innovation and hard work. </p>
        </div>

        <div className="about-card">
          <h2>💡 Our Values</h2>
          <p> We believe in honesty, teamwork, learning and delivering the best results.</p>
        </div>
      </section>
    </div>
  );
};

export default page;