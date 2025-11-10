import handWashIcon from "../assets/about/a6.png";
import machineIcon from "../assets/about/a7.png";
import detergentIcon from "../assets/about/a8.png";
import banner from "../assets/about/aboutbanner.png";

const CareInstructions = () => {
  const careInstructions = [
    {
      icon: handWashIcon,
      text: "Hand wash in cold water for best results.",
      color: "bg-yellow-400",
    },
    {
      icon: machineIcon,
      text: "If using washing machine, Turn leggings inside out.",
      color: "bg-red-500",
    },
    {
      icon: detergentIcon,
      text: "Use a mild detergent.",
      color: "bg-blue-500",
    },
  ];

  return (
    <div className="font-sans text-gray-800 antialiased">
      {/* Care Instructions Section */}
      {/* <div className="relative bg-[#f4e6e0] mx-auto py-12 md:py-16 px-4 rounded-t-[100px] md:rounded-t-[200px]">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-10">
          Care Instructions
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
          {careInstructions.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center max-w-[200px]"
            >
              <div
                className={`w-16 h-16 md:w-20 md:h-20 ${item.color} rounded-xl flex items-center justify-center p-3`}
              >
                <img
                  src={item.icon}
                  alt="Care Icon"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="mt-4 text-sm md:text-base font-medium leading-tight">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div> */}
      <img src={banner} className=""/>

      {/* Bottom Repeating Text Bar */}
      <div className="w-full bg-[#14317f] text-white py-2 overflow-hidden">
        <div className="marquee-wrapper text-sm md:text-base font-semibold">
           <div className="marquee-content">
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          <span className="mx-4">Timeless Style Confidence Fit</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareInstructions;
