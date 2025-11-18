import React from "react";
import { EMAIL1, phone1, acos } from "../assets";

export default function Footer() {
  return (
    <footer className="bafo bg-black text-white py-10 px-6 md:px-10 lg:px-20">
      {/* Outer container */}
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-12 lg:gap-20">
        
        {/* Left Section - Logo & Description */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 max-w-lg">
          <img src={acos} alt="ACOS logo" className="w-24 h-auto" />
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Acos Agency is a team specialized in developing and creating
            websites, providing design and programming services to deliver
            professional online experiences.
          </p>
        </div>

        {/* Middle Section - Links */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-10 sm:gap-20 text-center sm:text-left">
          <div>
            <ul className="space-y-2 text-gray-300">
              <li className="font-medium hover:text-teal-400 cursor-pointer">Home</li>
              <li className="font-medium hover:text-teal-400 cursor-pointer">About</li>
              <li className="font-medium hover:text-teal-400 cursor-pointer">Services</li>
              <li className="font-medium hover:text-teal-400 cursor-pointer">Portfolio</li>
              <li className="font-medium hover:text-teal-400 cursor-pointer">Testimonials</li>
              <li className="font-medium hover:text-teal-400 cursor-pointer">Blog</li>
            </ul>
          </div>

          {/* Right Section - Contact Info */}
          <div>
            <p className="font-semibold mb-2">Location Info</p>
            <p className="text-gray-400 text-sm mb-3">
              Algeria - Algeria <br /> (UTC+01:00)
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-400 mb-2">
              <img src={phone1} alt="Phone" className="w-4 h-4" />
              <p>acos.test@gmail.com</p>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-400">
              <img src={EMAIL1} alt="Email" className="w-4 h-4" />
              <p>+213 (123456789)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider and copyright */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Acos Agency. All rights reserved.
      </div>
    </footer>
  );
}
