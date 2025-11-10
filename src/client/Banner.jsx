import React from "react";
import imageUrl from "../assets/banner.jpg";

const Banner = () => {
  const colors = [
    { label: "Red Pastel", hex: "#FF6961" },
    { label: "Lime Green", hex: "#A2D924" },
    { label: "Navy Blue", hex: "#2C3E50" },
    { label: "Clean White", hex: "#F0F0F0" },
    { label: "Blue Sky", hex: "#87CEEB" },
    { label: "Purple", hex: "#800080" },
    { label: "Pink", hex: "#FFC0CB" },
    { label: "Yellow", hex: "#FFD700" },
    { label: "Dark Green", hex: "#006400" },
  ];

  return (
    <div className=" font-sans px-6 md:px-12 py-12 md:py-16">
      {/* Top Section - Explore by Colors */}
      {/* <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl md:text-3xl font-bold">Explore by Colors</h2>
        </div>
        <div className="md:col-span-8 flex flex-wrap items-center gap-3">
          {colors.map((color) => (
            <button
              key={color.label}
              className="flex items-center rounded-full border-2 bg-white text-black px-4 py-2 text-sm"
              style={{ borderColor: color.hex }}
            >
              <span
                className="inline-block w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: color.hex }}
              />
              {color.label}
            </button>
          ))}
        </div>
      </div> */}

      {/* Banner Image with Card */}
      <div
        className="relative rounded-2xl shadow-md h-[280px] sm:h-[350px] md:h-[420px] bg-cover bg-center bg-no-repeat "
        style={{
          backgroundImage: `url(${imageUrl})`,
          // backgroundPositionX: "-510px",
        }}
      >
        {/* White floating box similar to screenshot */}
        <div className=" bg-white/90  absolute bottom-4 right-4 md:bottom-6 md:right-6 rounded-xl   max-w-[90%] md:max-w-[850px] p-4 md:p-6">

          <div className="poppins-bold text-[#818eb4] text-sm md:text-lg font-semibold mb-2">
            What people said
          </div>
          <h3 className="poppins-bold text-xl sm:text-3xl md:text-5xl leading-tight font-bold text-[#142376] mb-4">
            Love the way they <br /> handle the order.
          </h3>
          <p className="poppins-extralight text-xs sm:text-sm md:text-base leading-relaxed text-gray-700 mb-4">
            Very professional and friendly at the same time. They packed the order on schedule and the detail of their wrapping is top notch. One of my best experiences for buying online items. Surely will come back for another purchase.
          </p>
          <p className="poppins-semibold text-sm md:text-base font-bold text-[#142376]">
            — Samantha William <span className="font-normal text-gray-500">| Fashion Enthusiast</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Banner;
