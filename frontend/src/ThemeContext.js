import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkTheme, setDarkTheme] = useState(true);

  const toggleTheme = () => setDarkTheme(prev => !prev);

  // Update body background color dynamically
  useEffect(() => {
    document.body.style.backgroundColor = darkTheme ? "#121212" : "#ffffff";
    document.body.style.color = darkTheme ? "#f1f1f1" : "#121212";
  }, [darkTheme]);

  return (
    <ThemeContext.Provider value={{ darkTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
