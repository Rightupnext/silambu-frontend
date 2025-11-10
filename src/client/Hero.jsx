import React from "react";
import model from "../assets/model.png";
import model2 from "../assets/hero2.jpg";
import model3 from "../assets/hero3.jpg";
const SummerOutfitPromo = () => {
  return (
    <div className="w-full min-h-scree px-2 py-8 flex items-center mt-[72px] sm:mt-[80px]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {/* Left Big Section */}
        <div className="col-span-2 bg-gradient-to-r from-[#d4bcad] to-[#e8d6c7] rounded-2xl p-6 flex flex-col md:flex-row items-center md:items-end gap-6 relative h-full">
          {/* Text content */}
          <div className="flex-1 flex flex-col justify-center gap-4">
            <h2 className="text-3xl md:text-5xl font-extrabold  text-white leading-tight">
              Color of <br /> Summer Outfit
            </h2>
            <p className="text-gray-600 text-base md:text-lg max-w-sm">
              100+ Collections for your outfit inspirations in this summer
            </p>
            <button className="bg-black text-white cursor-pointer px-6 py-3 rounded-full text-sm md:text-base font-semibold hover:bg-gray-800 transition">
              VIEW COLLECTIONS
            </button>
          </div>

          {/* Model Image */}
          <div className="flex-1 flex justify-center">
            <img
              src={model}
              alt="Summer Outfit"
              className="xl:h-[800px] object-contain"
            />
          </div>
        </div>

        {/* Right stacked cards */}
        <div className="flex flex-col gap-6 h-full">
          {/* Shimmer Grey */}
          <div className="bg-[#b0ccfd] rounded-2xl p-4 flex items-center justify-center relative flex-1">
            <img
              src={model2}
              alt="Shimmer Grey"
              className="h-full max-h-[400px] object-cover w-full"
            />
            <span className="absolute top-4 left-4 text-lg font-semibold text-gray-800">
              Shimmer Grey
            </span>
          </div>

          {/* Casual Comfort */}
          <div className="bg-[#e3e3e3] rounded-2xl p-4 flex items-center justify-center relative flex-1">
            <img
              src={model3}
              alt="Casual Comfort"
              className="h-full max-h-[400px] object-cover w-full"
            />
            <span className="absolute top-4 left-4 text-lg font-semibold text-gray-800">
              Casual Comfort
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummerOutfitPromo;
