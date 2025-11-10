import React from "react";
import { Card } from "antd";

// Import your feature images (replace with your own paths)
import comfortImg from "../assets/comfort.png";
import styleImg from "../assets/style.png";
import fitImg from "../assets/fit.png";
import fashionImg from "../assets/fashion.png";
import { useNavigate } from "react-router-dom";

const features = [
  { id: 1, title: "Second-Skin Comfort", img: comfortImg, bg: "#fff1eb" }, // Lightest
  { id: 2, title: "Timeless Style", img: styleImg, bg: "#f2d4c8" },       // Light-Mid
  { id: 3, title: "Confidence Fit", img: fitImg, bg: "#e3b8a7" },         // Mid
  { id: 4, title: "Conscious Fashion", img: fashionImg, bg: "#d49a86" },  // Darkest
];

const LiveMoveThrive = () => {
  const navigate = useNavigate()
  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#f8f1ee",
        padding: "48px 40px",
        textAlign: "center",
        borderRadius: "24px",
      }}
    >
      {/* Heading */}
      <h2
        style={{
          fontSize: "36px",
          fontWeight: "bold",
          color: "#333333",
          marginBottom: "16px",
        }}
        className="poppins-bold "
      >
        Live. Move. Thrive.
      </h2>

      <p
        style={{
          color: "#555555",
          maxWidth: "768px",
          margin: "0 auto 40px auto",
          fontSize: "16px",
          lineHeight: "1.6",
        }}
        className="poppins-regular"
      >
        At Thirdborn, we redefine comfort and confidence with pieces that move
        with you. Born from passion and built for bold women, our designs are
        made to support your every step — whether it’s fitness, fashion, or fun.
        Every fabric, every fit is chosen with care so you can feel powerful,
        timeless, and free.
      </p>

      {/* Feature Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "24px",
          maxWidth: "1200px",
          margin: "0 auto 40px auto",
        }}
      >
        {features.map((item) => (
          <Card
            key={item.id}
            bordered={false}
            style={{
              borderRadius: "16px",
              padding: "24px",
              backgroundColor: item.bg,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              transition: "box-shadow 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)")
            }

          >
            <img
              src={item.img}
              alt={item.title}
              style={{
                width: "100px",
                height: "100px",
                objectFit: "contain",
                border: "2px solid black",
                borderRadius: "50%",
                padding: "0px 11px 0 12px",
              }}
            />
            <p
              style={{
                marginTop: "16px",
                fontSize: "16px",
                fontWeight: "500",
                color: "#333333",
                textAlign: "center",
                maxWidth: "80px",
                alignItems: "center",
              }}

            >
              {item.title}
            </p>
          </Card>
        ))}
      </div>

      {/* Button */}
      {/* <button
      onClick={()=>navigate('/about')}
        style={{
          padding: "12px 24px",
          border: "1px solid #555555",
          color: "#333333",
          borderRadius: "9999px",
          fontWeight: "500",
          cursor: "pointer",
          backgroundColor: "transparent",
          transition: "all 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#333333";
          e.currentTarget.style.color = "#ffffff";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
          e.currentTarget.style.color = "#333333";
        }}
      >
        About us →
      </button> */}
    </div>
  );
};

export default LiveMoveThrive;
