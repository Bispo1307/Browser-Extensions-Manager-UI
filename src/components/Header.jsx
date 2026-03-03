import { useState, useEffect } from "react";

import logoLight from "../assets/images/logo-light.svg";
import logoDark from "../assets/images/logo-dark.svg";
import iconMoon from "../assets/images/icon-moon.svg";
import iconSun from "../assets/images/icon-sun.svg";

export const Header = () => {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const toggleTheme = () => {
    setDark((prev) => !prev);
  };

  return (
    <header className="w-full h-auto py-3 px-3.5 lg:px-5 flex items-center justify-between rounded-xl lg:rounded-2xl shadow-md bg-neutral-0 dark:bg-neutral-800">
      <img src={dark ? logoDark : logoLight} alt="Logo" />
      <button
        onClick={toggleTheme}
        className="w-12 h-12 flex items-center justify-center cursor-pointer rounded-xl transition bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-400 dark:hover:bg-neutral-600 focus:border-3 focus:border-red-400"
      >
        <img src={dark ? iconSun : iconMoon} alt="Icon Sun" />
      </button>
    </header>
  );
};
