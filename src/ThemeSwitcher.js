import React, { useContext } from "react";
import ThemeContext from "./ThemeContext";

export const ThemeSwitcher = () => {
  const { setLightTheme, setDarkTheme } = useContext(ThemeContext);

  return (
    <div style={{ marginBottom: "16px" }}>
      <button onClick={setLightTheme}>Light Theme</button>
      <button onClick={setDarkTheme} style={{ marginLeft: "8px" }}>
        Dark Theme
      </button>
    </div>
  );
};

export default ThemeSwitcher;
