import React, { useEffect, useState } from "react";
import "./Hero.css";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="hero-section">
      {/* Video Background */}
      <div className="video-container">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/vdio/hero.mp4" type="video/mp4" />
          <source src="/hero-video.webm" type="video/webm" />
          Your browser doesn't support video.
        </video>
        <div className="video-overlay"></div>
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="container h-100">
          <div className="row align-items-center h-100">
            <div className="col-lg-6 col-md-8">
              <div className={`hero-text ${isVisible ? "animate" : ""}`}>
                <span className="hero-subtitle">Welcome to Amma Coffee Works</span>

                <h1 className="hero-title">
                  Premium <span className="text-green">Organic</span> Products
                </h1>

                <p className="hero-description">
                  Discover the finest coffee and organic products sourced directly 
                  from sustainable farms. Pure, natural, and delicious.
                </p>

                <div className="hero-buttons">
                  <a href="/shop" className="btn btn-primary btn-lg me-3">
                    Shop Now
                  </a>
                  <a href="/about" className="btn btn-outline-light btn-lg">
                    Learn More
                  </a>
                </div>

                {/* Stats */}
                <div className="hero-stats mt-4">
                  <div className="stat-item">
                    <span className="stat-number">500+</span>
                    <span>Products</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">98%</span>
                    <span>Organic</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">24/7</span>
                    <span>Support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-circle"></div>
      </div>
    </section>
  );
};

export default Hero;
