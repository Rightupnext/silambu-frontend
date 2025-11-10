import React from "react";
import emailjs from "emailjs-com";
import { Form, Input, InputNumber, Select, Button, message } from "antd";
// Assuming you have a banner image in your src/assets folder
import bannerImage from "../assets/c1.jpeg";
import VideoBanner4 from "./VideoBanner4";
const { TextArea } = Input;
const ContactUs = () => {
  const [form] = Form.useForm();

  const SEND_MODE = import.meta.env.VITE_SEND_MODE; // 'whatsapp' or 'email'
  // 'whatsapp' or 'email'
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER; // your WhatsApp number

  const onFinish = (values) => {
    console.log("Form Data:", values);
    message.success("Processing your request...");

    if (SEND_MODE === "whatsapp") {
      // Construct a simple WhatsApp message
      const whatsappMessage = `Name: ${values.firstName} ${values.lastName}
Phone: ${values.phone}
Email: ${values.email}
Subject: ${values.subject}
Message: ${values.message || "N/A"}`;

      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;
      window.open(url, "_blank");
    } else if (SEND_MODE === "email") {
      emailjs
        .send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          values,
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
        .then(() => {
          message.success("✅ Email sent successfully!");
          form.resetFields();
        })
        .catch(() => {
          message.error("❌ Failed to send email.");
        });
    } else {
      message.error(
        "❌ SEND_MODE not configured. Please set VITE_REACT_APP_SEND_MODE."
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#ead4c9] via-white to-[#f2e8e3]">
      {/* Banner Section */}

      <div
        className="mt-[112px] md:mt-[150px] lg:mt-[148px] relative h-[160px] sm:h-[300px] md:h-[360px] lg:h-[450px] xl:h-[500px] 2xl:h-[700px] bg-cover bg-center bg-no-repeat  sm:mt-[100px] "
        style={{ backgroundImage: `url(${bannerImage})` }}
      ></div>

      {/* Main Content Area */}
      <div className="flex-1 container mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-12">
        {/* Contact Info Section */}
        <div className="my-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800">
            Contact Us
          </h2>
          <div className="mt-6 p-4 sm:p-6 lg:p-8 bg-[#f2e8e3] mx-auto max-w-xl rounded-lg shadow-md">
            <h3 className="text-lg sm:text-xl font-medium text-gray-700">
              Reach Us
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm md:text-base mt-1">
              Mon-Fri, 10 AM – 6 PM
            </p>
            <div className="mt-4 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              {/* Email */}
              <div className="flex items-center space-x-2 text-sm sm:text-base md:text-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <a href="mailto:support@thirdborn.in"><span className="text-gray-700">support@thirdborn.in</span></a>
              </div>
              {/* Phone */}
              <div className="flex items-center space-x-2 text-sm sm:text-base md:text-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.774a11.096 11.096 0 005.158 5.158l.774-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-11a1 1 0 01-1-1v-14z" />
                </svg>
                <a href="tel:+919095691061"><span className="text-gray-700">+91 90956 91061</span></a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="my-8 text-center">
          <div className="mt-6 p-4 sm:p-6 lg:p-8 mx-auto max-w-4xl bg-[#f2e8e3] rounded-lg shadow-md">
            <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-gray-700">
              Any Queries
            </h3>
            <Form
              form={form}
              onFinish={onFinish}
              layout="vertical"
              className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <Form.Item
                name="firstName"
                rules={[{ required: true, message: "Please enter your first name" }]}
              >
                <Input placeholder="First Name" className="p-3 text-sm sm:text-base" />
              </Form.Item>

              <Form.Item
                name="lastName"
                rules={[{ required: true, message: "Please enter your last name" }]}
              >
                <Input placeholder="Last Name" className="p-3 text-sm sm:text-base" />
              </Form.Item>

              <Form.Item
                name="email"
                rules={[
                  { required: true, message: "Please enter your email" },
                  { type: "email", message: "Invalid email address" },
                ]}
              >
                <Input placeholder="Email Address" className="p-3 text-sm sm:text-base" />
              </Form.Item>

              <Form.Item
                name="phone"
                rules={[{ required: true, message: "Please enter your phone number" }]}
              >
                <Input placeholder="Mobile Number" className="p-3 text-sm sm:text-base" />
              </Form.Item>

              <Form.Item
                name="subject"
                rules={[{ required: true, message: "Please enter the subject" }]}
                className="col-span-1 md:col-span-2"
              >
                <Input placeholder="Subject" className="p-3 text-sm sm:text-base" />
              </Form.Item>

              <Form.Item
                name="message"
                rules={[{ required: true, message: "Please enter your message" }]}
                className="col-span-1 md:col-span-2"
              >
                <TextArea rows={4} placeholder="Message" className="p-3 text-sm sm:text-base" />
              </Form.Item>

              <Form.Item className="col-span-1 md:col-span-2">
                <Button
                  style={{ backgroundColor: "#072678" }}
                  type="primary"
                  htmlType="submit"
                  className="bg-[#072678] hover:bg-[#587ad6] text-white font-medium py-3 px-6 rounded-md w-full"
                >
                  Submit
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
      {/* <VideoBanner4 /> */}
      {/* Footer Section */}
      <footer className="w-full bg-gray-900 text-white py-4">
        <div className="container mx-auto flex flex-wrap justify-center text-center text-xs sm:text-sm md:text-base lg:text-lg space-x-2 sm:space-x-4">
          <span>Timeless Style</span>
          <span className="hidden sm:inline">|</span>
          <span>Confidence Fit</span>
          <span className="hidden sm:inline">|</span>
          <span>Timeless Style</span>
          <span className="hidden sm:inline">|</span>
          <span>Confidence Fit</span>
        </div>
      </footer>
    </div>
  );
};

export default ContactUs;
