import React from "react";
import img1 from "../assets/1.png"; // cart image
import img2 from "../assets/2.png"; // customer service image
import img3 from "../assets/3.png"; // delivery image
import img4 from "../assets/lineAndNumber.svg"; // line with numbers

const ShopOnOur = () => {
  return (
    <div className="bg-[#f6f0ed] py-12 px-6 md:px-16 lg:px-24 rounded-2xl">
      {/* Heading */}
      <h1
        style={{ fontWeight: 750 }}
        className="poppins-bold text-2xl md:text-3xl font-extrabold text-center mb-12"
      >
        Why you’ll love to <br className="sm:hidden" /> shop on our website
      </h1>

      {/* Steps */}
      <div className="relative">


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative z-10">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-[#2ba7e7] rounded-full flex items-center justify-center shadow-md mb-4">
              <img src={img1} alt="Pick a Product" className="w-16 h-16 md:w-22 md:h-22" />
            </div>
            <h2 style={{ fontWeight: 550 }} className="text-lg mb-2 text-black poppins-bold">
              Pick a Product
            </h2>
            <p className="text-sm text-gray-600 max-w-xs">
              We take a quality-first approach with every order, celebrating
              every shape and size. Each piece is designed with care, from the
              choice of fabric to the finishing touches.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-[#2ba7e7] rounded-full flex items-center justify-center shadow-md mb-4">
              <img src={img2} alt="Customer Service" className="w-16 h-16 md:w-22 md:h-22" />
            </div>
            <h2 style={{ fontWeight: 550 }} className="text-lg mb-2 text-black poppins-bold">
              Friendly Customer Service
            </h2>
            <p className="text-sm text-gray-600 max-w-xs">
              Our process is clean, conscious, and efficient. Every order is
              prepared and packed with attention to detail, ensuring a smooth
              dispatch from our facility.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-[#2ba7e7] rounded-full flex items-center justify-center shadow-md mb-4">
              <img src={img3} alt="Delivery Process" className="w-16 h-16 md:w-22 md:h-22" />
            </div>
            <h2 style={{ fontWeight: 550 }} className="text-lg mb-2 text-black poppins-bold">
              Delivery Process
            </h2>
            <p className="text-sm text-gray-600 max-w-xs">
              We stay customer-obsessed right through to the last mile. Your
              items are shipped promptly and handled with care so they reach you
              in perfect condition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopOnOur;
