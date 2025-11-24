import React, { useEffect, useState } from "react";

export default function useTheme() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode") === "true";
    setDarkMode(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  const toggle=()=>{
    const updated = !darkMode;
    setDarkMode(updated);
    localStorage.setItem("darkMode",updated);
    document.documentElement.classList.toggle("dark",updated);
  };

  return {darkMode,toggleDarkMode : toggle};
}
