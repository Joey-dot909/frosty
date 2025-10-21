import React from 'react';
import "../components/Hero.css";

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Taste the Tradition – Ofada & More</h1>
        <p>Authentic Nigerian flavors, served fresh every day.</p>
        <div className="hero-buttons">
          <button>View Menu</button>
          <button>Order Now</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
