import React from "react";
import { FaCheck } from "react-icons/fa";
import { BsCurrencyDollar } from "react-icons/bs";
const BoxStart = ({product}) => {
  return (
    <div className="pricing-card">
      <div className="name">{product.title}</div>
      <p>{product.description.slice(0, 50)}...</p>
      <div className="money">
        <BsCurrencyDollar className="icon" />
        <span>{product.price}</span>
      </div>
      <p>per seat / month</p>
      <p className="feature">$264 billed annually</p>
      <button>
        <a href="">Get Started</a>
      </button>
      <ul>
        <li>
          <FaCheck className="icon" />
          Up to 5 team members
        </li>
        <li>
          <FaCheck className="icon" />1 billion events / month
        </li>
        <li>
          <FaCheck className="icon" />
          7-day data retention
        </li>
        <li>
          <FaCheck className="icon" />
          Community support
        </li>
      </ul>
    </div>
  );
};

export default BoxStart;
