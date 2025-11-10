import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans mt-[60px]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-8">
          Terms and Conditions
        </h1>

        {/* Section Wrapper */}
        <div className="space-y-6 text-justify leading-relaxed">
          <p>
            Please read these terms and conditions carefully before using Our
            Service. This website is managed by{" "}
            <span className="font-semibold">Thirdborn Trading Company</span>.
          </p>

          {/* Section */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Interpretation and Definitions
            </h2>
            <p>
              The words with capitalized initial letters have meanings defined
              under the following conditions. These definitions shall apply
              whether they appear in singular or plural.
            </p>
          </section>

          {/* Section */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Definitions
            </h2>
            <ul className="list-disc list-inside space-y-1">
              <li>
                <strong>Affiliate</strong> means an entity that controls, is
                controlled by, or is under common control with a party, where
                “control” means ownership of 50% or more of the shares or voting
                securities.
              </li>
              <li>
                <strong>Country</strong> refers to: Tamil Nadu, India.
              </li>
              <li>
                <strong>Company</strong> (also referred to as “the Company”,
                “We”, “Us” or “Our”) refers to Third Born.
              </li>
              <li>
                <strong>Device</strong> means any device that can access the
                Service such as a computer, cell phone, or tablet.
              </li>
              <li>
                <strong>Website</strong> refers to{" "}
                <a
                  href="https://thirdborn.in/"
                  className="text-blue-600 underline"
                >
                  Third Born
                </a>
                .
              </li>
              <li>
                <strong>You</strong> means the individual accessing the Service,
                or the company/legal entity on behalf of which such individual
                is accessing or using the Service.
              </li>
            </ul>
          </section>

          {/* Acknowledgment */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Acknowledgment
            </h2>
            <p>
              These Terms govern the use of this Service and form the agreement
              between You and the Company. By accessing or using the Service,
              You agree to be bound by these Terms. If You disagree with any
              part, You may not access the Service.
            </p>
          </section>

          {/* Links to Other Websites */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Links to Other Websites
            </h2>
            <p>
              Our Service may contain links to third-party websites or services
              not owned or controlled by the Company. The Company assumes no
              responsibility for the content, privacy policies, or practices of
              such websites.
            </p>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Termination
            </h2>
            <p>
              We may terminate or suspend Your access immediately, without prior
              notice or liability, for any reason whatsoever, including if You
              breach these Terms.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, the Company shall not be
              liable for any indirect, incidental, special, or consequential
              damages arising from the use of the Service.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Governing Law
            </h2>
            <p>
              These Terms are governed by the laws of Tamil Nadu, India,
              excluding conflict of law rules.
            </p>
          </section>

          {/* Dispute Resolution */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Dispute Resolution
            </h2>
            <p>
              If You have any concern or dispute, You agree to first attempt to
              resolve it informally by contacting the Company.
            </p>
          </section>

          {/* Changes */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Changes to These Terms
            </h2>
            <p>
              We reserve the right to update these Terms at any time. Material
              changes will be notified at least 30 days in advance.
            </p>
          </section>

          {/* Contact Info */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Contact Us
            </h2>
            <p>
              If you have any questions about these Terms and Conditions, You
              can contact us:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>
                Email:{" "}
                <a
                  href="mailto:support@thirdborn.in"
                  className="text-blue-600 underline"
                >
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
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
