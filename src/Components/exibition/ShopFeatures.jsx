import React from "react";
import "./ShopFeatures.css";

export default function ShopFeatures() {
  return (
    <div className="shop-wrapper">

      {/* LEFT IMAGE */}
      <div className="shop-left">
        <img
          src="/assets/images/expo/shop.jpg"
          alt="Shop Features"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="shop-right">
        <h1 className="shop-title">SHOP <br /> FEATURES</h1>

        <ul className="shop-list">
          <li>Various shop sizes</li>
          <li>Spacious passageways</li>
          <li>Well-designed heritage theme</li>
          <li>Ambiance lighting</li>
          <li>Various cultural shows</li>
        </ul>
      </div>

    </div>
  );
}
