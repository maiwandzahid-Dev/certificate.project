import React from "react";
// =================Full responsive==================
import { serch, creativ, prack, mid } from "../assets";
import "../Getstart.css";

export default function GetStarted() {
  return (
    <div className="Mian-page sty px-4 sm:px-8 lg:px-16">
      {/* Welcome Section */}
      <div className="mb-11 text-center sm:text-left">
        <p className="mt-14 text-4xl sm:text-6xl lg:text-7xl font-bold text-white">
          Welcome to acos
        </p>
        <p className="mt-4 text-base sm:text-lg text-white">
          Private Policies: Link to Privacy Policies page. Copyright: Agency
          copyright notice. This structure helps to present <br /> acos in a
          professional and engaging manner, focusing on its core services and
          products
        </p>
      </div>

      {/* Digital Product & Stats Section */}
      <div className="flex flex-col md:flex-row justify-between gap-8 text-white mt-10">
        <div className="md:ml-7 flex-1">
          <p className="text-base sm:text-lg mb-4">
            Create your own amazing digital product <br /> (website or web
            application)
          </p>
          <button className="bg-teal-400 px-6 sm:px-10  sm:py-2 font-medium text-xs sm:text-sm flex justify-center text-center  rounded-full border border-teal-400 hover:bg-teal-00 hover:text-black transition">
            Learn more
          </button>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10 md:mt-0 flex-1">
          <div className="p-5 w-full sm:w-[250px] bg-teal-400 rounded-3xl mb-5">
            <p className="text-lg sm:text-xl">
              Experience <br /> <span className="text-3xl sm:text-4xl">+3</span>
            </p>
            <p className="text-sm sm:text-base mt-2">
              3+ years experience in UX/UI design, web development
            </p>
          </div>
          <div className="p-5 w-full sm:w-[250px]  bg-teal-400  rounded-3xl mb-5">
            <p className="text-lg sm:text-xl">
              Completed projects <br /> <span className="text-3xl sm:text-4xl">+60</span>
            </p>
            <p className="text-sm sm:text-base mt-2">
              Our team has worked on many projects, website development and UX/UI.
            </p>
          </div>
        </div>
      </div>

      {/* About Us Header */}
      <div className="text-white mt-16 mb-10 md:text-left sm:text-center sm:text-cnter">
        <p className="text-xl md:text-left sm:text-cnter font-semibold mb-4">- About Us</p>
        <div className="max-w-full sm:text-center">
          <p className="text-lg sm:text-xl font-semibold mb-2">What is acose agency</p>
          <p className="sm:text-cnter sm:text-base">
            The agency features a specialized team of developers and web designers
            who have extensive experience in the fields of design and programming.
          </p>
        </div>
      </div>

      {/* About Us Cards Section */}
      <div className="flex  sm:justify-center md:flex-row  flex-wrap gap-6 mt-16 text-white">
        {/* Card 1 */}
        <div className="w-full sm:w-[350px] shadow p-5 shadow-slate-500 rounded-xl mb-5">
          <div className="flex gap-4 mb-5 items-center">
            <img src={prack} alt="Practical" className="w-10 h-10" />
            <p className="font-semibold">Practical website</p>
          </div>
          <p className="text-sm sm:text-base">
            The agency features a specialized team of developers and web designers
            who have extensive experience in the fields of design and programming.
          </p>
        </div>

        {/* Card 2 */}
        <div className="w-full sm:w-[350px] shadow p-5 shadow-slate-500 rounded-xl mb-5">
          <div className="flex gap-4 mb-5 items-center">
            <img src={creativ} alt="Creative" className="w-10 h-10" />
            <p className="font-semibold">Creative UI/UX designs</p>
          </div>
          <p className="text-sm sm:text-base">
            The agency features a specialized team of developers and web designers
            who have extensive experience in the fields of design and programming.
          </p>
        </div>

        {/* Card 3 */}
        <div className="w-full sm:w-[350px] shadow p-5 shadow-slate-500 rounded-xl mb-5">
          <div className="flex gap-4 mb-5 items-center">
            <img src={serch} alt="SEO" className="w-10 h-10" />
            <p className="font-semibold">High SEO support</p>
          </div>
          <p className="text-sm sm:text-base">
            The agency features a specialized team of developers and web designers
            who have extensive experience in the fields of design and programming.
          </p>
        </div>
      </div>

      {/* Image Section */}
      <div className="mb-12 flex justify-center">
        <img src={mid} alt="Middle" className="w-full sm:w-4/4 lg:w-[100%] rounded-lg" />
      </div>
    </div>
  );
}
