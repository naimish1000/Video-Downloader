import { useState } from "react";

function isFacebookLink(url) {
  return /(facebook\.com|fb\.watch)\//i.test(url);
}

export default function FacebookVideoPlayer() {
  const [link, setLink] = useState("");

  const cleanLink = link.trim();
  const valid = isFacebookLink(cleanLink);

  const embedUrl = valid
    ? "https://www.facebook.com/plugins/video.php?href=" +
      encodeURIComponent(cleanLink) +
      "&show_text=false&width=560&height=315"
    : "";

  return (
    <div>
      <input
        type="text"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder="Paste Facebook video link"
        style={{ width: "100%", padding: 8 }}
      />

      {cleanLink && !valid && (
        <p style={{ color: "red" }}>This doesn't look like a Facebook video link.</p>
      )}

      {valid && (
        <>
          <iframe
            src={embedUrl}
            width="560"
            height="315"
            style={{ border: "none", overflow: "hidden", marginTop: 12 }}
            scrolling="no"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            title="Facebook video"
          />
          <p>
            Video not loading?{" "}
            <a href={cleanLink} target="_blank" rel="noreferrer">
              Open on Facebook
            </a>
          </p>
        </>
      )}
    </div>
  );
}