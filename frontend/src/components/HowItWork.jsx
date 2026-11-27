import React from "react";

const steps = [
  {
    number: "01",
    title: "Find your video",
    description: "Copy the link to a public Facebook video you can access.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8.5 12.5a4 4 0 0 0 5.66 0l3-3A4 4 0 0 0 11.5 3.84L9.78 5.56M15.5 11.5a4 4 0 0 0-5.66 0l-3 3A4 4 0 0 0 12.5 20.16l1.72-1.72"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Paste it here",
    description: "Add the video link above and let ClipFetch check the URL.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 5H6.5A1.5 1.5 0 0 0 5 6.5v12A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-12A1.5 1.5 0 0 0 17.5 5H15M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m-6 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 7h6m-6 4h6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Keep it close",
    description:
      "When processing is available, save a permitted video to your device.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3.5v11m0 0 4-4m-4 4-4-4M5 16v2.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V16"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function HowItWork() {
  return (
    <section className="steps-section" id="how-it-works">
      <div className="section-heading">
        <span className="section-kicker">JUST THREE STEPS</span>
        <h2>Simple from the start.</h2>
        <p>No complicated setup. Just your link and a few seconds.</p>
      </div>
      <div className="steps-grid">
        {steps.map((step) => (
          <article className="step-card" key={step.number}>
            <div className="step-card__top">
              <span className="step-icon">{step.icon}</span>
              <span className="step-number">{step.number}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HowItWork;