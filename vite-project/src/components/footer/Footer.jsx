import React from 'react'
import "./footer.css";
const Footer = () => {
  return (
    <>
    
     <footer>
      <div className="container">
        <div className="up">
          <div className="title">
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
            <p>
              The analytics platform built for speed. Sub-second queries,
              real-time pipelines, and infinite scale.
            </p>
          </div>
          <div className="nav">
            <h5>RESOURCES</h5>
            <ul>
              <li><a href="">Documentation</a></li>
              <li><a href="">API Reference</a></li>
              <li><a href="">Blog</a></li>
              <li><a href="">Changelog</a></li>
              <li><a href="">Status Page</a></li>
            </ul>
          </div>
          <div className="nav">
            <h5>SUPPORT</h5>
            <ul>
              <li><a href="">Documentation</a></li>
              <li><a href="">API Reference</a></li>
              <li><a href="">Blog</a></li>
              <li><a href="">Changelog</a></li>
              <li><a href="">Status Page</a></li>
            </ul>
          </div>
          <div className="nav">
            <h5>CONNECT</h5>
            <ul>
              <li><a href="">Documentation</a></li>
              <li><a href="">API Reference</a></li>
              <li><a href="">Blog</a></li>
              <li><a href="">Changelog</a></li>
              <li><a href="">Status Page</a></li>
            </ul>
          </div>
        </div>
        <div className="down">
          <div className="temp">
            <p>
              © 2026 Catalyst Inc. All rights reserved.
              <a href="">TemplateMo</a>
            </p>
          </div>
          <ul>
            <li><a href="">Privacy</a></li>
            <li><a href="">Terms</a></li>
            <li><a href="">Cookies</a></li>
          </ul>
        </div>
      </div>
    </footer>
    
    
    
    
    
    </>
  )
}

export default Footer