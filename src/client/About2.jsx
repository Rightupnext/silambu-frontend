import React from "react";
import {
  StarOutlined,
  TrophyOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import banner from "../assets/about/about2.jpg";
import left from "../assets/about/1about2.jpg";
import right from "../assets/about/2about2.jpg";
import about4 from "../assets/about/about4.jpg";
import about5 from "../assets/about/about6.jpg";
import Timeline from "./TimelineItem";
import CareInstructions from "./CareInstructions";
import FounderDetails from "./FounderDetails";
const features = [
  { icon: <StarOutlined />, title: "Premium Fabrics", description: "Luxuriously soft, breathable materials" },
  { icon: <TrophyOutlined />, title: "Expert Craftsmanship", description: "Meticulously designed and tested" },
  { icon: <ThunderboltOutlined />, title: "Versatile Designs", description: "From studio to street, seamlessly" }
];
export default function About2() {
  return (
    <>
      {/* Hero Section */}
      <div className="min-h-screen bg-white overflow-hidden mt-[85px] sm:mt-[90px] md:mt-[120px] lg:mt-[140px] xl:mt-[160px]">
        <section className="relative min-h-[90vh] flex items-center justify-center">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <img src={banner} alt="Fashion hero" className="w-full h-full object-cover" />
          </div>

          {/* Floating Images (Desktop only) */}
          <div className="absolute top-20 right-4 sm:right-8 lg:right-10 w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden shadow-2xl border-4 border-white/30 hidden lg:block z-20 animate-pulse">
            <img src={left} alt="Accent" className="w-full h-full object-cover" />
          </div>

          <div className="absolute bottom-28 left-4 sm:left-8 lg:left-10 w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 hidden lg:block z-20">
            <img src={right} alt="Accent" className="w-full h-full object-cover" />
          </div>

          {/* Center Text */}
          <div className="relative z-20 text-center px-4 max-w-6xl mx-auto mt-12 sm:mt-20 md:mt-24 lg:mt-28 xl:mt-32">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black text-white mb-4 sm:mb-6 md:mb-8 leading-tight drop-shadow-2xl tracking-tight"
            >
              Redefining Style,
              <br />
              <span className="bg-gradient-to-r from-rose-400 via-purple-400 to-amber-400 bg-clip-text text-transparent animate-[pulse_3s_ease-in-out_infinite]">
                One Bold Move at a Time!
              </span>
            </h1>
          </div>

          {/* Scroll Icon */}
          <div className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
            <div className="w-6 h-10 sm:w-7 sm:h-12 border-2 border-white/70 rounded-full flex items-start justify-center p-1.5">
              <div className="w-1.5 h-3 bg-white rounded-full"></div>
            </div>
          </div>
        </section>
      </div>

      {/* Story Section */}
      <section className="relative py-16 sm:py-20 md:py-28 lg:py-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-purple-50 to-amber-50"></div>
        <div className="max-w-7xl mx-auto relative z-10">

          <div className="grid grid-cols-1 gap-10 md:gap-16">
            <div className="space-y-6 md:space-y-8 lg:space-y-10">
              <div>
                <div className="inline-block mb-3 sm:mb-4 px-4 sm:px-6 py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-white rounded-full font-bold text-xs sm:text-sm tracking-wide uppercase shadow-lg">
                  Our Story
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight">
                  The Thirdborn Way
                </h2>
              </div>

              <div className="space-y-5 sm:space-y-6">
                <div className="relative pl-5 sm:pl-8 border-l-4 border-rose-500">
                  <p className="text-base sm:text-lg md:text-xl text-gray-800 leading-relaxed">
                    <span className="font-bold text-rose-600">Born from a passion for comfort, built for the bold.</span> Thirdborn is more than just a brand – it's a lifestyle for women who move with purpose and dress with confidence.
                  </p>
                </div>
                <div className="relative pl-5 sm:pl-8 border-l-4 border-purple-500">
                  <p className="text-base sm:text-lg md:text-xl text-gray-800 leading-relaxed">
                   We started with one mission: to create the perfect legging. Not just another trend, but a <span className="font-semibold">timeless piece</span> that supports you in every chapter – be it fitness, fashion, or fun.
                  </p>
                </div>
                <div className="relative pl-5 sm:pl-8 border-l-4 border-amber-500">
                  <p className="text-base sm:text-lg md:text-xl text-gray-800 leading-relaxed">
                     We believe in <span className="font-semibold">slow fashion</span>, quality-first, and celebrating every shape and size. From fabric to finish, we keep it clean, conscious, and customer-obsessed.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-5 sm:py-6 px-5 sm:px-8 rounded-2xl shadow-xl">
                <div className="flex items-center text-lg sm:text-2xl font-black">
                  <span className="mr-3 text-2xl sm:text-4xl">👣</span>
                  Join the movement. Be Thirdborn.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <FounderDetails
        name="Silambarasan Arumugam"
        role="Founder Of Thirdborn"
        bio="Driven by the idea that fashion should empower, not restrict, he founded Thirdborn to bring intentional design and premium craftsmanship into everyday wardrobes. With a relentless focus on fit, feel, and functionality, he creates pieces that celebrate real women, real movement, and real style. For him, Thirdborn isn’t just fashion — it’s a mindset: a quiet rebellion against fast trends, and a tribute to women who choose confidence over compromise."
        linkedin="https://linkedin.com"
        email="founder@example.com"
        phone="+91 9876543210"
      />

      {/* Features */}
      <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-[-1]">
          <img src={about4} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-rose-900/90 to-amber-900/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center text-white">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-full mb-4 border border-white/40 backdrop-blur-md">
                  <div className="text-2xl sm:text-4xl">{feature.icon}</div>
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">{feature.title}</h3>
                <p className="text-sm sm:text-base text-white/90">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline + Care */}
      <Timeline />
      <CareInstructions />
    </>
  );
}
