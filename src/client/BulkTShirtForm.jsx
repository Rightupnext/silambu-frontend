import { useState } from 'react';
import { Form, Input, InputNumber, Select, Button, Card, Typography, message } from 'antd';
import { UserOutlined, PhoneOutlined, MailOutlined, ShoppingOutlined, GiftOutlined } from '@ant-design/icons';
import emailjs from "emailjs-com";

const { TextArea } = Input;
const { Title, Text } = Typography;

export default function BulkTShirtFormAntd() {
    const [form] = Form.useForm();
    const [formData, setFormData] = useState({ quantity: 25 });

    const categories = [
        'Corporate Event',
        'Industry Uniform',
        'School uniform',
        'Sports',
        'Marathon',
        'Temple event',
        'Team outing',
        'Brand',
        'Others'
    ];

    const SEND_MODE = import.meta.env.VITE_SEND_MODE;
    const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
    const defaultMsg = import.meta.env.VITE_WHATSAPP_MESSAGE || "New Bulk Order Enquiry";

    const onFinish = (values) => {
        setFormData(values);
        message.success('Processing your request...');

        const whatsappMessage = `
Bulk T-Shirt Order Enquiry
-----------------------------
Name: ${values.name}
Phone: ${values.phone}
Email: ${values.email}
City: ${values.city}
Address: ${values.address}
Quantity: ${values.quantity}
Category: ${values.category}
Remarks: ${values.remarks || "N/A"}

${defaultMsg}
        `;

        if (SEND_MODE === "whatsapp") {
            const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(url, "_blank");
        }
        else if (SEND_MODE === "email") {
            emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    name: values.name,
                    email: values.email,
                    city: values.city,
                    address: values.address,
                    quantity: values.quantity,
                    category: values.category,
                    remarks: values.remarks || "N/A",
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )
                .then(() => message.success("✅ Email sent successfully!"))
                .catch(() => message.error("❌ Failed to send email."));
        }
        else {
            message.error("❌ SEND_MODE not set. Add VITE_SEND_MODE=whatsapp or email in your .env");
        }
    };

    const onValuesChange = (_, allValues) => setFormData(allValues);

    return (
        <div className="min-h-screen mt-[60px] px-4 py-6 bg-[linear-gradient(to_bottom_right,#ebf4ff,#e0e7ff)]">
            <div className="max-w-[800px] mx-auto w-full">
                <div className="text-center mb-6 md:mb-8">
                    <ShoppingOutlined style={{ fontSize: 48, color: "#4f46e5", marginBottom: "1rem" }} />
                    <Title level={2} className="!text-lg md:!text-3xl">Bulk T-Shirt Order Form</Title>
                    <Text className="text-gray-600 text-sm md:text-base">
                        Customize your bulk order — Minimum 25 pieces
                    </Text>
                </div>

                <Card
                    bordered={false}
                    style={{
                        boxShadow: "0 4px 10px rgba(0,0,0,0.07)",
                        borderRadius: 12
                    }}
                    className="p-2 md:p-6"
                >
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        onValuesChange={onValuesChange}
                        initialValues={{ quantity: 25 }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Form.Item label="Full Name" name="name" rules={[{ required: true }]}>
                                <Input prefix={<UserOutlined />} placeholder="Full name" size="large" />
                            </Form.Item>

                            <Form.Item label="Phone" name="phone"
                                rules={[{ required: true }, { pattern: /^\d{10}$/, message: "10-digit phone" }]}>
                                <Input prefix={<PhoneOutlined />} placeholder="10-digit phone" size="large" />
                            </Form.Item>

                            <Form.Item label="Email" name="email"
                                rules={[{ required: true }, { type: "email" }]}>
                                <Input prefix={<MailOutlined />} placeholder="email@example.com" size="large" />
                            </Form.Item>

                            <Form.Item label="City" name="city" rules={[{ required: true }]}>
                                <Input placeholder="City" size="large" />
                            </Form.Item>

                            <Form.Item label="Quantity" name="quantity"
                                rules={[{ required: true }, { type: "number", min: 25 }]}
                                extra="Minimum 25 pcs"
                            >
                                <InputNumber min={25} style={{ width: "100%" }} size="large" />
                            </Form.Item>

                            <Form.Item label="Category" name="category" rules={[{ required: true }]}>
                                <Select placeholder="Select category" size="large" suffixIcon={<GiftOutlined />}>
                                    {categories.map((cat) => (
                                        <Select.Option key={cat} value={cat}>{cat}</Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </div>

                        <Form.Item label="Delivery Address" name="address" rules={[{ required: true }]}>
                            <TextArea rows={3} placeholder="Delivery address" size="large" />
                        </Form.Item>

                        <Form.Item label="Remarks" name="remarks">
                            <TextArea rows={3} placeholder="Color / printing / notes..." size="large" />
                        </Form.Item>

                        <Button
                            type="primary"
                            htmlType="submit"
                            block
                            size="large"
                            className="!h-[48px] !text-base font-semibold"
                        >
                            Submit Order
                        </Button>
                    </Form>
                </Card>
            </div>
        </div>
    );

}
