import { Carousel } from "antd";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchHeroes } from "../store/slice/heroSlice";

export default function Hero2({ heroImages }) {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [screenSize, setScreenSize] = useState("large");

  const navigate = useNavigate();


  // Detect screen size and update state
  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScreenSize("small"); // mobile
      } else if (width < 1024) {
        setScreenSize("medium"); // tablet
      } else {
        setScreenSize("large"); // desktop
      }
    };

    updateScreenSize();
    window.addEventListener("resize", updateScreenSize);
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);







  // Filter slides based on screen size
  const filteredSlides = heroImages.filter((img) => img.size === screenSize);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  return (
    <>
      <Carousel autoplay dots>
        {filteredSlides.map((slide, index) => (
          <div key={index} className="mt-[0px]">
            <div className="relative w-full h-full md:h-full lg:h-full  overflow-hidden mt-[111px] md:mt-[140px] lg:mt-[150px]">
              <img
                src={`${backendUrl}/uploads/hero/${slide.filename}`}
                alt={`Slide ${index + 1}`}
                className="w-full h-full"
              />
              {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 sm:py-[10px] sm:py-[0px]">
                <button
                  type="button"
                  onClick={() => navigate(`${slide.url}`)}
                  className="
    w-[160px] h-[48px] text-sm px-4 py-2     
    sm:w-[180px] sm:h-[50px] sm:text-sm px-4 py-2
    md:w-[200px] md:h-[55px] md:text-base px-5 py-2.5
    lg:w-[220px] lg:h-[60px] lg:text-base px-5 py-2.5
    border-2 border-black rounded-3xl cursor-pointer
    bg-white/10 backdrop-blur-sm text-white
    hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/30
    font-medium mb-2
  "
                >
                  Shop Now
                </button>

              </div> */}
            </div>
          </div>
        ))}
      </Carousel>

      {/* Custom Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 bg-opacity-60">
          <div className="relative w-full max-w-3xl h-[80vh] bg-transparent">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-50 cursor-pointer text-white text-3xl bg-black/60 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
}
