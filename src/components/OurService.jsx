import React from "react";
// ====================Full responsive===========================
import { back, creativ, note, port, prack, serch } from "../assets";
import "../Getstart.css";

export default function OurService() {
  return (
    <div className="px-4 sm:px-16 md:px-0 ">
      {/* Start of our services section */}
      <div className="sm:text-center md:text-start  text-white md:mt-10 lg:ml-14 mb-10">
        <p className="text-xl sm:text-2xl font-semibold  mb-4">- Our services</p>
        <div className="max-w-full sm:w-[500px] sm:ml-10 ">
          <p className="text-lg sm:text-xl font-semibold mb-2">Learn about our service offers</p>
          <p className="text-sm sm:text-base">
            We offer a range of different digital services specialized in developing various types of software. You can view all our digital services here.
          </p>
          <div className="flex flex-col md:flex-row sm:flex-col gap-4 sm:gap-15 mt-6">
            <button className="bg-sky-400 rounded-2xl px-6 py-2 text-base sm:text-lg font-semibold hover:bg-sky-900 transition">
              Learn More
            </button>
            <button className="border border-sky-400 rounded-2xl px-6 py-2 text-base sm:text-lg font-medium hover:bg-sky-400 hover:text-black transition">
              Let's Start
            </button>
          </div>
        </div>
      </div>
      {/* End of our services section */}

      {/* Services Cards */}
      <div className="flex  sm:justify-center md:flex-row  flex-wrap justify-center gap-6 mt-16">
        {/* Card 1 */}
        <div className="w-full sm:w-[350px] p-5 cardd text-gray-500 rounded-lg">
          <div className="flex justify-center mb-4">
            <img className="w-14 h-14" src={prack} alt="UI design" />
          </div>
          <p className="text-center font-bold mb-2">UI Design</p>
          <p className="text-center text-sm sm:text-base">
            We offer a range of different digital services specialized in developing various types of software. You can view all our digital services here.
          </p>
        </div>

        {/* Card 2 */}
        <div className="w-full sm:w-[350px] p-5 cardd text-gray-500 rounded-lg">
          <div className="flex justify-center mb-4">
            <img className="w-14 h-14" src={creativ} alt="UX design" />
          </div>
          <p className="text-center font-bold mb-2">UX Design</p>
          <p className="text-center text-sm sm:text-base">
            We offer a range of different digital services specialized in developing various types of software. You can view all our digital services here.
          </p>
        </div>

        {/* Card 3 */}
        <div className="w-full sm:w-[350px] p-5 cardd text-gray-500 rounded-lg">
          <div className="flex justify-center mb-4">
            <img className="w-14 h-14" src={port} alt="FullStack" />
          </div>
          <p className="text-center font-bold mb-2">FullStack Web Development</p>
          <p className="text-center text-sm sm:text-base">
            We offer a range of different digital services specialized in developing various types of software. You can view all our digital services here.
          </p>
        </div>

        {/* Card 4 */}
        <div className="w-full sm:w-[350px] p-5 cardd text-gray-500 rounded-lg">
          <div className="flex justify-center mb-4">
            <img className="w-14 h-14" src={note} alt="Service 4" />
          </div>
          <p className="text-center font-bold mb-2">UI Design</p>
          <p className="text-center text-sm sm:text-base">
            We offer a range of different digital services specialized in developing various types of software. You can view all our digital services here.
          </p>
        </div>

        {/* Card 5 */}
        <div className="w-full sm:w-[350px] p-5 cardd text-gray-500 rounded-lg">
          <div className="flex justify-center mb-4">
            <img className="w-14 h-14" src={back} alt="Service 5" />
          </div>
          <p className="text-center font-bold mb-2">UI Design</p>
          <p className="text-center text-sm sm:text-base">
            We offer a range of different digital services specialized in developing various types of software. You can view all our digital services here.
          </p>
        </div>

        {/* Card 6 */}
        <div className="w-full sm:w-[350px] p-5 cardd text-gray-500 rounded-lg">
          <div className="flex justify-center mb-4">
            <img className="w-14 h-14" src={serch} alt="Service 6" />
          </div>
          <p className="text-center font-bold mb-2">UI Design</p>
          <p className="text-center text-sm sm:text-base">
            We offer a range of different digital services specialized in developing various types of software. You can view all our digital services here.
          </p>
        </div>
      </div>
    </div>
  );
}
