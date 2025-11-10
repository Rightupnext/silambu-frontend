import React from "react";
import { Row, Col, Card, Typography, Button, Space } from "antd";
import {
  CreditCardOutlined,
  SafetyCertificateOutlined,
  TruckOutlined,
  PhoneOutlined,
  FacebookFilled,
  InstagramFilled,
  YoutubeFilled,
} from "@ant-design/icons";

const { Text } = Typography;

export default function TopBanner() {
  return (
    <div style={{ background: "#f5f5f5" }}>
      {/* Top Orange Banner */}
      <div className="hidden">
        <Card
          bodyStyle={{
            padding: "8px 16px",
            background:
              "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 50%, #FFA726 100%)",
            color: "white",
          }}
          bordered={false}
        >
          <Row justify="space-between" align="middle" gutter={[16, 12]} wrap>
            {/* Payment Icons */}
            <Col xs={24} sm={24} md={12}>
              <Space wrap size="small" align="center">
                <Button
                  type="default"
                  size="small"
                  className="poppins-semibold"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <CreditCardOutlined /> VISA
                </Button>
                <Button
                  type="default"
                  size="small"
                  className="poppins-semibold"
                  style={{ color: "#EB001B" }}
                >
                  Mastercard
                </Button>
                <Button type="default" size="small" className="poppins-semibold">
                  GPay
                </Button>
                <Button type="default" size="small" className="poppins-semibold">
                  Paytm
                </Button>
                <Text className="poppins-regular" strong style={{ display: "flex", alignItems: "center" }}>
                  <SafetyCertificateOutlined /> 100% SECURE PAYMENTS
                </Text>
              </Space>
            </Col>

            {/* Delivery Info */}
            <Col xs={24} sm={12} md={8}>
              <Space direction="vertical" size={4} style={{ display: "flex", alignItems: "flex-start" }}>
                <Text className="poppins-regular" strong style={{ color: "white", fontSize: "12px" }}>
                  <TruckOutlined /> DELIVERY ACROSS INDIA <PhoneOutlined /> +91 90956 91061
                </Text>
              </Space>
            </Col>

            {/* Social Icons */}
            <Col xs={24} sm={12} md={4}>
              <Space size="small">
                <Button
                  shape="circle"
                  style={{ background: "#1877f2", color: "white" }}
                  icon={<FacebookFilled />}
                />
                <Button
                  shape="circle"
                  style={{ background: "#E4405F", color: "white" }}
                  icon={<InstagramFilled />}
                />
                <Button
                  shape="circle"
                  style={{ background: "#FF0000", color: "white" }}
                  icon={<YoutubeFilled />}
                />
              </Space>
            </Col>
          </Row>
        </Card>
      </div>

      {/* Promo Banner */}

      <div className="w-full bg-[#14317f] text-white py-2 overflow-hidden">
        <div className="marquee-wrapper">
          <div className="marquee-content">
            <span className="mx-4">Free Shipping above ₹1200</span>
            <span className="mx-4">Buy 2 @ ₹999</span>
            <span className="mx-4">Free Shipping above ₹1200</span>
            <span className="mx-4">Buy 2 @ ₹999</span>
            <span className="mx-4">Free Shipping above ₹1200</span>
            <span className="mx-4">Buy 2 @ ₹999</span>
            {/* duplicate content for seamless loop */}
            <span className="mx-4">Free Shipping above ₹1200</span>
            <span className="mx-4">Buy 2 @ ₹999</span>
            <span className="mx-4">Free Shipping above ₹1200</span>
            <span className="mx-4">Buy 2 @ ₹999</span>
          </div>
        </div>
      </div>


    </div>
  );
}
