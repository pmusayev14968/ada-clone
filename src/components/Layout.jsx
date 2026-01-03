import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useEffect, useState } from "react";

export default function Layout() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((p) => (p === "dark" ? "light" : "dark"));

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main className="container" style={{ flex: 1, padding: "18px 0" }}>
        <div className="themeSwitch">
          <span className="themeLabel">Theme</span>

          <div
            className="switch"
            data-on={theme === "light"}
            onClick={toggleTheme}
            role="switch"
            aria-checked={theme === "light"}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") toggleTheme();
            }}
            title={theme === "dark" ? "Switch to Light" : "Switch to Dark"}
          >
            <div className="switchKnob"></div>
            <div className="switchIcon">
              <span>DARK</span>
              <span>LIGHT</span>
            </div>
          </div>
        </div>

        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
