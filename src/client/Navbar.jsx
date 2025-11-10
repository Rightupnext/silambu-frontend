import { useEffect, useState } from "react";
import { SearchOutlined, ShoppingOutlined } from "@ant-design/icons";
import { TiThMenu } from "react-icons/ti";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Badge, Popover, Input, Button, List, Divider } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../store/slice/categorySlice";
import { fetchProducts } from "../store/slice/productSlice";
import logo from "../assets/nav logo.png";
import { GiAmpleDress } from "react-icons/gi";
import { GoHistory } from "react-icons/go";
import { FaGift } from "react-icons/fa6";
import { RiLogoutBoxRLine } from "react-icons/ri";
import { TbTruckDelivery } from "react-icons/tb";
import { token } from "../auth";
import Header from "./Header";
const RECENT_SEARCH_KEY = "recentSearch";
const BASE_URL = `${import.meta.env.VITE_BACKEND_URL}/uploads`;

export default function Navbar() {
  const [hide, setHide] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = token.get();
  const { categories } = useSelector((state) => state.category);
  const { products } = useSelector((state) => state.product);
  const cartItems = useSelector((state) => state.cart.items);
  const distinctCount = cartItems.length;

  const [isHovering, setIsHovering] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isFocused, setIsFocused] = useState(false); // track input focus
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll > 50) {
        setHide(true); // scrolling down → hide
      } else {
        setHide(false); // scrolling up → show
      }
      setLastScroll(currentScroll);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
    const stored = JSON.parse(localStorage.getItem(RECENT_SEARCH_KEY)) || [];
    setRecentSearches(stored);
  }, [dispatch]);

  const saveRecentSearch = (term) => {
    const updated = [term, ...recentSearches.filter((t) => t !== term)].slice(
      0,
      5
    );
    setRecentSearches(updated);
    localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(updated));
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem(RECENT_SEARCH_KEY);
  };

  useEffect(() => {
    if (!searchValue) return setSuggestions([]);
    const matched =
      products?.data
        ?.filter((p) =>
          p.product_name.toLowerCase().includes(searchValue.toLowerCase())
        )
        .slice(0, 5) || [];
    setSuggestions(matched);
  }, [searchValue, products]);

  const handleSearch = (term) => {
    if (!term) return;
    saveRecentSearch(term);
    navigate(`/collections?search=${encodeURIComponent(term)}`);
    setSearchValue("");
    setSuggestions([]);
    setIsFocused(false);
  };

  const visibleCategories = showAll
    ? categories?.data
    : categories?.data?.slice(0, 10);
  const handleLogout = () => {
    localStorage.removeItem("silambarasan-token");
    localStorage.removeItem("silambarasan-user");

    setIsMobileMenuOpen(false);

    navigate("/login");
  };
  return (
    <>
      <nav
        className="w-full shadow-md bg-white fixed top-0 z-50 transition-transform duration-300"

      >
        <Header />
        <div className="flex items-center justify-between px-6 py-[10px] w-full">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link to="/">
              <img src={logo} alt="logo" className="h-[50px]" />
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex-1 mx-6 relative w-full max-w-[800px] hidden md:block">
            <Input
              prefix={<SearchOutlined className="text-gray-500" />}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search products..."
              allowClear
              className="w-full rounded-full"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 150)}
              onPressEnter={() => handleSearch(searchValue)}
            />

            {isFocused && (searchValue || recentSearches.length > 0) && (
              <div className="absolute px-4 top-full left-0 w-full bg-white border rounded shadow-lg mt-1 z-50 max-h-72 overflow-auto">
                {/* Suggestions */}
                {searchValue && suggestions.length > 0 && (
                  <List
                    dataSource={suggestions}
                    renderItem={(item) => (
                      <List.Item
                        onClick={() => handleSearch(item.product_name)}
                        className="cursor-pointer hover:bg-gray-50 flex items-center gap-3 p-2 transition-colors"
                      >
                        <img
                          src={`${BASE_URL}/${item.images[0]}`}
                          alt={item.product_name}
                          className="w-10 h-10 object-contain rounded-md"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "/placeholder.png";
                          }}
                        />
                        <div>
                          <span className="font-medium">{item.product_name}</span>
                          {item.discount > 0 ? (
                            <div className="text-sm text-gray-500">
                              <span className="line-through text-red-400">
                                ₹{item.price}
                              </span>{" "}
                              <span className="text-green-600 font-semibold">
                                ₹
                                {Math.round(
                                  item.price - (item.price * item.discount) / 100
                                )}
                              </span>
                            </div>
                          ) : (
                            <div className="text-sm text-gray-500">
                              ₹{item.price}
                            </div>
                          )}
                        </div>
                      </List.Item>
                    )}
                  />
                )}

                {/* Recent Searches */}
                {!searchValue && recentSearches.length > 0 && (
                  <>
                    <Divider className="m-0 text-gray-500 text-xs">
                      Recent
                      <Button
                        type="link"
                        size="small"
                        onClick={clearRecentSearches}
                        className="float-right text-red-500 hover:text-red-600"
                      >
                        Clear
                      </Button>
                    </Divider>
                    <List
                      dataSource={recentSearches}
                      renderItem={(item) => (
                        <List.Item
                          onClick={() => handleSearch(item)}
                          className="cursor-pointer hover:bg-gray-50 flex items-center gap-3 p-2 transition-colors"
                        >
                          <GoHistory />
                          <span>{item}</span>
                        </List.Item>
                      )}
                    />
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right Icons */}
          <div className="flex space-x-4 items-center text-lg text-black relative">
            {/* Avatar */}
            <div className="relative w-10 h-10">
              <motion.div
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: [1, 2], opacity: [0.8, 0] }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                className="absolute top-0 left-0 w-10 h-10 rounded-full border-2 border-[#142376] z-0"
              />
              <div className="relative z-10 w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
                <Popover content="My Order" placement="bottom">
                  <Link to="/order">
                    <TbTruckDelivery className="text-[#142376] text-xl" />
                  </Link>
                </Popover>
              </div>
            </div>
            <Link to="/cart" className="hidden md:block">
              <Badge count={distinctCount} showZero>
                <ShoppingOutlined className="text-2xl" />
              </Badge>
            </Link>
            {/* <div className="relative w-10 h-10 hidden md:block">
            <motion.div
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: [1, 2], opacity: [0.8, 0] }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className="absolute top-0 left-0 w-10 h-10 rounded-full border-2 border-pink-500 z-0"
            />
            <div className="relative z-10 w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
              <Popover content="Gift" placement="bottom">
                <Link to="/gift">
                  <FaGift className="text-pink-500 text-xl" />
                </Link>
              </Popover>
            </div>
          </div> */}

            {/* Mobile Menu */}
            <TiThMenu
              className="md:hidden cursor-pointer text-3xl"
              onClick={() => setIsMobileMenuOpen(true)}
            />
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex justify-center text-black space-x-6 items-center text-sm font-medium px-6 pb-[20px]">
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>

          {/* Collections Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <button
              onClick={() => navigate("/collections")}
              className="focus:outline-none cursor-pointer"
            >
              STORE
            </button>
            <AnimatePresence>
              {isHovering && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 top-full transform -translate-x-1/2 w-[900px] bg-gray-50 shadow-lg p-4 mt-[34px] z-50"
                >
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {categories?.data?.map((item, index) => (
                      <Link
                        key={index}
                        to={`/collections/${item.category_name
                          .toLowerCase()
                          .replace(/\s/g, "-")}`}
                      >
                        <div className="hover:bg-gray-100 p-2 rounded cursor-pointer flex items-center space-x-2">
                          <GiAmpleDress className="text-xl text-[#a5496c]" />
                          <span>{item.category_name}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* <Link to="/faq">FAQ</Link> */}
          {/* <Link to="/contact">CONTACT</Link> */}
          <Link to="/bulk">CUSTOMIZED T-SHIRT</Link>

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 cursor-pointer"
            >
              <RiLogoutBoxRLine />
              Logout
            </button>
          ) : (
            <Link to="/login">LOGIN</Link>
          )}
        </div>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-[80%] sm:w-[60%] bg-white shadow-lg z-50 px-6 py-4"
            >
              <div className="flex justify-between items-center mb-6 text-black">
                <span className="text-xl font-bold">MENU</span>
                <button
                  className="text-xl cursor-pointer text-black"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Close
                </button>
              </div>

              {/* Mobile Search */}
              {/* <Input
              prefix={<SearchOutlined />}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search products..."
              allowClear
              className="w-full mb-4 rounded-full"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 150)}
              onPressEnter={() => handleSearch(searchValue)}
            /> */}

              <div className="flex flex-col text-black space-y-4 text-base font-medium">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                  HOME
                </Link>
                <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>
                  ABOUT
                </Link>
                <Link to="/collections" onClick={() => setIsMobileMenuOpen(false)}>
                  STORE
                </Link>
                {/* <Link to="/faq" onClick={() => setIsMobileMenuOpen(false)}>
                  FAQ
                </Link> */}
                <Link to="/bulk" onClick={() => setIsMobileMenuOpen(false)}>CUSTOMIZED T-SHIRT</Link>

                {/* <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  CONTACT
                </Link> */}
                 {user ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-600"
                >
                  <RiLogoutBoxRLine />
                  Logout
                </button>) : (
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    LOGIN
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
