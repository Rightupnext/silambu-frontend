import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import BottomTabBar from "./BottomTabBar";

export default function BottomTabBarWrapper() {
  const location = useLocation();
  const [show, setShow] = useState(true);

  useEffect(() => {
    // ✅ Only run scroll logic on Home page
    if (location.pathname === "/") {
      const handleScroll = () => {
        // ✅ Show bottom bar only after scrolling past 1 full viewport height
        setShow(window.scrollY > window.innerHeight * 0.2);
      };

      handleScroll(); // run on mount
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      // ✅ Always show on other pages
      setShow(true);
    }
  }, [location]);

  return (
    <div
      className={`fixed bottom-0 left-0 w-full z-[9999] transition-transform duration-500 lg:hidden
      ${show ? "translate-y-0" : "translate-y-full"}
    `}
    >
      <BottomTabBar />
    </div>
  );
}
