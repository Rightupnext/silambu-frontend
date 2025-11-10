import React from "react";

const ReturnRefundPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans mt-[60px]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-8">
          Return, Refund & Shipping Policy
        </h1>

        <div className="space-y-8 text-justify leading-relaxed">
          {/* Return Policy */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              Return Policy
            </h2>
            <p>
              We offer a <span className="font-semibold">7-day return window</span>,
              which means you can request a return within 7 days of receiving your item.
            </p>
            <h3 className="mt-3 font-semibold">To be eligible for a return:</h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>The item must be unused and in its original packaging.</li>
              <li>You must provide the receipt or proof of purchase.</li>
            </ul>
            <p className="mt-3">
              To initiate a return, please send us an <strong>email or WhatsApp</strong>.
              Once your request is approved, we will provide instructions on how and where to send the item.
            </p>
            <h3 className="mt-3 font-semibold">Important Notes:</h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Items returned without prior authorization will not be accepted.</li>
              <li>
                A <strong>full uncut video from parcel opening to end</strong> is mandatory
                for return or exchange approval.
              </li>
              <li>
                To avoid inconvenience, please double-check selected items like{" "}
                <strong>color</strong> and <strong>size</strong> before order confirmation.
              </li>
            </ul>
          </section>

          {/* Replacement Policy */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              Replacement Policy
            </h2>
            <p>
              If you receive a damaged or defective item, please report it within{" "}
              <strong>48 hours of delivery</strong> along with photos or videos as proof.
            </p>
            <p className="mt-2">
              Once we receive and inspect the returned item:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>We will confirm eligibility for a replacement.</li>
              <li>If approved, a replacement will be delivered within 7–10 business days.</li>
              <li>
                Replacements are subject to stock availability. If unavailable,
                we may offer a refund or alternative item.
              </li>
            </ul>
          </section>

          {/* Refund Policy */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              Refund Policy
            </h2>
            <p>
              After receiving and inspecting your return, we’ll notify you via
              email or message regarding refund status.
            </p>
            <h3 className="mt-3 font-semibold">If approved:</h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                Your refund will be credited to your original payment method
                within <strong>10 business days</strong>.
              </li>
              <li>You will receive a confirmation once the refund is issued.</li>
            </ul>
            <h3 className="mt-3 font-semibold">Please note:</h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Your bank/credit card provider may take extra time to reflect the refund.</li>
              <li>
                Shipping charges are non-refundable unless the return is due to our error
                (e.g., defective or wrong item).
              </li>
            </ul>
          </section>


        </div>
      </div>
    </div>
  );
};

export default ReturnRefundPolicy;
