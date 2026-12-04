import React from "react";
import "./header.css";
const Header = () => {
  return (
    <header>
      <div className="container">
        <div className="logo">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M3 8L7 4L13 8L7 12L3 8Z" fill="#111"></path>
          </svg>
          <span>Catalyst</span>
        </div>

        <nav>
          <ul>
            <li>
              <a href="">Performance</a>
            </li>
            <li>
              <a href="">Features</a>
            </li>
            <li>
              <a href="">Pricing</a>
            </li>
            <li>
              <a href="">FAQ</a>
            </li>
          </ul>
        </nav>
        <div className="buttons">
          <div className="left">Log In</div>
          <div className="right">Start Free</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
