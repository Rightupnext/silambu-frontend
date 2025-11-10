import React from "react";

const ShippingPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-20 mt-[120px]">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Shipping Policy</h1>

        <p className="text-gray-700 mb-6">
          We aim to dispatch all orders promptly and deliver them within the estimated timeframe. 
          Orders are typically delivered within <span className="font-semibold">10–15 business days</span> from order confirmation and/or payment.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Important Notes:</h2>
        <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
          <li>Delivery time may vary depending on your location, courier performance, or unforeseen delays.</li>
          <li>Once shipped, tracking details will be shared via email or SMS.</li>
          <li>We are not responsible for delays caused by courier services or force majeure events (natural disasters, strikes, government restrictions).</li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Shipping Charges:</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Shipping fees (if applicable) are calculated at checkout.</li>
          <li>Free shipping may be available on select items or order values.</li>
        </ul>

        <div className="mt-8">
          <button
          style={{color:"white"}}
            onClick={() => window.history.back()}
            className="px-6 py-3 bg-[#072678] text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;
