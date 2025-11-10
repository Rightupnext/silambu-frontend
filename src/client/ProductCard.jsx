import React, { useState, useCallback, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchProducts } from "../store/slice/productSlice";
import { useSelector, useDispatch } from "react-redux";
import { FaRupeeSign } from "react-icons/fa";
import { Tag } from "antd";
// Helper function to render star ratings
const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.25 && rating % 1 < 0.75;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  let stars = [];
  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <span key={`full-${i}`} className="text-yellow-500">
        ★
      </span>
    );
  }
  if (halfStar) {
    stars.push(
      <span key="half" className="text-yellow-500">
        ½
      </span>
    );
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <span key={`empty-${i}`} className="text-gray-300">
        ★
      </span>
    );
  }
  return stars;
};

// --- Product Card Component ---
const ProductCard = React.memo(
  ({ product, wishlist, toggleWishlist, addToCart, navigate }) => {
    const isWished = wishlist.has(product.id);
    const isOnSale = product.price > product.salePrice;
    const isSoldOut = product.offer === "SOLD OUT"; // Check for sold out status
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const originalPrice = product?.price ?? 0;

    const discountPercentage =
      product?.Bulk_discount === 0 ? parseFloat(product?.discount) || 0 : 0;

    const discountAmount = (originalPrice * discountPercentage) / 100;
    const discountedPrice = Math.round(originalPrice - discountAmount);
    const handleClick = () => {
      if (!isSoldOut) {
        navigate(`/collections/${product.category}/${product.id}`);
      }
    };
    return (
      <div className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
        {/* Image and Badges */}
        <div className="relative group sm:h-[450px] overflow-hidden">
          {/* Product Image Link */}
          <Link to={`/collections/${product.category}/${product.id}`}>
            <img
              src={`${backendUrl}/uploads/${product.images?.[0]}`}
              alt={product.name}
              className={`w-full h-full sm:object-cover transition-transform duration-300 group-hover:scale-[1.03] ${isSoldOut ? "opacity-50" : ""
                }`}
            />
          </Link>

          {/* Offer Badge (Top Left) */}
          {product.trend && (
            <div
              className={`poppins-medium absolute top-3 left-3 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md ${isSoldOut
                ? "bg-gray-500"
                : isOnSale
                  ? "bg-red-600"
                  : "bg-[#142376]"
                }`}
            >
              {product.trend}
            </div>
          )}

          {/* Wishlist Button (Top Right) */}
          {/* <button
            onClick={() => toggleWishlist(product.id)}
            className={`absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg transition-colors duration-200 hover:bg-gray-100 ${
              isWished ? "text-red-500" : "text-gray-500"
            }`}
          >
            {isWished ? "❤️" : "♡"}
          </button> */}

          {/* Quick CTA on Hover (Slightly transparent until hover) */}
          <button
            onClick={handleClick}
            disabled={isSoldOut}
            className={`
                        cart-button absolute bottom-0 w-full font-semibold py-3 transition-all duration-300 cursor-pointer
                        ${isSoldOut
                ? "bg-gray-400 text-gray-800 opacity-95 cursor-not-allowed"
                : "bg-gray-900 text-white opacity-0 group-hover:opacity-95"
              }
                    `}
          >
            {isSoldOut ? "SOLD OUT" : "VIEW"}
          </button>
        </div>

        {/* Product Details */}
        <div className="p-4 flex flex-col flex-grow">
          {/* Category */}
          <p className="poppins-medium text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
            {product.category}
          </p>

          {/* Name and Link */}
          <Link
            to={`/collections/${product.category}/${product.id}`}
            className="poppins-semibold text-lg font-medium text-gray-900 hover:text-indigo-600 transition-colors duration-150"
          >
            {product.product_name}
          </Link>

          {/* Rating */}
          {/* <div className="flex items-center mt-1 mb-2">
            <div className="text-sm">{renderStars(product.rating)}</div>
            <div className="text-xs text-gray-400 ml-2">
              ({product.rating || 1})
            </div>
          </div> */}

          {/* Pricing */}
          <div className="mt-auto">
            <div className="flex items-center justify-between w-full">

              {/* Final Price */}
              <span
                className={`flex items-center text-2xl font-extrabold ${!isOnSale ? "text-red-600" : "text-gray-900"
                  } leading-none`}
              >
                <FaRupeeSign className="mr-1" />
                {discountedPrice}
              </span>

              {/* Original Price & Discount Tag */}
              {!isOnSale && (
                <div className="flex items-center gap-2">
                  <span className="flex items-center text-sm text-gray-400 line-through">
                    <FaRupeeSign className="mr-1" /> {product.price}
                  </span>

                  <Tag
                    color="red"
                    style={{ fontSize: "11px", padding: "2px 6px", fontWeight: 600 }}
                  >
                    {product.discount}% Off
                  </Tag>
                </div>
              )}
            </div>
          </div>


        </div>
      </div>
    );
  }
);

// --- Main App Component ---
export default function HomeProductCard() {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.product);
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const [wishlist, setWishlist] = useState(new Set());
  // State for managing the confirmation message text
  const [confirmation, setConfirmation] = useState({
    message: "",
    visible: false,
  });

  // Effect to hide the confirmation message after 3 seconds
  useEffect(() => {
    if (confirmation.visible) {
      const timer = setTimeout(
        () => setConfirmation((prev) => ({ ...prev, visible: false })),
        3000
      );
      return () => clearTimeout(timer);
    }
  }, [confirmation.visible]);

  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(productId)) newWishlist.delete(productId);
      else newWishlist.add(productId);
      return newWishlist;
    });
  }, []);

  // Function to handle adding to cart
  const addToCart = useCallback((productName) => {
    setConfirmation({
      message: `🛒 Added "${productName}" to cart!`,
      visible: true,
    });
    console.log(`Product added to cart: ${productName}`);
  }, []);

  // Tailwind classes for the confirmation box animation
  const confirmationClasses = `fixed top-5 right-5 bg-indigo-600 text-white p-4 rounded-lg shadow-xl transition-all duration-300 z-50 ${confirmation.visible
    ? "translate-x-0 opacity-100"
    : "translate-x-full opacity-0"
    }`;

  const handleViewMore = () => {
    setShowAll(true); // Show all products
  };

  // Filter only active products
  const activeProducts = products?.data?.filter((p) => p.is_deleted === 0);

  // Show 8 by default, or all if `showAll` is true
  const productsToShow = showAll ? activeProducts : activeProducts?.slice(0, 8);

  return (
    <div className="p-4 sm:p-8 min-h-screen">
      {/* Confirmation Message Box */}
      <div className={confirmationClasses}>{confirmation.message}</div>

      {/* Header and Title */}
      <header className="text-center mb-12 border-b border-gray-100 pb-8">
        <h1 className="text-4xl font-light text-gray-900 tracking-wider uppercase poppins-bold">
          Curated Styles
        </h1>
        <p className="text-md text-gray-500 mt-2 font-light poppins-semibold">
          Explore the latest additions to our collection.
        </p>
      </header>

      {/* Product Grid Container */}
      <div
        id="product-grid"
        className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
      >
        {productsToShow?.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
            navigate={navigate}
          />
        ))}
      </div>

      {/* View More Products Button */}
      <div className="text-center mt-12">
        <button
          onClick={handleViewMore}
          className="bg-white border-2 cursor-pointer border-gray-900 text-gray-900 font-semibold py-3 px-12 rounded-full shadow-lg hover:bg-gray-900 hover:text-white transition-all duration-300 uppercase tracking-widest text-sm"
        >
          VIEW MORE PRODUCTS
        </button>
      </div>
    </div>
  );
}
