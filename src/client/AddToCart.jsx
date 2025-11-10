import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Row,
  Col,
  Typography,
  Button,
  Divider,
  Image,
  Input,
  Popconfirm,
  Form,
  notification,
} from "antd";
import { FaTrash } from "react-icons/fa";
import { UserOutlined, MailOutlined, PhoneOutlined, EnvironmentOutlined, FlagOutlined, NumberOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCartThunk, updateQuantity } from "../store/slice/CartSlice";
import { token } from "../auth/index";
import axiosInstance from "../store/axiosInstance";
const { Title, Text } = Typography;

export default function AddToCartAntd() {
  const quantityError = useSelector(state => state.cart.quantityError);
  const dispatch = useDispatch();
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const cart = useSelector((state) => state.cart.items);
  const { selectedProduct, products } = useSelector((state) => state.product);
  const userid = token.getUser();
  const [customerInfo, setCustomerInfo] = useState({
    id: userid.id,
    name: userid.username || "",
    email: userid.email || "",
    phone: userid.phone || "",
    address: "",
    state: "",
    city: "",
    pin: "",
  });
  // Load saved customer info
  useEffect(() => {
    const savedCustomer = localStorage.getItem("customerInfo");
    if (savedCustomer) setCustomerInfo(JSON.parse(savedCustomer));
  }, []);

  // Handle customer info changes
  const handleInputChange = (field, value) => {
    const updated = { ...customerInfo, [field]: value };
    setCustomerInfo(updated);
    localStorage.setItem("customerInfo", JSON.stringify(updated));
  };

  // Remove item
  const handleRemove = (index) => {
    dispatch(removeFromCartThunk(index));
  };

  // Subtotal with "2 items for 999" across all products
  const subtotal = (() => {
    const allItems = [];
    cart.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        allItems.push(item.discountedPrice);
      }
    });

    allItems.sort((a, b) => b - a); // optional: highest price first

    let sum = 0;
    for (let i = 0; i < allItems.length; i += 2) {
      if (i + 1 < allItems.length) {
        // Pair of 2 items = 999
        sum += 999;
      } else {
        // Single leftover item pays normal price
        sum += allItems[i];
      }
    }
    return sum;
  })();

  // Shipping logic
  let shipping = 0;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (totalItems === 1) shipping = 40;
  else if (totalItems === 2) shipping = 50;
  else shipping = 0; // free shipping for 3+ items

  const tax = 4; // flat tax
  const total = subtotal + shipping;

useEffect(() => {
  const totals = {
    subtotal: subtotal.toFixed(2),
    shipping: shipping.toFixed(2),
    total: total.toFixed(2),
  };
  localStorage.setItem("orderTotals", JSON.stringify(totals));
}, [subtotal, shipping, total]);



  // Checkout
  const handleCheckout = async () => {
    const customer = JSON.parse(localStorage.getItem("customerInfo"));
    // Check required fields
    if (
      !customer ||
      !customerInfo.name ||
      !customerInfo.email ||
      !customerInfo.phone ||
      !customerInfo.address ||
      !customerInfo.city ||
      !customerInfo.state ||
      !customerInfo.pin ||
      cart.length === 0
    ) {
      notification.warning({
        message: "Missing Information",
        description: "Please fill all customer and cart details before checkout.",
      });
      return;
    }

    // Phone number must be exactly 10 digits
    if (!/^[0-9]{10}$/.test(customerInfo.phone)) {
      notification.warning({
        message: "Invalid Phone Number",
        description: "Phone number must be exactly 10 digits.",
      });
      return;
    }


    try {
      const initiateRes = await axiosInstance.post("/order/initiate", { amount: total });
      const { orderId, checkoutUrl } = initiateRes.data;
      localStorage.setItem("phonepe_order_id", orderId);
      window.location.href = checkoutUrl;
    } catch (err) {
      console.error("Payment initiation failed:", err);
      alert("Failed to initiate payment");
    }
  };

  return (
    <div className="container mx-auto px-4 sm:mt-[150px] mt-[100px]">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="py-6">
        <Row gutter={[24, 24]} justify="center" wrap>
          {/* Cart Items */}
          <Col xs={24} lg={16}>
            <Title level={4}>Your Cart</Title>
            {cart.length === 0 ? (
              <Text type="secondary">Your cart is empty.</Text>
            ) : (
              cart.map((item, index) => (
                <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}-${index}`} className="mb-4">
                  <Row gutter={[16, 16]} align="middle" wrap>
                    <Col xs={24} sm={6} className="text-center">
                      <Image
                        src={`${backendUrl}/uploads/${item.image[0]}`}
                        alt={item.product_name}
                        width="100%"
                        preview={false}
                        className="rounded mx-auto object-cover"
                      />
                    </Col>
                    <Col xs={24} sm={16}>
                      <Text strong>{item.product_name}</Text>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-gray-500">Size:</span>
                        <Button disabled className="!w-8 !h-8 !p-0 !rounded-md text-sm !bg-black !text-white !border-black">
                          {item.selectedSize}
                        </Button>
                      </div>
                      {/* <div className="flex items-center gap-2 mt-2">
                        <span className="text-gray-500">Color:</span>
                        <div
                          style={{ backgroundColor: item.selectedColor?.toLowerCase(), width: 32, height: 32, borderRadius: 4 }}
                          title={item.selectedColor}
                        ></div>
                        <span className="capitalize text-sm text-gray-700">{item.selectedColor}</span>
                      </div> */}
                      <div className="mt-2 text-black font-semibold">
                        ₹<Text delete style={{ color: "#B03A66", fontSize: 15, marginRight: 8 }}>{item.price}</Text>
                        <Text strong style={{ color: "#B03A66", fontSize: 20, fontWeight: "bold" }}>
                          {item.discountedPrice}
                        </Text>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <Button size="small" onClick={() => dispatch(updateQuantity({ index, delta: -1 }))}>−</Button>
                        <Text>{item.quantity}</Text>
                        <Button size="small" onClick={() => dispatch(updateQuantity({ index, delta: 1 }))}>+</Button>
                      </div>
                      {quantityError[index] && (
                        <Text type="danger" style={{ fontSize: 13 }}>
                          {quantityError[index]}
                        </Text>
                      )}
                    </Col>
                    <Col xs={24} sm={2} className="text-center">
                      <Popconfirm title="Remove this item?" onConfirm={() => handleRemove(index)} okText="Yes" cancelText="No">
                        <FaTrash className="cursor-pointer text-red-500 mt-2 text-2xl float-end" />
                      </Popconfirm>
                    </Col>
                  </Row>
                  <Divider />
                </div>
              ))
            )}
          </Col>

          {/* Checkout Summary */}
          <Col xs={24} lg={8}>
            <div className="bg-[#eff1f2] p-6 rounded shadow-sm">
              <Title level={5}>Enter Details</Title>
              <Form layout="vertical">
                <Form.Item
                  label="Full Name"
                  rules={[{ required: true, message: "Please enter full name" }]}
                >
                  <Input
                    prefix={<UserOutlined />}
                    value={customerInfo.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </Form.Item>

                <Form.Item
                  label="Email"
                  rules={[{ required: true, message: "Please enter email" }]}
                >
                  <Input
                    prefix={<MailOutlined />}
                    value={customerInfo.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </Form.Item>

                <Form.Item
                  label="Phone No."
                  rules={[
                    { required: true, message: "Please enter phone number" },
                    { pattern: /^[0-9]{10}$/, message: "Phone number must be exactly 10 digits" }
                  ]}
                >
                  <Input
                    prefix={<PhoneOutlined />}
                    maxLength={10}
                    value={customerInfo.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value.replace(/\D/g, ""))} // optional: restrict to numbers only
                  />
                </Form.Item>


                <Form.Item
                  label="City"
                  rules={[{ required: true, message: "Please enter city" }]}
                >
                  <Input
                    prefix={<EnvironmentOutlined />}
                    value={customerInfo.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                  />
                </Form.Item>

                <Form.Item
                  label="State"
                  rules={[{ required: true, message: "Please enter state" }]}
                >
                  <Input
                    prefix={<FlagOutlined />}
                    value={customerInfo.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                  />
                </Form.Item>

                <Form.Item
                  label="Pin"
                  rules={[{ required: true, message: "Please enter pin code" }]}
                >
                  <Input
                    prefix={<NumberOutlined />}
                    value={customerInfo.pin}
                    onChange={(e) => handleInputChange("pin", e.target.value)}
                  />
                </Form.Item>

                <Form.Item
                  label="Address"
                  rules={[{ required: true, message: "Please enter address" }]}
                >
                  <Input.TextArea
                    rows={3}
                    value={customerInfo.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                  />
                </Form.Item>
              </Form>


              <Divider />

              <div className="space-y-2 text-sm text-black">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold">₹{shipping.toFixed(2)}</span>
                </div>

                <Divider />
                <div className="flex justify-between text-base font-bold">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <Button type="primary" block size="large" className="mt-4" style={{ backgroundColor: "black" }} onClick={handleCheckout}>
                Checkout
              </Button>
            </div>
          </Col>
        </Row>
      </motion.div>
    </div>
  );
}
