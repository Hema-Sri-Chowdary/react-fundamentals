
import { useState, createContext, useContext } from "react";

// Create context
const ThemeContext = createContext();

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="theme-header">
      <h2>My App</h2>

      <button onClick={toggleTheme}>
        {theme === "light" ? "Switch to Dark" : "Switch to Light"}
      </button>
    </div>
  );
}

function Content() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="theme-content">
      <h2>Welcome!</h2>

      <p>
        This content also changes colour when the theme is toggled.
      </p>

      <p>Current Theme: {theme}</p>
    </div>
  );
}

function ThemeSwitcher() {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`theme-app ${theme}`}>
        <Header />
        <Content />
      </div>
    </ThemeContext.Provider>
  );
}

export default ThemeSwitcher;
