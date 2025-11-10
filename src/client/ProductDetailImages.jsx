import React, { useState, useRef, useEffect } from "react";
import { Row, Col, Image } from "antd";
import { Carousel } from "antd";
import { motion } from "framer-motion";

const ProductDetailImages = ({ selectedProduct }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [activeIndex, setActiveIndex] = useState(0);
  const mainCarouselRef = useRef(null);

  useEffect(() => {
    // Reset to first image when selectedProduct changes
    setActiveIndex(0);
    mainCarouselRef.current?.goTo(0, false);
  }, [selectedProduct]);

  if (!selectedProduct?.images?.length) return null;

  const handleThumbnailClick = (index) => {
    setActiveIndex(index);
    mainCarouselRef.current.goTo(index, true);
  };

  return (
    <>
      {/* Main Image Slider */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-4"
      >
        <Carousel
          ref={mainCarouselRef}
          afterChange={(current) => setActiveIndex(current)}
          dots={false}
          infinite
          arrows
        >
          {selectedProduct.images.map((img, index) => (
            <div key={index}>
              <Image
                src={`${backendUrl}/uploads/${img}`}
                alt={selectedProduct.product_name}
                width="100%"
                style={{ borderRadius: 8 }}
              />
            </div>
          ))}
        </Carousel>
      </motion.div>

      {/* Thumbnail Gallery (No Preview) */}
      <Row gutter={[8, 8]} justify="start">
        {selectedProduct.images.map((img, index) => (
          <Col key={index}>
            <Image
              src={`${backendUrl}/uploads/${img}`}
              width={80}
              height={80}
              style={{
                objectFit: "cover",
                cursor: "pointer",
                border: activeIndex === index ? "2px solid #ff4c4c" : "1px solid #ddd",
                borderRadius: 6,
              }}
              preview={false} // <-- Thumbnail preview disabled
              onClick={() => handleThumbnailClick(index)}
            />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ProductDetailImages;
