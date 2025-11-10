import React, { useEffect, useState } from "react";
import { Drawer, Button, Checkbox, Divider, Slider, Tag } from "antd";
import { motion } from "framer-motion";
import { GiHanger } from "react-icons/gi";
import { MenuOutlined } from "@ant-design/icons";
import { Link, useParams, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../store/slice/categorySlice";
import { fetchProducts } from "../store/slice/productSlice";
const backendUrl = import.meta.env.VITE_BACKEND_URL;
// Normalize string utility
const normalize = (str) =>
  typeof str === "string" ? str.toLowerCase().replace(/-/g, " ").trim() : "";
// Static filters
const filters = {
  color: [
    "Black",
    "Grey",
    "Red",
    "Silver",
    "Gold",
    "Pink",
    "Khaki",
    "Maroon",
    "HotPink",
    "Tan",
    "White",
    "Coral",
    "Orange",
    "Yellow",
    "Lime",
    "Green",
    "Olive",
    "SeaGreen",
    "Teal",
    "Turquoise",
    "Cyan",
    "SkyBlue",
    "Blue",
    "RoyalBlue",
    "Navy",
    "Indigo",
    "Purple",
    "Violet",
    "Magenta",
    "Brown",
    "Chocolate",
  ],
  size: [
    // "XS", "S",
    "M", "L", "XL", "XXL"],
  price: [
    { label: "Under ₹500", min: 0, max: 500 },
    { label: "₹500 - ₹800", min: 500, max: 800 },
    { label: "₹800 - ₹1000", min: 800, max: 1000 },
    { label: "Above ₹1000", min: 1000, max: 99999 },
  ],
};
// Product card
const ProductCard = ({ product }) => {
  const originalPrice = product?.price ?? 0;

  const discountPercentage =
    product?.Bulk_discount === 0 ? parseFloat(product?.discount) || 0 : 0;

  const discountAmount = (originalPrice * discountPercentage) / 100;
  const discountedPrice = Math.round(originalPrice - discountAmount);

  return (
    <motion.div
      className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all"
      whileHover={{ scale: 1.02 }}
    >
      <Link
        to={`/collections/${product.category}/${product.id}`}
        className="cursor-pointer"
      >
        <div className="relative">
          <img
            src={`${backendUrl}/uploads/${product.images?.[0]}`}
            alt={product.title}
            className="w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <div className="p-4">
          <h4 className="text-sm text-gray-700 font-semibold mb-1 hover:text-blue-700 cursor-pointer">
            {product.product_name}
          </h4>

          <Tag color="blue" className="mb-2">{product.category}</Tag>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-black font-semibold">
              Rs. {discountedPrice}
            </span>

            {discountPercentage > 0 && (
              <>
                <span className="line-through text-gray-400 text-sm">
                  Rs. {originalPrice}
                </span>
                <Tag color="pink">{discountPercentage}% OFF</Tag>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};


// Sidebar component
const Sidebar = ({ selectedFilters, handleFilterChange, clearFilters }) => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="p-4 w-[250px] overflow-y-scroll h-[90vh] overflow-x-hidden">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold">Filters</h3>
        <Button size="small" type="link" onClick={clearFilters}>
          Clear All
        </Button>
      </div>

      {/* Category */}
      <h4 className="font-semibold mt-4 mb-2 text-black">Category</h4>
      <div className="flex flex-col space-y-2">
        {categories?.data?.map((item) => (
          <Checkbox
            key={item.id || item.category_name}
            checked={selectedFilters.category.includes(item.category_name)}
            onChange={() => handleFilterChange("category", item.category_name)}
            style={{ transform: "scale(1.3)", transformOrigin: "left center" }}
          >
            {item.category_name}
          </Checkbox>
        ))}
      </div>

      <Divider />
      {/* Color */}
      {/* <h4 className="font-semibold mt-4 mb-2 text-black">Color</h4>
      <div className="flex flex-wrap gap-2">
        {filters.color.map((item) => {
          const isSelected = selectedFilters.color.includes(item);
          return (
            <button
              key={item}
              onClick={() => handleFilterChange("color", item)}
              style={{
                backgroundColor: item.toLowerCase(),
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                border: isSelected ? "3px solid black" : "2px solid #ccc",
                cursor: "pointer",
              }}
              title={item}
            />
          );
        })}
      </div> */}
      {/* Price Range checkboxes with Slider */}
      <h4 className="font-semibold mt-4 mb-2 text-black">Price Range</h4>
      <div className="px-2">
        <Slider
          range
          min={0}           // Minimum price
          max={10000}       // Maximum price, adjust as needed
          step={100}        // Step increment
          value={selectedFilters.priceRange}
          onChange={(value) => handleFilterChange("priceRange", value)}
        // tooltipVisible
        // tooltipPlacement="top"
        />
        <div className="flex justify-between text-xs mt-1">
          <span>₹{selectedFilters.priceRange[0]}</span>
          <span>₹{selectedFilters.priceRange[1]}</span>
        </div>
      </div>

      <Divider />
      {/* Size */}
      <h4 className="font-semibold mt-4 mb-2 text-black">Size</h4>
      <div className="flex flex-wrap gap-2">
        {filters.size.map((item) => {
          const isSelected = selectedFilters.size.includes(item);
          return (
            <Button
              key={item}
              onClick={() => handleFilterChange("size", item)}
              className={`!w-12 !h-12 !p-0 !rounded-md font-semibold text-sm ${isSelected
                ? "!bg-black !text-white !border-black"
                : "!bg-white !text-black !border-gray-300"
                }`}
              type={isSelected ? "default" : "text"}
            >
              {item}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

// ShopPage
const ShopPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { collections } = useParams();
  const { products } = useSelector((state) => state.product);
  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search")?.toLowerCase() || "";
  const categoryQuery = params.get("category")?.split(",") || [];
  const colorQuery = params.get("color")?.split(",") || [];
  const sizeQuery = params.get("size")?.split(",") || [];
  const [open, setOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: collections ? [collections] : categoryQuery,
    color: colorQuery,
    size: sizeQuery,
    priceRange: [0, 10000],
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Update filters if URL changes
  useEffect(() => {
    setSelectedFilters({
      category: collections ? [collections] : categoryQuery,
      color: colorQuery,
      size: sizeQuery,
      priceRange: selectedFilters.priceRange || [0, 10000],
    });
  }, [location.search, collections]);

  const handleFilterChange = (type, value) => {
    setSelectedFilters((prev) => {
      const current = new Set(prev[type]);
      current.has(value) ? current.delete(value) : current.add(value);
      const newFilters = { ...prev, [type]: Array.from(current) };

      // Don't preserve search anymore
      if (type === "priceRange") {
        return { ...prev, priceRange: value };
      }
      const newParams = new URLSearchParams();
      if (newFilters.category.length)
        newParams.set("category", newFilters.category.join(","));
      if (newFilters.color.length)
        newParams.set("color", newFilters.color.join(","));
      if (newFilters.size.length)
        newParams.set("size", newFilters.size.join(","));

      navigate(`${location.pathname}?${newParams.toString()}`, {
        replace: true,
      });
      return newFilters;
    });
  };

  const clearFilters = () => {
    const reset = {
      category: collections ? [collections] : [],
      color: [],
      size: [],
      priceRange: [0, 10000],
    };
    setSelectedFilters(reset);

    const newParams = new URLSearchParams();
    if (searchQuery) newParams.set("search", searchQuery);
    if (reset.category.length)
      newParams.set("category", reset.category.join(","));
    navigate(
      location.pathname +
      (newParams.toString() ? `?${newParams.toString()}` : ""),
      { replace: true }
    );
  };

  // Filter products
  const filteredProducts =
    products?.data?.filter((product) => product.is_deleted === 0)
      .filter((product) => {
        const categoryMatch =
          selectedFilters.category.length === 0 ||
          selectedFilters.category.some(
            (c) => normalize(c) === normalize(product.category)
          );
        const colorMatch =
          selectedFilters.color.length === 0 ||
          product.variants?.some((v) => selectedFilters.color.includes(v.color));
        const sizeMatch =
          selectedFilters.size.length === 0 ||
          product.variants?.some((v) =>
            v.size.some((s) => selectedFilters.size.includes(s))
          );
        const searchMatch =
          !searchQuery ||
          product.product_name.toLowerCase().includes(searchQuery);
        const priceMatch =
          product.price >= selectedFilters.priceRange[0] &&
          product.price <= selectedFilters.priceRange[1];

        return categoryMatch && colorMatch && sizeMatch && searchMatch && priceMatch;
      }) || [];

  return (
    <div className="flex flex-col md:flex-row sm:mt-[170px] mt-[150px]">
      <div className="block md:hidden p-4">
        <Button
          icon={<MenuOutlined />}
          onClick={() => setOpen(true)}
          style={{ color: "red" }}
        >
          Filters
        </Button>
      </div>

      <Drawer
        title="Filters"
        placement="left"
        closable
        onClose={() => setOpen(false)}
        open={open}
        className="md:hidden"
      >
        <Sidebar
          selectedFilters={selectedFilters}
          handleFilterChange={handleFilterChange}
          clearFilters={clearFilters}
        />
      </Drawer>

      <div
        className="hidden md:block w-[250px] border-r"
        style={{
          position: "sticky",
          top: "100px",
          alignSelf: "flex-start",
          height: "max-content",
        }}
      >
        <Sidebar
          selectedFilters={selectedFilters}
          handleFilterChange={handleFilterChange}
          clearFilters={clearFilters}
        />
      </div>

      <div className="flex-1 p-4">
        {filteredProducts.length === 0 ? (
          <div className="flex items-center justify-center p-4 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl w-full text-center px-4 py-8 rounded-2xl shadow-xl"
            >
              <GiHanger className="mx-auto text-6xl md:text-7xl text-[#142376] mb-4" />
              <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-2">
                Dress Collection Not Found
              </h1>
              <p className="text-gray-600 mb-6 text-lg">
                We apologize, but the collection you're looking for is currently
                unavailable.
              </p>
              <button
                className="px-8 py-3 bg-[#142376] text-white rounded-full font-medium hover:bg-[#6b7bd4] hover:scale-105 transition-all cursor-pointer"
                onClick={() => window.history.back()}
              >
                <span className="text-white">Return to Collections</span>
              </button>
              <div className="mt-12 text-sm text-gray-500">
                Need assistance? Contact our support team
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
