import React from "react";
import FAQ from "../components/FAQ";
import Hero from "../components/Hero";
import HowItWork from "../components/HowItWork";

function Home() {
  return (
    <div className="home-page">
      <div className="hero-wrap" id="get-started">
        <Hero />
      </div>
      <HowItWork />
      <section className="permission-banner">
        <div className="permission-banner__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3 5 5.6v5.6c0 4.3 2.9 7.1 7 8.8 4.1-1.7 7-4.5 7-8.8V5.6L12 3Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="m9 11.8 2 2 4-4.2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <h2>Respect the people behind every video.</h2>
          <p>
            Please download only content you created or have permission to
            save. Always respect creators’ rights and platform terms.
          </p>
        </div>
        <span className="permission-banner__spark" aria-hidden="true">
          ✳
        </span>
      </section>
      <FAQ />
    </div>
  );
}

export default Home;