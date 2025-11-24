import { useState } from "react";
import "../styles/Nav.scss";

import data from "../../src/sample-data.json";

function Nav({ onSetSelection }: { onSetSelection: (id: number) => void }) {
  const [theme, setTheme] = useState(
    localStorage.getItem("data-theme") ?? "system"
  );

  function setThemePreference() {
    const nextTheme =
      theme === "system" ? "dark" : theme === "dark" ? "light" : "system";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("data-theme", nextTheme);
  }

  return (
    <nav>
      <div className="nav-start">
        <a href="#" className="nav-logo">
          <img src="/assets/logomark-rainfocus.png" alt="RainFocus logo" />
        </a>
        {data.events.map((d) => (
          <div
            className="nav-item"
            key={d.id}
            onClick={() => onSetSelection(d.id)}
          >
            <img src={d.icon} alt="Event logo" />
          </div>
        ))}
        <div className="nav-item create-new-event">
          <i className="icon add-circle-outline"></i>
        </div>
      </div>

      <div className="nav-end">
        <div className="nav-item" onClick={setThemePreference}>
          {theme === "system" && <i className="icon theme-system"></i>}
          {theme === "light" && <i className="icon theme-light"></i>}
          {theme === "dark" && <i className="icon theme-dark"></i>}
        </div>
        <div className="nav-user">
          <div className="avatar">RW</div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
