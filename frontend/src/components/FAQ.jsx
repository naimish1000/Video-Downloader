import React from "react";

const questions = [
  {
    question: "How do I use ClipFetch?",
    answer:
      "Copy the link to a public Facebook video, paste it into the box above, and submit it. Private or access-restricted videos are not supported.",
  },
  {
    question: "Can I save any Facebook video?",
    answer:
      "Only save videos that are public and that you own or have permission to download. Private videos and content protected by access restrictions are not supported.",
  },
  {
    question: "Is ClipFetch part of Facebook?",
    answer:
      "No. ClipFetch is an independent project and is not affiliated with, endorsed by, or sponsored by Facebook or Meta.",
  },
];

function FAQ() {
  return (
    <section className="faq-section" id="faq">
      <div className="faq-intro">
        <span className="section-kicker">GOOD TO KNOW</span>
        <h2>A few quick answers.</h2>
        <p>Have another question? We’re always happy to help.</p>
        <a href="/contact" className="faq-contact">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>
              {question}
              <span className="faq-toggle" aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQ;