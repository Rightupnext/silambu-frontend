import React from "react";
import logo from "../assets/logo.png";
import facebook from "../assets/footer/facebook.png";
import instagram from "../assets/footer/instagram.png";
import whatsapp from "../assets/footer/whatsapp.png";
import youtube from "../assets/footer/youtube.png";
import Pay1 from "../assets/footer/1.png";
import Pay2 from "../assets/footer/2.png";
import Pay3 from "../assets/footer/3.png";
import Pay4 from "../assets/footer/4.png";
import Pay5 from "../assets/footer/5.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="w-full bg-white text-black">
      {/* Footer Main Section */}
      <div className="bg-[#f2e8e3] py-10 text-sm text-gray-700">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Logo + Description */}
          <div>
            <img src={logo} alt="Thirdborn Logo" className="w-3/4 mb-4" />
            <p>
              Thirdborn creates timeless, confidence-boosting essentials that
              move with you — from fitness to fashion.
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                target="_blank"
                href="https://www.instagram.com/thirdborn.in/?utm_source=qr&igsh=aXJ3eW9wZHJ6azJl#"
              >
                <img
                  src={instagram}
                  alt="Instagram"
                  className="w-6 h-6  cursor-pointer"
                />
              </a>
              <a
                target="_blank"
                href="https://www.facebook.com/people/thirdbornin/61573684115324/?mibextid=ZbWKwL"
              >
                <img
                  src={facebook}
                  alt="Facebook"
                  className="w-6 h-6 cursor-pointer"
                />
              </a>
              <a target="blank" href="https://wa.me/919095691061">
                <img
                  src={whatsapp}
                  alt="Facebook"
                  className="w-6 h-6 cursor-pointer"
                />
              </a>
              {/* <img
                src={youtube}
                alt="Facebook"
                className="w-6 h-6 cursor-pointer"
              /> */}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:underline">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/collections" className="hover:underline">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:underline">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy-policy" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="hover:underline">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/return-refund-policy" className="hover:underline">
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:underline">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-2">
            <a href="mailto:support@thirdborn.in">
              <p>support@thirdborn.in</p>
            </a>
            <a href="tel:+919095691061">
              {" "}
              <p>+91 90956 91061</p>
            </a>
            <p>Mon–Fri, 10 AM – 6 PM</p>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="max-w-7xl mx-auto px-4 mt-10 flex flex-wrap justify-center items-center gap-4 mb-[30px]">
          <img src={Pay1} alt="Apple Pay" className="h-6" />
          <img src={Pay2} alt="Apple Pay" className="h-6" />
          <img src={Pay3} alt="Apple Pay" className="h-6" />
          <img src={Pay4} alt="Apple Pay" className="h-6" />
          <img src={Pay5} alt="Apple Pay" className="h-6" />
        </div>

        {/* Copyright */}
        <p className="text-center text-xs text-gray-500 mt-6">
          © {new Date().getFullYear()}. All rights reserved ThirdBorn. | Design
          & Developed by{" "}
          <a
            href="https://www.rightupnextinnovations.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            RightUpNext Innovations
          </a>
        </p>
      </div>
    </div>
  );
}

export default Footer;
