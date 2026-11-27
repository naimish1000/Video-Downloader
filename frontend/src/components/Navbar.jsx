import React from "react";

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="ClipFetch home">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M7.5 5.5v13l11-6.5-11-6.5Z"
                fill="currentColor"
                stroke="currentColor"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>clipfetch</span>
        </a>
        <div className="navbar__links">
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQ</a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;