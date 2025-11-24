import React from "react";
import "./StatsSection.css";

export default function StatsSection() {
  return (
    <div className="stats-wrapper">

      {/* Card 1 */}
      <div className="stats-card gradient-bg">
        <h1 className="stats-number">30</h1>
        <h3 className="stats-title">COUNTRIES<br/>PAVILIONS</h3>
        <p className="stats-sub">Arts and Craft</p>
      </div>

      {/* Card 2 */}
      <div className="stats-card gradient-bg">
        <h1 className="stats-number">11 <span className="million">Million</span></h1>
        <h3 className="stats-title">VISITORS</h3>
        <p className="stats-sub">Each season</p>
      </div>

      {/* Card 3 */}
      <div className="stats-card">
        <button className="cta-dark">You want one?</button>
      </div>

    </div>
  );
}
