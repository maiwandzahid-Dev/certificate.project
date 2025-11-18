import React from "react";
import { civ2, star, vic } from "../assets";
// ================Full responsive===================================
export default function Project() {
  return (
    <div className="sty md:px">
      {/* start of project part  */}
      <div className="text-white mb-10 mt-20 md:ml-20 text-center md:text-left sm:text-center">
        <p className="text-[22px] md:text-[25px]">- Project</p>
        <div className="mt-5 md:mt-7 md:w-[600px] mx-auto md:mx-0">
          <p className="text-[18px] md:text-[20px]">
            Take a look some of past work
          </p>
          <p className="text-gray-300 mt-1">
            Tack a look at the work our team has been working on recently
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
            <button className="bg-sky-400 rounded-[35px] px-6 py-2 text-base font-semibold hover:bg-sky-900 transition">
              Learn More
            </button>
            <button className="border border-sky-400 rounded-[35px] px-8 py-2 text-base font-medium hover:bg-sky-400 hover:text-black transition">
              Let's Start
            </button>
          </div>
        </div>
      </div>

      {/* Category list */}
      <ul className="flex flex-wrap justify-center cursor-pointer text-white gap-6 sm:gap-10 md:gap-16 text-[13px] mb-10 font-bold">
        {["SEO", "Website", "Web design", "UX/UI design", "All"].map(
          (item, i) => (
            <li key={i} className="hover:text-sky-600">
              {item}
            </li>
          )
        )}
      </ul>

      {/* Project cards */}
      <div className="flex flex-col  lg:flex-row justify-center items-center gap-10 mt-10">
        {["Web design", "Website"].map((title, index) => (
          <div
            key={index}
            className="main-img relative w-full sm:w-[400px] mb-10"
          >
            <div className="daf text-white bg-sky-900/20 rounded-2xl backdrop-blur-sm">
              <p className="mt-3">
                <span className="text-[30px] md:text-[35px] font-semibold">
                  {title} <br />
                </span>
                Take a look at the work our team has been working on recently
              </p>
              <div className="mt-2">
                <button className="bg-sky-900 px-8 py-2 text-[12px]  rounded-[40px] border border-sky-400  font-extralight hover:bg-sky-400 hover:text-black transition">
                  Learn more
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center flex-wrap gap-5 text-white mt-10">
        <img className="w-[18px] h-[16px] cursor-pointer" src={vic} alt="" />
        {[1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            className="border border-white w-10 h-10 flex items-center justify-center rounded-full hover:bg-sky-400 hover:text-black transition cursor-pointer"
          >
            {n}
          </div>
        ))}
        <img className="w-[17px] h-[15px] cursor-pointer" src={civ2} alt="" />
      </div>

      {/* Testimonials */}
      <div className="mt-20 text-start back w-full px-5 md:pl-20 text-white">
        <p className="text-[22px] md:text-[25px]">- Testimonials</p>
        <p className="text-[18px] mt-4">
          Opinions and testimonials from our customers 
        </p>
        <div className="flex flex-col sm:flex-row justify-start gap-4 mt-6">
          <button className="bg-sky-400 rounded-[35px] px-6 py-2 font-semibold hover:bg-sky-900 transition">
            Learn More
          </button>
          <button className="border border-sky-400 rounded-[35px] px-8 py-2 font-medium hover:bg-sky-400 hover:text-black transition">
            Let's Start
          </button>
        </div>
      </div>

      {/* Stars testimonial */}
      <div className="flex flex-col lg:flex-row justify-center items-center p-10 text-gray-400 gap-10 mt-10">
        <div className="lg:w-[550px] text-center">
          <p>
            Appearing at the top of search engine results enhances the
            credibility of the project in the eyes of users.
          </p>
        </div>
        <div>
          <div className="flex mb-4 justify-center gap-4 items-center">
            <p>Lamai</p>
            <img className="w-[80px]" src={star} alt="" />
          </div>
          <p className="text-center text-white">Web developer</p>
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center  gap-3 mb-20">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full border border-white bg-white hover:bg-sky-400 transition"
          ></div>
        ))}
      </div>

      {/* Blog */}
      <div className="text-white mb-40 text-center px-1 md:ml-20   md:text-left">
        <p className="text-[22px] md:text-[25px]">- Blog</p>
        <div className="mt-7 md:w-[600px]  mx-auto md:mx-0">
          <p className="text-[18px] mb-4">
            From opinions of our customers -My Blog Posts
          </p>
          <p className="text-gray-300 w-">
            See the latest developments in web development and UI/UX design
            exclusively on our blog.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
            <button className="bg-sky-400 rounded-[20px] px-6 py-2 font-semibold hover:bg-sky-900 transition">
              Add Your Opinion
            </button>
            <button className="border border-sky-400 rounded-[35px] px-8 py-2 font-medium hover:bg-sky-400 hover:text-black transition">
              Learn more
            </button>
          </div>
        </div>
      </div>

      {/* Blog cards */}
      <div className="flex flex-col lg:flex-row  justify-center items-center gap-10 mt-14">
        {[1, 2, 3].map((i) => (
          <div key={i} className="web  w-full sm:w-[350px]">
            <div className="daff text-white bg-white absolute p-6 rounded-2xl">
              <p className="mt-3">
                <span className="text-[30px] md:text-[35px] font-semibold">
                  Web design <br />
                </span>
                Take a look at the work our team has been working on recently
              </p>
              <button className="bg-sky-900 px-8 text-[12px] mt-5 rounded-[40px] border border-sky-400 py-2 font-extralight hover:bg-sky-400 hover:text-black transition">
                Learn more
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
