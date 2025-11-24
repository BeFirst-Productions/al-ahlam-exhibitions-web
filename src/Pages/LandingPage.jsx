import React from "react";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="hero-wrapper">
      <div className="hero-content">
        <p className="subheading">30 COUNTRIES PAVILIONS</p>

        <h1 className="heading">
          LEASING <br /> OPPORTUNITIES
        </h1>

        <p className="description">
          At Americas Pavilion Global Village – Dubai
        </p>

        <button className="cta-btn">
          Explore Advantages <span>➜</span>
        </button>
      </div>

      {/* Background Main Structure */}
      <img
        src="/mnt/data/9ebc647d-8f09-40eb-8dbd-197b4bdfdc0e.png"
        alt="background"
        className="hero-background"
      />

      {/* Floating Images */}
      <div className="floating-img img-1">
        <img src="/mnt/data/9ebc647d-8f09-40eb-8dbd-197b4bdfdc0e.png" alt="" />
      </div>

      <div className="floating-img img-2">
        <img src="/mnt/data/9ebc647d-8f09-40eb-8dbd-197b4bdfdc0e.png" alt="" />
      </div>

      <div className="floating-img img-3">
        <img src="/mnt/data/9ebc647d-8f09-40eb-8dbd-197b4bdfdc0e.png" alt="" />
      </div>

      <div className="floating-img img-4">
        <img src="/mnt/data/9ebc647d-8f09-40eb-8dbd-197b4bdfdc0e.png" alt="" />
      </div>
    </div>
  );
}
