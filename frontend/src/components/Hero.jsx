import React, { useState } from "react";
import { prepareVideoDownload } from "../services/api";
const FACEBOOK_HOSTS = ["facebook.com", "fb.watch", "fb.com"];

function isFacebookUrl(value) {
  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    return (
      url.protocol === "https:" &&
      FACEBOOK_HOSTS.some(
        (host) => hostname === host || hostname.endsWith(`.${host}`),
      )
    );
  } catch {
    return false;
  }
}

function Hero() {
  const [videoUrl, setVideoUrl] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [video, setVideo] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isFacebookUrl(videoUrl.trim())) {
      setVideo(null);
      setIsError(true);
      setMessage("Enter a valid Facebook video link to continue.");
      return;
    }

    setIsLoading(true);
    setVideo(null);
    setIsError(false);
    setMessage("Preparing your video...");

    try {
      const result = await prepareVideoDownload(videoUrl.trim());
      setVideo(result);
      setMessage(
        result.title
          ? `"${result.title}" is ready.`
          : "Your video is ready.",
      );
    } catch (error) {
      setIsError(true);
      setMessage(
        error.message === "Failed to fetch"
          ? "Could not reach the video service. Check that the backend is running and try again."
          : error.message || "Could not prepare the video.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handlePaste() {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setVideoUrl(clipboardText.trim());
      setVideo(null);
      setIsError(false);
      setMessage("");
    } catch {
      setIsError(true);
      setMessage("Clipboard access is unavailable. Paste your link in the box.");
    }
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__copy">
          <div className="eyebrow">
            <span className="eyebrow__dot" />
            A simpler way to save
          </div>
          <h1 id="hero-title">
            Watch video <span>offline</span>
          </h1>
          <p className="hero__description">
            Keep the moments you love close by. Paste a Facebook video link to
            get started.
          </p>
        </div>

        <div className="download-card">
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="video-url">Facebook video link</label>
            <div className="url-field">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="url-field__icon"
                fill="none"
              >
                <path
                  d="M10 13.5a4 4 0 0 0 5.66 0l3-3A4 4 0 0 0 13 4.84l-1.72 1.72M14 10.5a4 4 0 0 0-5.66 0l-3 3A4 4 0 0 0 11 19.16l1.72-1.72"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                id="video-url"
                type="url"
                inputMode="url"
                autoComplete="url"
                placeholder="https://www.facebook.com/..."
                value={videoUrl}
                onChange={(event) => {
                  setVideoUrl(event.target.value);
                  setVideo(null);
                  setIsError(false);
                  setMessage("");
                }}
                aria-describedby={message ? "form-message" : "form-hint"}
              />
              <button
                className="paste-button"
                type="button"
                onClick={handlePaste}
              >
                Paste link
              </button>
            </div>
            <button className="download-button" type="submit" disabled={isLoading}>
              {isLoading ? "Preparing..." : "Get video"}
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="button-arrow"
              >
                <path
                  d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <p
              id={message ? "form-message" : "form-hint"}
              className={`form-message${message ? " form-message--visible" : ""}${isError ? " form-message--error" : ""}`}
              role={message ? (isError ? "alert" : "status") : undefined}
              aria-live={message ? "polite" : undefined}
            >
              {message || "For public videos you have permission to save."}
            </p>
          </form>
          {video && (
            <div className="video-result">
              <h2>{video.title || "Your video"}</h2>
              <video
                className="video-result__player"
                src={video.preview_url}
                controls
                playsInline
                preload="metadata"
                onError={() => {
                  setIsError(true);
                  setMessage(
                    "The video preview could not be loaded. You can still try the download button.",
                  );
                }}
              >
                Your browser does not support video playback.
              </video>
            </div>
          )}
        </div>

        <div className="hero__trust">
          <span className="trust-item">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="m5 10 3.2 3.2L15.5 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            No account needed
          </span>
          <span className="trust-separator" />
          <span className="trust-item">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 2.8 4 5v4.8c0 3.7 2.5 6.1 6 7.4 3.5-1.3 6-3.7 6-7.4V5l-6-2.2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="m7.5 9.8 1.7 1.7 3.5-3.6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Your link stays yours
          </span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
