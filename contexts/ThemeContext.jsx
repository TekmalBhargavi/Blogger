import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();
const LS = "bp_theme";

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const raw = localStorage.getItem(LS);
    if (raw) setTheme(raw);
  }, []);

  useEffect(() => {
    localStorage.setItem(LS, theme);
    document.body.className = theme === "dark" ? "theme-dark" : "";
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
