
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FacebookVideoPlayer from "./components/FacebookVideoPlayer";

// Pages
import Home from "./pages/Home";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Website Navigation */}
        <Navbar />

        {/* Main Website Pages */}
        <main>
          <Routes>

            {/* Homepage */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* About Page */}
            <Route
              path="/about"
              element={
                <div className="simple-page">
                  <h1>About ClipFetch</h1>
                  <p>
                    ClipFetch provides simple and convenient
                    video tools for authorized content.
                  </p>
                </div>
              }
            />

            {/* Contact Page */}
            <Route
              path="/contact"
              element={
                <div className="simple-page">
                  <h1>Contact Us</h1>
                  <p>
                    Get in touch with the ClipFetch team.
                  </p>
                </div>
              }
            />

            {/* Privacy Policy */}
            <Route
              path="/privacy"
              element={
                <div className="simple-page">
                  <h1>Privacy Policy</h1>
                  <p>
                    Learn how ClipFetch handles user data
                    and protects your privacy.
                  </p>
                </div>
              }
            />

            {/* 404 Page */}
            <Route
              path="*"
              element={
                <div className="simple-page">
                  <h1>404 - Page Not Found</h1>
                  <p>The page you are looking for does not exist.</p>
                </div>
              }
            />

          </Routes>
        </main>

        {/* Website Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
