import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Typography,
  Rate,
  Button,
  Divider,
  Tag,
  Skeleton,
  InputNumber,
  notification,
} from "antd";
import { motion } from "framer-motion";
import NewArrivals from "./NewArrivals";
import { FaTruckArrowRight } from "react-icons/fa6";
import { GiReturnArrow } from "react-icons/gi";
import { ImGift } from "react-icons/im";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCartThunk } from "../store/slice/CartSlice";
import { getProductById } from "../store/slice/productSlice";
import Review from "./Review";
import ProductDetailImages from "./ProductDetailImages";
import d1 from "../assets/d1.png";
import d2 from "../assets/d2.png";
import d3 from "../assets/d3.png";
import d4 from "../assets/d4.png";
import { FaRupeeSign } from "react-icons/fa";
const { Title, Text, Paragraph } = Typography;

const ProductDetail = () => {
  const dispatch = useDispatch();
  const { selectedProduct } = useSelector((state) => state.product);
  const { id } = useParams();
  const { reviews } = useSelector((state) => state.review);
  const originalPrice = selectedProduct?.price ?? 0;
  const [isExpanded, setIsExpanded] = useState(false);
  const limit = 300; // character limit for preview

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };
  const discountPercentage =
    selectedProduct?.Bulk_discount === 0
      ? parseFloat(selectedProduct?.discount) || 0
      : 0;

  const discountAmount = (originalPrice * discountPercentage) / 100;
  const discountedPrice = Math.round(originalPrice - discountAmount);

  const [quantity, setQuantity] = useState(1);
  const [quantityError, setQuantityError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  useEffect(() => {
    setLoading(true);
    dispatch(getProductById(id)).finally(() => setLoading(false));
  }, [dispatch, id]);

  // 1️⃣ When the product loads, select the first color
  useEffect(() => {
    if (selectedProduct?.variants?.length) {
      const firstColor = selectedProduct.variants[0].color;
      setSelectedColor(firstColor);
    }
  }, [selectedProduct]);

  // 2️⃣ When selectedColor changes, select the first size for that color
  useEffect(() => {
    if (selectedColor && selectedProduct?.variants?.length) {
      const sizesForColor = selectedProduct.variants
        .filter((v) => v.color === selectedColor && v.quantity > 0)
        .flatMap((v) => v.size);

      if (sizesForColor.length > 0) {
        setSelectedSize(sizesForColor[0]); // auto-select first available size
      } else {
        setSelectedSize(""); // no size available
      }
    }
  }, [selectedColor, selectedProduct]);

  const handleQuantityChange = (delta) => {
    const variant = selectedProduct?.variants?.find(
      (v) => v.color === selectedColor && v.size.includes(selectedSize)
    );

    const availableQty = variant?.quantity || 0;
    let newQty = quantity + delta;

    if (newQty > availableQty) {
      setQuantityError(`Only ${availableQty} items available in stock.`);
      notification.error({
        message: "Stock limit reached",
        description: `Only ${availableQty} items available in stock.`,
      });
      newQty = availableQty;
    } else {
      setQuantityError(""); // clear error when valid
    }

    if (newQty < 1) {
      newQty = 1;
    }

    setQuantity(newQty);
  };

  // For direct input
  const handleQuantitySet = (value) => {
    const variant = selectedProduct?.variants?.find(
      (v) => v.color === selectedColor && v.size.includes(selectedSize)
    );

    const availableQty = variant?.quantity || 0;
    let newQty = Math.max(1, value || 1);

    if (newQty > availableQty) {
      setQuantityError(`Only ${availableQty} items available in stock.`);
      notification.error({
        message: "Stock limit reached",
        description: `Only ${availableQty} items available in stock.`,
      });
      newQty = availableQty;
    } else {
      setQuantityError("");
    }

    setQuantity(newQty);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert("Please select both size and color.");
      return;
    }

    dispatch(
      addToCartThunk({
        product: selectedProduct,
        selectedColor,
        selectedSize,
        quantity,
        discountedPrice,
      })
    );
  };

  const getAvailableColors = () => {
    const colorSet = new Set();
    selectedProduct?.variants.forEach((v) => colorSet.add(v.color));
    return Array.from(colorSet);
  };

  const getAvailableSizes = () => {
    return selectedProduct?.variants
      .filter((v) => v.color === selectedColor && v.quantity > 0)
      .flatMap((v) => v.size);
  };
  const isSoldOut = () => {
    return !selectedProduct?.variants?.some((v) => v.quantity > 0); // no stock left in any variant
  };

  if (loading || !selectedProduct) {
    return (
      <div className="max-w-screen-xl mx-auto p-6 mt-[170px] overflow-hidden">
        <Row gutter={[32, 32]}>
          <Col xs={24} md={12}>
            <Skeleton.Image active style={{ width: 400, height: 400 }} />
          </Col>
          <Col xs={24} md={12}>
            <Skeleton active paragraph={{ rows: 6 }} />
          </Col>
        </Row>
      </div>
    );
  }
  const formatDescription = (text) => {
    return text.split('\n').map((line, index) => {
      if (line.includes(':')) {
        const [title, ...rest] = line.split(':');
        return (
          <p key={index} className="mb-1">
            <strong>{title.trim()}:</strong> {rest.join(':').trim()}
          </p>
        );
      }
      return <p key={index}>{line}</p>;
    });
  };

  return (
    <>
      <div className="max-w-screen-xl mx-auto p-6 sm:mt-[190px] mt-[140px]">
        <Row gutter={[32, 32]} align="top">
          <Col xs={24} md={12}>
            <ProductDetailImages selectedProduct={selectedProduct} />
          </Col>

          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Tag color="#000000">{selectedProduct?.trend}</Tag>
              <Title level={4}>{selectedProduct?.product_name}</Title>
              <Rate disabled defaultValue={5} />
              <Text type="secondary" className="ml-2">
                50 Reviews
              </Text>
              <div className="mt-3 mb-4 flex items-center space-x-4">
                {selectedProduct?.discount > 0 && (
                  <div className="flex items-center line-through text-[#092779]" style={{ fontSize: 20 }}>
                    <FaRupeeSign className="mr-1" />
                    {originalPrice}
                  </div>
                )}

                <div className="flex items-center font-bold text-[#092779]" style={{ fontSize: 30 }}>
                  <FaRupeeSign className="mr-1" />
                  {discountedPrice}
                </div>
              </div>


              {/* <Text strong>Available Color:</Text>
              <div className="my-2">
                <div style={{ display: "flex", alignItems: "center" }}>
                  {getAvailableColors().map((color) => (
                    <Button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      style={{
                        backgroundColor: color,
                        borderRadius: "50%",
                        width: 50,
                        height: 50,
                        marginRight: 10,
                        border:
                          selectedColor === color
                            ? "4px solid pink"
                            : "2px solid #ccc",
                        padding: 0,
                      }}
                    >
                      {selectedColor === color && (
                        <span
                          style={{
                            color: "pink",
                            fontWeight: "bold",
                            fontSize: 24,
                          }}
                        >
                          ✓
                        </span>
                      )}
                    </Button>
                  ))}
                </div>
              </div> */}
              {selectedColor && (
                <>
                  <Text strong>Available Size:</Text>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {getAvailableSizes().map((size) => (
                      <Button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`!w-12 !h-12 !p-0 !rounded-md font-semibold text-sm overflow ${selectedSize === size
                          ? "!bg-black !text-white !border-black"
                          : "!bg-white !text-black !border-gray-300"
                          }`}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </>
              )}
              <div className="mt-2 flex items-center gap-2">
                <Button
                  size="large"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  −
                </Button>

                <InputNumber
                  size="large"
                  min={1}
                  value={quantity}
                  onChange={handleQuantitySet}
                  style={{ width: 70, textAlign: "center" }}
                />

                <Button size="large" onClick={() => handleQuantityChange(1)}>
                  +
                </Button>
              </div>
              <Text type="danger" style={{ fontSize: 13 }}>
                {quantityError}
              </Text>
              <Divider />
              <div>
                <div className="whitespace-pre-line">
                  {isExpanded
                    ? formatDescription(selectedProduct?.description || "")
                    : formatDescription(
                      selectedProduct?.description?.substring(0, limit) +
                      (selectedProduct?.description?.length > limit ? "..." : "")
                    )}
                </div>

                {selectedProduct?.description?.length > limit && (
                  <button
                    style={{ color: "blue" }}
                    onClick={toggleReadMore}
                    className="text-blue-500 hover:underline text-sm mt-1 cursor-pointer"
                  >
                    {isExpanded ? "Read Less" : "Read More"}
                  </button>
                )}
              </div>


              <Divider />

              <Button
                type="primary"
                block
                size="large"
                onClick={handleAddToCart}
                disabled={loading || isSoldOut()}
                style={{
                  backgroundColor: "#092779",
                  border: "none",
                  color: "white", // ✅ makes text white
                }}
              >
                {isSoldOut() ? "SOLD OUT" : "ADD TO BAG"}
              </Button>

              <div className="mt-4 mb-3 flex flex-wrap justify-between items-center">
                <img src={d1} alt="delivery" className="w-[23%] h-auto mb-2 sm:mb-0" />
                <img src={d2} alt="delivery" className="w-[23%] h-auto mb-2 sm:mb-0" />
                <img src={d3} alt="delivery" className="w-[23%] h-auto mb-2 sm:mb-0" />
                <img src={d4} alt="delivery" className="w-[23%] h-auto mb-2 sm:mb-0" />
              </div>
            </motion.div>
          </Col>
        </Row>
      </div>
      <Review reviews={reviews} id={id} />
      <NewArrivals />
    </>
  );
};

export default ProductDetail;
