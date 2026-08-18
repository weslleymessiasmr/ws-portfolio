import { useCallback, useEffect, useState } from "react";
import profileData from "../models/profileData.js";

const BREAKPOINT = 860;

export function useNavbar() {
  const [isNarrow, setIsNarrow] = useState(() => window.innerWidth < BREAKPOINT);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      const narrow = window.innerWidth < BREAKPOINT;
      setIsNarrow(narrow);
      if (!narrow) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return {
    links: profileData.nav,
    isNarrow,
    menuOpen,
    toggleMenu: useCallback(() => setMenuOpen(o => !o), []),
    closeMenu: useCallback(() => setMenuOpen(false), [])
  };
}

export default useNavbar;
