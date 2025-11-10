import React, { useState } from 'react';
import { FiPackage, FiUser, FiMapPin, FiDollarSign, FiSave, FiPlus, FiTrash2 } from 'react-icons/fi';

export default function DelhiveryOrderForm() {
  const [shipments, setShipments] = useState([
    {
      client_ref: "1",
      name: "Admin",
      phone: "9944943241",
      email: "admin@gmail.com",
      address: "coimbatore",
      pin: "657738434",
      city: "theni",
      state: "tamilnadu",
      cod_amount: 0,
      mode: "Prepaid",
      weight: 0.5,
      length: 10,
      breadth: 5,
      height: 5,
      product_value: 999,
      pickup_location: "WAREHOUSE_01",
      comments: "Handle with care"
    }
  ]);

  const [activeTab, setActiveTab] = useState(0);

  const handleInputChange = (index, field, value) => {
    const updatedShipments = [...shipments];
    updatedShipments[index][field] = value;
    setShipments(updatedShipments);
  };

  const addNewShipment = () => {
    setShipments([...shipments, {
      client_ref: (shipments.length + 1).toString(),
      name: "",
      phone: "",
      email: "",
      address: "",
      pin: "",
      city: "",
      state: "",
      cod_amount: 0,
      mode: "Prepaid",
      weight: 0.5,
      length: 10,
      breadth: 5,
      height: 5,
      product_value: 0,
      pickup_location: "",
      comments: ""
    }]);
    setActiveTab(shipments.length);
  };

  const removeShipment = (index) => {
    if (shipments.length > 1) {
      const updatedShipments = shipments.filter((_, i) => i !== index);
      setShipments(updatedShipments);
      setActiveTab(Math.max(0, activeTab - 1));
    }
  };

  const handleSubmit = () => {
    const payload = { shipments };
    console.log('Delhivery Payload:', JSON.stringify(payload, null, 2));
    alert('Order details saved! Check console for JSON payload.');
  };

  const currentShipment = shipments[activeTab];

  return (
    <div className="bg-gradient-to-br  p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <FiPackage className="w-8 h-8" /> Delhivery Order Management
            </h1>
            <p className="mt-2 text-blue-100">Update order, product, and customer details</p>
          </div>

          {/* Shipment Tabs */}
          <div className="flex items-center gap-2 p-4 bg-gray-50 border-b overflow-x-auto">
            {shipments.map((shipment, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === index
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
              >
                Order {shipment.client_ref}
                {shipments.length > 1 && (
                  <FiTrash2
                    className="w-4 h-4 hover:text-red-400"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeShipment(index);
                    }}
                  />
                )}
              </button>
            ))}
            <button
              onClick={addNewShipment}
              className="px-4 py-2 rounded-lg font-medium bg-green-500 text-white hover:bg-green-600 transition-all flex items-center gap-2"
            >
              <FiPlus className="w-4 h-4" /> Add Order
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Details */}
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-4">
                <FiUser className="w-5 h-5 text-blue-600" /> Customer Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['client_ref', 'name', 'phone', 'email'].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} *
                    </label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      value={currentShipment[field]}
                      onChange={(e) => handleInputChange(activeTab, field, e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Address Details */}
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-4">
                <FiMapPin className="w-5 h-5 text-blue-600" /> Delivery Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                  <textarea
                    value={currentShipment.address}
                    onChange={(e) => handleInputChange(activeTab, 'address', e.target.value)}
                    rows="2"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                {['city', 'state', 'pin', 'pickup_location'].map(field => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} *
                    </label>
                    <input
                      type="text"
                      value={currentShipment[field]}
                      onChange={(e) => handleInputChange(activeTab, field, e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-4">
                <FiPackage className="w-5 h-5 text-blue-600" /> Product & Package
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['weight', 'length', 'breadth', 'height', 'product_value'].map(field => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} *
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={currentShipment[field]}
                      onChange={(e) => handleInputChange(activeTab, field, parseFloat(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Details */}
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-4">
                <FiDollarSign className="w-5 h-5 text-blue-600" /> Payment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Payment Mode *</label>
                  <select
                    value={currentShipment.mode}
                    onChange={(e) => handleInputChange(activeTab, 'mode', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Prepaid">Prepaid</option>
                    <option value="COD">COD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">COD Amount (₹)</label>
                  <input
                    type="number"
                    value={currentShipment.cod_amount}
                    onChange={(e) => handleInputChange(activeTab, 'cod_amount', parseFloat(e.target.value))}
                    disabled={currentShipment.mode === 'Prepaid'}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                  />
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
              <textarea
                value={currentShipment.comments}
                onChange={(e) => handleInputChange(activeTab, 'comments', e.target.value)}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Submit Button */}
            <div className="col-span-1 md:col-span-2">
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <FiSave className="w-5 h-5" /> Save & Generate JSON
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
