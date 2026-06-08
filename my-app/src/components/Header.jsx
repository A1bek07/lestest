import React from "react";
import pizza from "../../src/image/pizzashop.svg";

function Header() {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <img src={pizza} alt="" />
        </div>
      </div>
    </header>
  );
}

export default Header;
