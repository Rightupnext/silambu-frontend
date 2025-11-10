// pages/OrderConfirmation.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Typography, Divider } from "antd";

const { Title, Text } = Typography;

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      // Get order details from localStorage
      const customer = JSON.parse(localStorage.getItem("customerInfo"));
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
      const subtotal = Number(localStorage.getItem("subtotal")) || 0;
      const shipping = Number(localStorage.getItem("shipping")) || 0;
      const tax = Number(localStorage.getItem("tax")) || 0;
      const total = Number(localStorage.getItem("total")) || 0;
      const phonepe_order_id = localStorage.getItem("phonepe_order_id");

      if (!customer && !cartItems.length) {
        navigate("/"); // redirect if no info
        return;
      }

      setOrder({
        customer,
        cartItems,
        subtotal,
        shipping,
        tax,
        total,
        phonepe_order_id,
      });

      // Optionally clear localStorage after showing confirmation
      localStorage.removeItem("cartItems");
      localStorage.removeItem("customerInfo");
      localStorage.removeItem("subtotal");
      localStorage.removeItem("shipping");
      localStorage.removeItem("tax");
      localStorage.removeItem("total");
      localStorage.removeItem("phonepe_order_id");
    } catch (err) {
      console.error("Failed to load order info:", err);
      // navigate("/"); // fallback
    }
  }, [navigate]);

  if (!order) {
    return <div>Loading order details...</div>;
  }

  const {
    customer,
    cartItems,
    subtotal,
    shipping,
    tax,
    total,
    phonepe_order_id,
  } = order;

  return (
    <div className="container mx-auto px-4 mt-20">
      <Title level={2} style={{ color: "#0B3D91" }}>
        Thank you for your order!
      </Title>
      <Text strong>Order ID: {phonepe_order_id || "N/A"}</Text>
      <Divider />

      {customer ? (
        <>
          <Title level={4}>Customer Details</Title>
          <Text>Name: {customer.name || "N/A"}</Text>
          <br />
          <Text>Email: {customer.email || "N/A"}</Text>
          <br />
          <Text>Phone: {customer.phone || "N/A"}</Text>
          <br />
          <Text>Address: {customer.address || "N/A"}</Text>
          <Divider />
        </>
      ) : (
        <Text type="secondary">Customer details not available.</Text>
      )}

      <Title level={4}>Order Summary</Title>
      {cartItems.length ? (
        cartItems.map((item, index) => (
          <div key={index} className="mb-2">
            <Text>
              {item.product_name} x {item.quantity} = ₹
              {item.discountedPrice * item.quantity}
            </Text>
          </div>
        ))
      ) : (
        <Text type="secondary">Cart items not available.</Text>
      )}
      <Divider />
      <div className="flex justify-between">
        <Text>Subtotal:</Text>
        <Text>₹{subtotal.toFixed(2)}</Text>
      </div>
      <div className="flex justify-between">
        <Text>Shipping:</Text>
        <Text>₹{shipping.toFixed(2)}</Text>
      </div>
      <div className="flex justify-between">
        <Text>Tax:</Text>
        <Text>₹{tax.toFixed(2)}</Text>
      </div>
      <Divider />
      <div className="flex justify-between">
        <Text strong>Total:</Text>
        <Text strong>₹{total.toFixed(2)}</Text>
      </div>

      <Button
        type="primary"
        size="large"
        className="mt-6"
        onClick={() => navigate("/")}
        style={{ backgroundColor: "black" }}
      >
        Continue Shopping
      </Button>
    </div>
  );
};

export default OrderConfirmation;
