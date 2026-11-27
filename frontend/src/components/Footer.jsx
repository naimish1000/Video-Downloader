import React from "react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer__inner">
        <a className="brand brand--footer" href="/" aria-label="ClipFetch home">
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
        <p>Made for the moments you want to keep.</p>
        <span className="footer__copyright">© 2026 ClipFetch</span>
      </div>
      <div className="page-shell footer__note">
        Only save content you own or have permission to download. ClipFetch is
        not affiliated with Facebook.
      </div>
    </footer>
  );
}

export default Footer;