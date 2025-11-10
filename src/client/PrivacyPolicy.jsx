import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans mt-[120px]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-8">
          Privacy Policy
        </h1>

        <div className="space-y-8 text-justify leading-relaxed">
          <p>
            Your privacy is very important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you shop with us.
          </p>

          {/* 1. Information We Collect */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Information We Collect</h2>
            <p>When you place an order or interact with our website, we may collect the following information:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Your name</li>
              <li>Phone number</li>
              <li>Email address</li>
              <li>Shipping and billing address</li>
              <li>Payment details (processed securely via third-party gateways)</li>
              <li>Order history and preferences</li>
              <li>Communication or feedback</li>
            </ul>
          </section>

          {/* 2. How We Use Your Information */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Process and deliver your orders</li>
              <li>Provide customer support</li>
              <li>Send order updates and promotional offers (only with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          {/* 3. Sharing Your Information */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">3. Sharing Your Information</h2>
            <p>We do not sell or rent your personal information to third parties. We may share it only with:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Trusted service providers (e.g. delivery partners, payment processors) to fulfill your order</li>
              <li>Government authorities if required by law</li>
            </ul>
          </section>

          {/* 4. Data Security */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Data Security</h2>
            <p>
              We take reasonable steps to protect your personal data from unauthorized access, misuse, or loss.
              Payments are securely handled by trusted payment gateways and are not stored on our servers.
            </p>
          </section>

          {/* 5. Cookies */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">5. Cookies</h2>
            <p>
              Our website uses cookies to improve your browsing experience. Cookies help us remember your preferences and track website performance.
              You can manage or disable cookies in your browser settings.
            </p>
          </section>

          {/* 6. Your Rights */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Access or update your personal information</li>
              <li>Request deletion of your data (subject to order history and legal requirements)</li>
              <li>Opt out of marketing communications</li>
            </ul>
          </section>

          {/* 7. Contact Us */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">7. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy, please contact us:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                Email:{" "}
                <a href="mailto:support@thirdborn.in" className="text-blue-600 underline">
                  support@thirdborn.in
                </a>
              </li>
              <li>
                Phone:{" "}
                <a href="tel:+919095691061" className="text-blue-600 underline">
                  9095691061
                </a>
              </li>
            </ul>
          </section>

          <p className="text-sm text-gray-600">
            Last updated: <span className="font-medium">September 25, 2025</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
