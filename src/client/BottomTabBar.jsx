import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaSearch, FaStore, FaShoppingCart } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";
import { useSelector } from "react-redux";
import { Badge } from "antd";
import { token } from "../auth";
import { IoShirtSharp } from "react-icons/io5";
export default function BottomTabBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [active, setActive] = useState(
    location.pathname === "/" ? "home" : location.pathname.replace("/", "")
  );

  // Update active tab when route changes
  useEffect(() => {
    setActive(location.pathname === "/" ? "home" : location.pathname.replace("/", ""));
  }, [location]);

  const user = token.get();

  const handleLogout = () => {
    localStorage.removeItem("silambarasan-token");
    localStorage.removeItem("silambarasan-user");
    navigate("/login");
  };

  const cartItems = useSelector((state) => state.cart.items);
  const distinctCount = cartItems.length;

  const tabs = [
    { id: "home", label: "Home", icon: <FaHome />, path: "/" },
    { id: "search", label: "Search", icon: <FaSearch />, path: "/search" },
    { id: "store", label: "Store", icon: <FaStore />, path: "/collections" },
    {
      id: "cart",
      label: "Cart",
      icon: (
        <div className="relative flex items-center justify-center">
          <Badge
            count={distinctCount}
            offset={[6, -2]}
            style={{ fontSize: "12px", height: "20px", minWidth: "20px", lineHeight: "20px" }}
          >
            <FaShoppingCart
              size={22}
              color={active === "cart" ? "#C97A9F" : "#4B5563"}
            />
          </Badge>
        </div>
      ),
      path: "/cart",
    },
    {
      id: "logout",
      label: user ? "Logout" : "Login",
      icon: <IoMdLogOut className="text-red-600 animate-bounce" />,
      onClick: user ? handleLogout : () => navigate("/login"),
      path: null, // handled via onClick
    },
  ];

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2
        bg-white/20 backdrop-blur-md border border-white/30
        rounded-2xl px-6 py-2 flex justify-around items-center
        w-[100%] shadow-lg z-50 lg:hidden"
    >
      {tabs.map((tab) => {
        // Tabs with onClick (logout/login)
        if (tab.onClick) {
          return (
            <div
              key={tab.id}
              className="flex flex-col items-center cursor-pointer relative"
              onClick={() => {
                setActive(tab.id);
                tab.onClick();
              }}
            >
              <div
                className={`flex items-center justify-center transition-all duration-300
                  ${
                    tab.id === "store"
                      ? active === "store"
                        ? "bg-[#C97A9F] text-white w-16 h-16 rounded-full -mt-8 shadow-lg"
                        : "bg-[#C97A9F]/70 text-white/80 w-16 h-16 rounded-full -mt-8"
                      : active === tab.id
                      ? "text-[#C97A9F]"
                      : "text-gray-700"
                  }`}
              >
                <div className="text-xl">{tab.icon}</div>
              </div>
              <span
                className={`text-xs mt-1 ${
                  active === tab.id ? "text-[#C97A9F] font-medium" : "text-gray-700"
                }`}
              >
                {tab.label}
              </span>
            </div>
          );
        }

        // Tabs with path (normal navigation)
        return (
          <Link
            key={tab.id}
            to={tab.path}
            onClick={() => setActive(tab.id)}
            className="flex flex-col items-center cursor-pointer relative"
          >
            <div
              className={`flex items-center justify-center transition-all duration-300
                ${
                  tab.id === "store"
                    ? active === "store"
                      ? "bg-[#C97A9F] text-white w-16 h-16 rounded-full -mt-8 shadow-lg"
                      : "bg-[#C97A9F]/70 text-white/80 w-16 h-16 rounded-full -mt-8"
                    : active === tab.id
                    ? "text-[#C97A9F]"
                    : "text-gray-700"
                }`}
            >
              <div className="text-xl">{tab.icon}</div>
            </div>
            <span
              className={`text-xs mt-1 ${
                active === tab.id ? "text-[#C97A9F] font-medium" : "text-gray-700"
              }`}
            >
              {tab.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
