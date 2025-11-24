import React from "react";
import "./ShopLayout.css";

export default function ShopLayout() {
  return (
    <div className="layout-wrapper">

      <div className="layout-header">
        <h1 className="layout-title">Shop Layout</h1>
        <p className="layout-desc">
          Dubai Global Village is a premier cultural and entertainment destination in Dubai,
          <br />
          offering a unique blend of world cultures, shopping, and entertainment.
        </p>
        <div className="layout-line"></div>
      </div>

      <div className="layout-box">
        <img
          src="/assets/images/expo/plan.png"
          alt="Shop Layout"
        />
      </div>

    </div>
  );
}
