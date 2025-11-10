import React from 'react';
import { Page, Text, View, Document, StyleSheet, Svg, Path,Image } from '@react-pdf/renderer';
import invoice_logo from '../assets/invoice_logo.png'
// Create styles matching the screenshot
const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    padding: 0,
    fontFamily: 'Helvetica',
  },
  // Header
  header: {
    backgroundColor: '#4169E1',
    padding: '25 40',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    color: '#FFFFFF',
  },
  invoiceTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    // marginBottom: 4,
  },
  orderNumber: {
    fontSize: 11,
    color: '#E6F0FF',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  companyName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  companyInfo: {
    fontSize: 9,
    color: '#E6F0FF',
    marginBottom: 2,
  },
  logo: {
    width: 120,
    height: 50,
    // marginBottom: 8,
  },
  // Content
  content: {
    padding: '30 40',
  },
  // Bill To Section
  billToSection: {
    marginBottom: 25,
  },
  sectionLabel: {
    fontSize: 9,
    color: '#666666',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  customerName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 6,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  iconContainer: {
    width: 12,
    height: 12,
    marginRight: 6,
  },
  contactText: {
    fontSize: 10,
    color: '#333333',
  },
  // Invoice Details Section
  invoiceDetailsSection: {
    marginBottom: 25,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 10,
    color: '#666666',
  },
  detailValue: {
    fontSize: 10,
    color: '#000000',
    fontWeight: 'bold',
  },
  statusBadge: {
    fontSize: 10,
    color: '#059669',
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  // Table
  table: {
    marginTop: 25,
    marginBottom: 30,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 10,
    marginBottom: 2,
  },
  tableHeaderCell: {
    fontSize: 9,
    color: '#666666',
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  tableCell: {
    fontSize: 10,
    color: '#333333',
  },
  productName: {
    fontSize: 11,
    color: '#000000',
    marginBottom: 3,
  },
  productCode: {
    fontSize: 9,
    color: '#999999',
  },
  // Column widths
  colItem: { width: '35%' },
  colSize: { width: '13%', textAlign: 'center' },
  colColor: { width: '13%', textAlign: 'center' },
  colQty: { width: '13%', textAlign: 'center' },
  colPrice: { width: '13%', textAlign: 'right' },
  colTotal: { width: '13%', textAlign: 'right' },
  // Summary
  summarySection: {
    marginTop: 20,
    alignItems: 'flex-end',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '40%',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 10,
    color: '#666666',
  },
  summaryValue: {
    fontSize: 10,
    color: '#000000',
    textAlign: 'right',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '40%',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
  },
  totalValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'right',
  },
  // Payment Box
  paymentBox: {
    backgroundColor: '#F0F9FF',
    padding: 15,
    marginTop: 25,
    marginBottom: 30,
  },
  paymentTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentTitleText: {
    fontSize: 10,
    color: '#000000',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  paymentDetail: {
    fontSize: 9,
    color: '#333333',
    marginBottom: 3,
  },
  paymentStatusText: {
    fontSize: 9,
    color: '#059669',
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  // Footer
  footer: {
    marginTop: 40,
    // paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 6,
  },
  footerText: {
    fontSize: 9,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 3,
  },
  footerContact: {
    fontSize: 9,
    color: '#666666',
    marginTop: 4,
  },
});

// Icon Components using SVG
const EmailIcon = () => (
  <Svg width="12" height="12" viewBox="0 0 24 24" style={styles.iconContainer}>
    <Path 
      d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" 
      stroke="#666666" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);

const PhoneIcon = () => (
  <Svg width="12" height="12" viewBox="0 0 24 24" style={styles.iconContainer}>
    <Path 
      d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z" 
      stroke="#666666" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);

const LocationIcon = () => (
  <Svg width="12" height="12" viewBox="0 0 24 24" style={styles.iconContainer}>
    <Path 
      d="M17.657 16.657L13.414 20.9C13.039 21.2746 12.5306 21.4851 12 21.4851C11.4694 21.4851 10.961 21.2746 10.586 20.9L6.343 16.657C5.22422 15.5381 4.46234 14.1127 4.15369 12.5608C3.84504 11.009 4.00349 9.40047 4.60901 7.93853C5.21452 6.4766 6.2399 5.22726 7.55548 4.34824C8.87107 3.46921 10.4178 3 12 3C13.5822 3 15.1289 3.46921 16.4445 4.34824C17.7601 5.22726 18.7855 6.4766 19.391 7.93853C19.9965 9.40047 20.155 11.009 19.8463 12.5608C19.5377 14.1127 18.7758 15.5381 17.657 16.657V16.657Z" 
      stroke="#666666" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
    <Path 
      d="M15 11C15 12.6569 13.6569 14 12 14C10.3431 14 9 12.6569 9 11C9 9.34315 10.3431 8 12 8C13.6569 8 15 9.34315 15 11Z" 
      stroke="#666666" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);

const CreditCardIcon = () => (
  <Svg width="14" height="14" viewBox="0 0 24 24" style={{ marginRight: 2 }}>
    <Path 
      d="M3 10H21M7 15H8M12 15H13M6 19H18C18.5304 19 19.0391 18.7893 19.4142 18.4142C19.7893 18.0391 20 17.5304 20 17V7C20 6.46957 19.7893 5.96086 19.4142 5.58579C19.0391 5.21071 18.5304 5 18 5H6C5.46957 5 4.96086 5.21071 4.58579 5.58579C4.21071 5.96086 4 6.46957 4 7V17C4 17.5304 4.21071 18.0391 4.58579 18.4142C4.96086 18.7893 5.46957 19 6 19Z" 
      stroke="#000000" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);

// Invoice Document Component - EXPORTED
export const InvoiceDocument = ({ orderData }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getPaymentMethod = () => {
    if (orderData?.phonepe_payment_status === "done") {
      return "PhonePe";
    } else if (orderData?.razor_payment === "success") {
      return "Razorpay";
    }
    return "Pending";
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image src={invoice_logo} style={styles.logo} />
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <Text style={styles.orderNumber}>Order #{orderData?.id}</Text>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.companyName}>ThirdBorn</Text>
            <Text style={styles.companyInfo}>Your Business Address</Text>
            <Text style={styles.companyInfo}>City, State, ZIP</Text>
            <Text style={styles.companyInfo}>Phone: +91 90956 91061</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Bill To */}
          <View style={styles.billToSection}>
            <Text style={styles.sectionLabel}>BILL TO</Text>
            
            <Text style={styles.customerName}>{orderData?.customer_name}</Text>
            <View style={styles.contactRow}>
              <EmailIcon />
              <Text style={styles.contactText}>{orderData?.customer_email}</Text>
            </View>
            <View style={styles.contactRow}>
              <PhoneIcon />
              <Text style={styles.contactText}>{orderData?.customer_phone}</Text>
            </View>
            <View style={styles.contactRow}>
              <LocationIcon />
              <Text style={styles.contactText}>{orderData?.customer_address}</Text>
            </View>
          </View>

          {/* Invoice Details */}
          <View style={styles.invoiceDetailsSection}>
            <Text style={styles.sectionLabel}>INVOICE DETAILS</Text>
            <View style={styles.detailsGrid}>
              <Text style={styles.detailLabel}>Invoice Date:</Text>
              <Text style={styles.detailValue}>{formatDate(orderData?.created_at)}</Text>
            </View>
            <View style={styles.detailsGrid}>
              <Text style={styles.detailLabel}>Order Status:</Text>
              <Text style={styles.statusBadge}>{orderData?.order_status}</Text>
            </View>
            <View style={styles.detailsGrid}>
              <Text style={styles.detailLabel}>Payment:</Text>
              <Text style={styles.detailValue}>{getPaymentMethod()}</Text>
            </View>
          </View>

          {/* Table */}
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.tableHeaderCell, styles.colItem]}>ITEM</Text>
              <Text style={[styles.tableHeaderCell, styles.colSize]}>SIZE</Text>
              <Text style={[styles.tableHeaderCell, styles.colColor]}>COLOR</Text>
              <Text style={[styles.tableHeaderCell, styles.colQty]}>QTY</Text>
              <Text style={[styles.tableHeaderCell, styles.colPrice]}>PRICE</Text>
              <Text style={[styles.tableHeaderCell, styles.colTotal]}>TOTAL</Text>
            </View>

            {orderData?.cart_items?.map((item, index) => (
              <View key={item.id || index} style={styles.tableRow}>
                 {/* <Image src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${orderData?.cart_items?.image?.[0]}`} style={styles.logo} /> */}
                <View style={styles.colItem}>
                  <Text style={styles.productName}>{item.product_name}</Text>
                  <Text style={styles.productCode}>{item.product_code?.trim()}</Text>
                </View>
                <Text style={[styles.tableCell, styles.colSize]}>{item.selectedSize}</Text>
                <Text style={[styles.tableCell, styles.colColor]}>{item.selectedColor}</Text>
                <Text style={[styles.tableCell, styles.colQty]}>{item.quantity}</Text>
                <Text style={[styles.tableCell, styles.colPrice]}>₹{item.price?.toFixed(2)}</Text>
                <Text style={[styles.tableCell, styles.colTotal]}>₹{(item.price * item.quantity)?.toFixed(2)}</Text>
              </View>
            ))}
          </View>

          {/* Summary */}
          <View style={styles.summarySection}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal:</Text>
              <Text style={styles.summaryValue}>₹{parseFloat(orderData?.subtotal || 0).toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping:</Text>
              <Text style={styles.summaryValue}>₹{parseFloat(orderData?.shipping || 0).toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax:</Text>
              <Text style={styles.summaryValue}>₹{parseFloat(orderData?.tax || 0).toFixed(2)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalValue}>₹{parseFloat(orderData?.total || 0).toFixed(2)}</Text>
            </View>
          </View>

          {/* Payment Information */}
          {orderData?.phonepe_order_id && (
            <View style={styles.paymentBox}>
              <View style={styles.paymentTitle}>
                <CreditCardIcon />
                <Text style={styles.paymentTitleText}>Payment Information</Text>
              </View>
              <Text style={styles.paymentDetail}>
                Transaction ID: {orderData.phonepe_order_id}
              </Text>
              <Text style={styles.paymentDetail}>
                Payment Status: <Text style={styles.paymentStatusText}>{orderData.phonepe_payment_status}</Text>
              </Text>
            </View>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerTitle}>Thank you for your business!</Text>
            <Text style={styles.footerText}>
              If you have any questions about this invoice, please contact us.
            </Text>
            <Text style={styles.footerContact}>
              Email: support@yourcompany.com | Phone: +91 1234567890
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

// Main Component - DEFAULT EXPORT
export default function InvoiceGenerator({ orderData }) {
  if (!orderData) {
    return null;
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px 20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '60px',
        textAlign: 'center',
        maxWidth: '500px',
        width: '100%'
      }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a202c', marginBottom: '12px' }}>
          Invoice Ready
        </h1>

        <p style={{ fontSize: '16px', color: '#4a5568', marginBottom: '40px' }}>
          Your invoice for Order #{orderData.id} is ready to download
        </p>
      </div>
    </div>
  );
}