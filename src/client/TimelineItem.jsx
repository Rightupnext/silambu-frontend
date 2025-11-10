import React from "react";
import fabricImage from "../assets/a1.png";
import leggingsImage from "../assets/a2.png";
import stretchImage from "../assets/a3.png";
import feelImage from "../assets/a4.png";
import fitImage from "../assets/a5.png";

const TimelineItem = ({ title, description, image, alignRight = false }) => {
  return (
    <div className="relative my-6 md:my-10">
      <div
        className={`flex flex-col md:flex-row items-center ${alignRight ? "md:flex-row-reverse" : ""
          }`}
      >
        {/* Text content */}
        <div
          className={`w-full md:w-1/2 p-4 text-center ${alignRight ? "md:text-left" : "md:text-right"
            }`}
        >
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold text-gray-800">
            {title}
          </h3>
          <p className="px-4 mt-2 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-600">
            {description}
          </p>
        </div>

        {/* Timeline circle for desktop */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-15 h-15 bg-[#d6b7a8] rounded-full border-4 border-white z-10 hidden md:block"></div>
        {/* Timeline circle for mobile */}
        <div className="absolute top-0 left-4 w-4 h-4 bg-[#d6b7a8] rounded-full border-2 border-white z-10 md:hidden"></div>

        {/* Image */}
        <div className="w-full md:w-1/2 p-4">
          <img
            src={image}
            alt={title}
            className="w-full lg:h-[700px]  rounded-lg shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

const Timeline = () => {
  const timelineData = [
    {
      title: "Fabric Quality",
      description: "Premium-grade fabric with a smooth finish and elegant drape, designed to look luxurious and feel comfortable.",
      image: fabricImage,
    },
    {
      title: "Flattering Fit",
      description: "Tailored to enhance the natural shape for a stylish and confident look.",
      image: leggingsImage,
    },
    {
      title: "Flex & Comfort",
      description: "Offers comfortable movement with breathable stretch—perfect for long wear.",
      image: stretchImage,
    },
    {
      title: "Soft Feel",
      description: "Gentle on the skin with a soft lining for irritation-free all-day comfort.",
      image: feelImage,
    },
    {
      title: "Perfect For",
      description: "Ideal for festive wear, parties, casual outings, events, and everyday styling.",
      image: fitImage,
    },
  ];


  return (
    <div className="container mx-auto py-10 px-4 md:px-0 relative">
      {/* Vertical line desktop */}
      <div className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 w-1 bg-gray-300 h-full"></div>
      {/* Vertical line mobile */}
      <div className="absolute top-0 left-5 transform -translate-x-1/2 w-1 bg-gray-300 h-full md:hidden"></div>

      {timelineData.map((item, index) => (
        <TimelineItem
          key={index}
          title={item.title}
          description={item.description}
          image={item.image}
          alignRight={index % 2 === 0}
        />
      ))}
    </div>
  );
};

export default Timeline;
