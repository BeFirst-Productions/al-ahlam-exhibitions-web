import React from "react";
import "./LandingPage.css";

export default function HeroSection() {
  return (
    <div className="hero-wrapper">

      {/* Background Image */}
      <div className="hero-bg"></div>

      {/* CONTENT LEFT */}
      <div className="hero-left">
        <p className="hero-subtitle">30 COUNTRIES PAVILIONS</p>

        <h1 className="hero-title">
          LEASING <br /> OPPORTUNITIES
        </h1>

        <p className="hero-desc">
          At Americas Pavilion Global Village – Dubai
        </p>

        <button className="hero-btn">
          Explore Advantages <span>➜</span>
        </button>
      </div>

      {/* FLOATING IMAGES RIGHT */}
     <div className="hero-right">

        <div className="float-img img1">
          <img src="/assets/images/expo/01.jpg" alt="placeholder" />
        </div>

        <div className="float-img img2">
          <img src="/assets/images/expo/02.jpg" alt="placeholder" />
        </div>

        <div className="float-img img3">
          <img src="/assets/images/expo/03.jpg" alt="placeholder" />
        </div>

        <div className="float-img img4">
          <img src="/assets/images/expo/01.jpg" alt="placeholder" />
        </div>

      </div>
    </div>
  );
}
