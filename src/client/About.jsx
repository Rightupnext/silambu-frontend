import React from "react";
import banner from "../assets/about.jpg";
import Retangle from "../assets/Rectangle.svg"; // decorative background
import thirdborn_logo from "../assets/Ellipse_logo.svg";
import Timeline from "./TimelineItem";
import CareInstructions from "./CareInstructions";
import VideoBanner2 from "./VideoBanner2";

const About = () => {
  return (
    <>
      <div className="min-h-screen font-sans text-gray-800">
        {/* 1. Banner Section */}
        <div
          className="relative w-full h-[160px] sm:h-[300px] md:h-[360px] lg:h-[450px] xl:h-[500px] 2xl:h-[700px] bg-cover bg-center bg-no-repeat mt-[70px] sm:mt-[100px] md:mt-[110px]"
          style={{ backgroundImage: `url(${banner})` }}
        ></div>



        {/* 2. Tagline Card */}
        <div className="relative -mt-12 sm:-mt-16 md:-mt-20 z-20 max-w-[1200px] mx-auto px-4">
          <div className="bg-white border-t-4 border-pink-500 rounded-lg shadow-lg p-4 sm:p-6 text-center">
            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-2">
              Redefining Style, One Bold Move at a Time!
            </h2>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-600">
              Thirdborn is all about comfort, confidence, and timeless fashion.
            </p>
          </div>
        </div>

        {/* 3 & 4. Quote + Logo on rectangle */}
        <div className="relative mt-[-56px] px-4 sm:px-6">
          {/* Rectangle + Logo */}
          <div className="relative flex items-center justify-center w-full h-[500px] sm:h-[700px] md:h-[900px]">
            <img
              src={Retangle}
              alt="Decorative Rectangle"
              className="absolute inset-0 w-full h-full object-contain"
            />
            {/* Quote Text - Absolute Centered */}
            <div className="absolute top-[120px] left-1/2 transform -translate-x-1/2 px-4 text-center max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-gray-700 leading-relaxed">
                Thirdborn is where timeless meets trendy,
                <br />
                <span className="text-pink-600 font-semibold">
                  fabric meets freedom,
                </span>
                <br />
                and every seam says, <span className="italic">“Shine on!”</span>
              </p>
            </div>

            <img
              src={thirdborn_logo}
              alt="Thirdborn Logo"
              className="relative z-10 w-[100px] sm:w-[180px] md:w-[280px] lg:w-[380px] xl:w-[450px] object-contain mt-[100px] sm:mt-[140px] md:mt-[160px] lg:mt-[180px] xl:mt-[200px]"
            />
          </div>
        </div>

        {/* 5. Product Description */}
        <div className="bg-white pb-16 pt-10 text-center px-4 sm:px-6 -mt-[120px] sm:-mt-[160px] md:-mt-[240px]">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-800 mb-4">
            The Thirdborn Way
          </h3>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Born from a passion for comfort, built for the bold. Thirdborn is
            more than just a brand – it’s a lifestyle for women who move with
            purpose and dress with confidence. We started with one mission: to
            create the perfect legging. Not just another trend, but a timeless
            piece that supports you in every chapter – be it fitness, fashion,
            or fun. We believe in slow fashion, quality-first, and celebrating
            every shape and size. From fabric to finish, we keep it clean,
            conscious, and customer-obsessed. <br />
            👣 Join the movement. Be Thirdborn.
          </p>
        </div>
      </div>
      {/* <VideoBanner2 /> */}
      <Timeline />
      <CareInstructions />
    </>
  );
};

export default About;
