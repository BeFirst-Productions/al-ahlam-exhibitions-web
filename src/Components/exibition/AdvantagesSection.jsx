import React from "react";
import "./AdvantagesSection.css";

export default function AdvantagesSection() {
  return (
    <div className="adv-wrapper">

      {/* LEFT SIDE CONTENT */}
      <div className="adv-left">
        <h1 className="adv-heading">ADVANTAGES</h1>

        <div className="adv-card">

          {/* LOCATION SECTION */}
          <div className="section">
            <div className="section-title">LOCATION</div>
            <ul>
              <li>Near the stage and Fireworks Arena</li>
              <li>Two-side facade</li>
              <li>Three entrances from different passages</li>
              <li>Guides at two entrances</li>
            </ul>
          </div>

          {/* FEATURES SECTION */}
          <div className="section">
            <div className="section-title">FEATURES</div>
            <ul>
              <li>Product diversity</li>
              <li>Various shop sizes</li>
              <li>Spacious passageways</li>
              <li>Well-designed heritage theme</li>
              <li>World-class dance performances</li>
            </ul>
          </div>

        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="adv-right">
        <img
          src="/assets/images/expo/expo01.jpg"
          alt="Advantages"
        />
      </div>

    </div>
  );
}
