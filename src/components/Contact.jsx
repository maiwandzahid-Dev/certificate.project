import React from "react";
import {
  bool,
  email,
  facebook,
  ins,
  inst,
  location,
  phone,
  time,
} from "../assets";

export default function Contact() {
  return (
    <div className="bg-black min-h-screen px-4 md:px-10 py-10 text-white">
      {/* Header Section */}
      <div className="text-center mb-10">
        <p className="text-[28px] sm:text-[36px] md:text-[40px] font-semibold mb-3">
          - Contact Us -
        </p>
        <p className="text-gray-300 text-sm sm:text-base">
          Let’s connect & collaborate. Reach us through our official accounts.
        </p>
      </div>

      {/* Main Container */}
      <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
        {/* Left Side - Contact Info */}
        <div className="flex-1">
          {/* Location Info */}
          <div className="flex gap-5 mb-10">
            <img className="h-14 sm:h-16 md:h-20" src={location} alt="location" />
            <div>
              <p className="text-xl sm:text-[23px] mb-2">Location Info</p>
              <p className="text-gray-400 text-sm sm:text-base mb-2">
                Algeria-Algeria <br /> (UTC+01:00)
              </p>
              <div className="flex items-center gap-2 mb-2 text-gray-400">
                <img src={email} alt="email" className="w-5 h-5" />
                <p>acos.test@gmail.com</p>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <img src={phone} alt="phone" className="w-5 h-5" />
                <p>+213 (123456789)</p>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div className="flex gap-5 mb-10">
            <img className="w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16" src={time} alt="time" />
            <div>
              <p className="text-xl sm:text-[23px] mb-2">Working Hours</p>
              <p className="text-gray-400 text-sm sm:text-base">Sun: 8am - 5pm</p>
              <p className="text-gray-400 text-sm sm:text-base">Thu: 8am - 3pm</p>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <p className="text-white font-medium mb-3">Follow us</p>
            <div className="flex gap-3">
              <img className="w-7 sm:w-8 h-7 sm:h-8" src={inst} alt="Instagram" />
              <img className="w-7 sm:w-8 h-7 sm:h-8" src={facebook} alt="Facebook" />
              <img className="w-7 sm:w-8 h-7 sm:h-8" src={ins} alt="LinkedIn" />
              <img className="w-7 sm:w-8 h-7 sm:h-8" src={bool} alt="Behance" />
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="flex-1">
          <form className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="px-4 py-3 rounded-[10px] w-full bg-zinc-700 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-3 rounded-[10px] w-full bg-zinc-700 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <input
              type="text"
              placeholder="Subject"
              className="px-4 py-3 rounded-[10px] w-full bg-zinc-700 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />

            <div className="relative w-full">
              <textarea
                placeholder="Message"
                className="px-4 py-3 rounded-[10px] w-full h-[200px] resize-none bg-zinc-700 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <button
              type="submit"
              className="bg-teal-500 hover:bg-teal-600 text-white font-medium py-3 rounded-[10px] transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
