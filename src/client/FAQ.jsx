import { useState } from "react";
import { FiPlus, FiMinus, FiMail, FiPhone, FiClock } from "react-icons/fi";
import bgvector from "../assets/faqbg.svg";
import VideoBanner3 from "./VideoBanner3";
const faqData = [
  {
    question: "How do I choose the right size?",
    answer:
      "Please refer to our size guide available on each product page. It includes detailed measurements for each size to help you find the perfect fit.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "No, currently we aren't doing international delivery.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept various payment methods including credit/debit cards, net banking, and popular digital wallets.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once your order is shipped, you will receive an email with a tracking number and a link to the courier's website to track your package.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="">
        <VideoBanner3 />
        <div className="container mx-auto p-4 md:p-8 lg:p-12">
          <div className="relative">
            {/* Decorative dashed border */}
            {/* <img
              src={bgvector}
              className="absolute inset-0 h-[100vh] w-[100%] z-[-1]"
            /> */}
 
            <div className="relative z-10 p-6 md:p-8 lg:p-10">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 md:mb-8 text-gray-800">
                Frequently Asked Questions
              </h2>
              <div className="bg-[#ebedf2] rounded-lg shadow-lg overflow-hidden">
                {faqData.map((item, index) => (
                  <div
                    key={index}
                    className={`border-b border-gray-200 transition-all duration-300 ease-in-out ${openIndex === index ? "bg-gray-50" : ""
                      }`}
                  >
                    <div
                      className="flex justify-between items-center p-4 cursor-pointer"
                      onClick={() => toggleAnswer(index)}
                    >
                      <h3 className="text-base md:text-lg font-semibold text-gray-800">
                        {item.question}
                      </h3>
                      <span className="text-xl text-gray-600 transition-transform duration-300">
                        {openIndex === index ? <FiMinus /> : <FiPlus />}
                      </span>
                    </div>
                    <div
                      className={`overflow-hidden transition-max-h duration-500 ease-in-out ${openIndex === index ? "max-h-96" : "max-h-0"
                        }`}
                    >
                      <p className="p-4 text-sm md:text-base text-gray-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto p-4 mt-8 md:mt-12 lg:mt-16">
          <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-center mb-2 text-gray-800">
            How can I contact customer service?
          </h2>
          <p className="text-center text-sm md:text-base text-gray-600 mb-6">
            Don't hesitate to send us an email with an enquiry or statement at:
          </p>

          <div className="flex justify-center">
            <div className="bg-[#ead4c9] bg-opacity-75 rounded-2xl p-6 md:p-8 lg:p-10 max-w-sm w-full shadow-lg">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-pink-100 rounded-full mr-4">
                  <FiMail className="text-black text-xl" />
                </div>
                <a href="mailto:support@thirdborn.in"><span className="text-sm md:text-base text-gray-800 font-medium">
                  support@thirdborn.in
                </span></a>
              </div>
              <div className="flex items-center mb-4">
                <div className="p-3 bg-pink-100 rounded-full mr-4">
                  <FiPhone className="text-black text-xl" />
                </div>
                <a href="tel:+919095691061">
                  <span className="text-sm md:text-base text-gray-800 font-medium">
                    +91 90956 91061
                  </span>
                </a>
              </div>
              <div className="flex items-center">
                <div className="p-3 bg-pink-100 rounded-full mr-4">
                  <FiClock className="text-black text-xl" />
                </div>
                <span className="text-sm md:text-base text-gray-800 font-medium">
                  Mon-Fri, 10 AM – 6 PM
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FaqSection;
