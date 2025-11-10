import React from "react";
import { Carousel } from "antd";
import { FaStar } from "react-icons/fa";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";

// Star Rating Component
const StarRating = ({ rating }) => (
  <div className="flex text-yellow-400 mb-4">
    {[...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        className={`w-5 h-5 ${index < rating ? "text-yellow-400" : "text-gray-300"}`}
      />
    ))}
  </div>
);

// Single Testimonial Card
const TestimonialCard = ({ testimonial }) => {
  const { quote, name, title } = testimonial;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mx-2">
      {testimonial.rating && <StarRating rating={testimonial.rating} />}
      <p className="text-gray-700 text-lg italic mb-4">{quote}</p>
      <p className="text-indigo-600 font-bold">{name}</p>
      <p className="text-gray-500 text-sm">{title}</p>
    </div>
  );
};

// Testimonial Data
const testimonialsData = [
  {
    id: 1,
    quote:
      "The fabric quality is amazing! The fit feels premium and true to size. Will definitely order again!",
    name: "Sarah Chen",
    title: "Verified Buyer",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "Fast delivery and elegant packaging. Customer support was super responsive.",
    name: "Mark Johnson",
    title: "Style Enthusiast",
    rating: 4,
  },
  {
    id: 3,
    quote:
      "Absolutely loved the shopping experience—smooth checkout and stylish recommendations!",
    name: "Emily Davis",
    title: "Fashion Blogger",
    rating: 5,
  },
];

// Testimonials Section with arrows and custom dots
const TestimonialsSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
            Customer Success Stories
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Hear From Our Happy Clients
          </p>
        </div>

        <Carousel
          autoplay
          autoplaySpeed={4000}
          dots
          infinite
          slidesToShow={1}
          slidesToScroll={1}
          adaptiveHeight
          arrows
          prevArrow={<LeftOutlined className="text-black text-2xl" />}
          nextArrow={<RightOutlined className="text-black text-2xl" />}
          appendDots={(dots) => (
            <div
              style={{
                backgroundColor: "transparent",
                bottom: "-30px",
              }}
            >
              <ul style={{ margin: "0px", display: "flex", justifyContent: "center", gap: "8px" }}>
                {dots}
              </ul>
            </div>
          )}
        >
          {testimonialsData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
