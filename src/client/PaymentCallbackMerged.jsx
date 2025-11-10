import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Typography, Divider, Button, Spin } from "antd";
import axiosInstance from "../store/axiosInstance";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import CryptoJS from "crypto-js";
const SECRET_KEY = import.meta.env.VITE_SECRET_KEY;
const isEncryptionEnabled = import.meta.env.VITE_ENCRYPT === "true";
const { Title, Text } = Typography;

const PaymentCallback = () => {
  const decryptData = (ciphertext) => {
    try {
      if (!isEncryptionEnabled) return JSON.parse(ciphertext);
      const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);
      return JSON.parse(decrypted);
    } catch {
      console.warn("🧹 Cart decryption failed — clearing old data");
      localStorage.removeItem("cartItems");
      return [];
    }
  };
  const location = useLocation();

  const [loading, setLoading] = useState(true);
  const [customer, setCustomer] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [phonepeOrderId, setPhonepeOrderId] = useState(null);
  const [totalAmounts, setTotalAmounts] = useState({
    subtotal: 0,
    shipping: 2,
    tax: 4,
    total: 0,
  });

  // ✅ Prevent multiple execution (React Strict Mode / re-renders)
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;
    const params = new URLSearchParams(location.search);
    const orderId = params.get("orderId");

    if (!orderId) {
      alert("Missing orderId — redirecting to home");
      window.location.href = "/";
      return;
    }
    setPhonepeOrderId(orderId);
    const processPayment = async () => {
      try {
        // 1️⃣ Verify payment status
        let attempts = 0;
        let paymentSuccess = false;

        while (attempts < 5) {
          const res = await axiosInstance.get(`/order/verify`, { params: { orderId } });
          if (res.data.status === "done") {
            paymentSuccess = true;
            break;
          }
          attempts++;
          await new Promise((r) => setTimeout(r, 2000));
        }

        if (!paymentSuccess) {
          alert("⚠️ Payment not completed or expired");
          window.location.href = "/";
          return;
        }

        alert("✅ Payment verification successful!");
        // 2️⃣ Load encrypted local data safely
        const customerData = localStorage.getItem("customerInfo");
        const cartData = localStorage.getItem("cartItems");

        const savedCustomer = customerData ? decryptData(customerData) : null;
        const savedCartItems = cartData ? decryptData(cartData) : [];
        const totalsData = localStorage.getItem("orderTotals");
        if (!savedCustomer || !savedCartItems.length) {
          alert("⚠️ Order data missing. Redirecting...");
          window.location.href = "/";
          return;
        }

        setCustomer(savedCustomer);
        setCartItems(savedCartItems);

        // ✅ Get totals from localStorage
        const savedTotals = totalsData ? JSON.parse(totalsData) : null;

        if (!savedTotals) {
          alert("⚠️ Totals missing. Redirecting...");
          window.location.href = "/";
          return;
        }

        // ✅ Convert and assign values
        const subtotal = parseFloat(savedTotals.subtotal);
        const shipping = parseFloat(savedTotals.shipping);
        const tax = 0; // you removed tax UI so keep 0
        const total = parseFloat(savedTotals.total);

        // ✅ Update UI state
        setTotalAmounts({ subtotal, shipping, tax, total });

        // ✅ Send to backend
        await axiosInstance.post("/order/payment-success", {
          customer: savedCustomer,
          cartItems: savedCartItems,
          subtotal,
          shipping,
          tax,
          total,
          phonepe_order_id: orderId,
          payment_status: "done",
        });


        alert("✅ Order saved successfully!");
        // 5️⃣ Cleanup
        localStorage.removeItem("cartItems");
        localStorage.removeItem("customerInfo");
        localStorage.removeItem("phonepe_order_id");
        setLoading(false);
      } catch (err) {
        console.error("❌ Payment Processing Error:", err);
        alert("❌ Payment verification failed. Redirecting...");
        window.location.href = "/";
      }
    };

    processPayment();
  }, [location]);

  // Generate PDF invoice
  const handleDownloadInvoice = () => {
    const doc = new jsPDF("p", "pt", "a4");
    const invoice = document.getElementById("invoice");

    html2canvas(invoice, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdfWidth = doc.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      let position = 0;
      doc.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);

      // Handle multi-page PDF
      const pageHeight = doc.internal.pageSize.getHeight();
      if (pdfHeight > pageHeight) {
        let remainingHeight = pdfHeight - pageHeight;
        while (remainingHeight > 0) {
          position = -remainingHeight;
          doc.addPage();
          doc.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
          remainingHeight -= pageHeight;
        }
      }

      doc.save(`Invoice_${phonepeOrderId}.pdf`);
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spin size="large" tip="Verifying payment..." />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 mt-20">
      <div id="invoice" style={{ padding: "20px", backgroundColor: "#fff" }}>
        <Title level={2} style={{ color: "#0B3D91" }}>
          Thank you for your order!
        </Title>

        <Text strong>Order ID: {phonepeOrderId || "N/A"}</Text>
        <Divider />

        {customer && (
          <>
            <Title level={4}>Customer Details</Title>
            <Text>Name: {customer.name}</Text>
            <br />
            <Text>Email: {customer.email}</Text>
            <br />
            <Text>Phone: {customer.phone}</Text>
            <br />
            <Text>Address: {customer.address}</Text>
            <Divider />
          </>
        )}

        <Title level={4}>Order Summary</Title>
        {cartItems.length ? (
          cartItems.map((item, index) => (
            <div key={index} className="mb-2">
              <Text>
                {item.product_name} x {item.quantity} = ₹
                {(item.discountedPrice * item.quantity).toFixed(2)}
              </Text>
            </div>
          ))
        ) : (
          <Text type="secondary">Cart items not available.</Text>
        )}
        <Divider />
        <div className="flex justify-between">
          <Text>Subtotal:</Text>
          <Text>₹{totalAmounts.subtotal.toFixed(2)}</Text>
        </div>
        <div className="flex justify-between">
          <Text>Shipping:</Text>
          <Text>₹{totalAmounts.shipping.toFixed(2)}</Text>
        </div>
        {/* <div className="flex justify-between">
          <Text>Tax:</Text>
          <Text>₹{totalAmounts.tax.toFixed(2)}</Text>
        </div> */}
        <Divider />
        <div className="flex justify-between">
          <Text strong>Total:</Text>
          <Text strong>₹{totalAmounts.total.toFixed(2)}</Text>
        </div>
      </div>

      <div className="flex mt-6 space-x-4">
        {/* <Button type="primary" size="large" onClick={handleDownloadInvoice}>
          Download Invoice (PDF)
        </Button> */}
        <Button
          type="primary"
          size="large"
          style={{ backgroundColor: "black" }}
          onClick={() => (window.location.href = "/")} // Reload homepage
        >
          Continue Shopping
        </Button>
      </div>
    </div>
  );
};

export default PaymentCallback;
