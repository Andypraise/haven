import React from "react";
import { useInView } from "react-intersection-observer";
import laptopImage from "../../assets/image1.png";

function Home() {
  const { ref, inView } = useInView({
    triggerOnce: true, // only animate once
    threshold: 0.2,    // triggers when 20% visible
  });

  return (
    <div ref={ref}>
      {/* Hero Section */}
      <div
        className={`flex flex-col-reverse sm:flex-row justify-center mt-3 sm:mt-30 transition-all duration-1000 ease-out
          ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        {/* Text */}
        <div
          className={`p-3 transition-all duration-1000 delay-200
            ${inView ? "opacity-100 -translate-x-0" : "opacity-0 -translate-x-10"}
          `}
        >
          <h2 className="font-bold text-[40px] sm:text-[55px] text-blue-900">
            Landing page <br /> template for <br /> developers & <br /> startups
          </h2>
          <p className="text-blue-900 mt-7 mb-7 text-[15px] sm:text-[20px]">
            Beautifully designed templates using React.js, ant <br />
            design and styled-components! Save weeks of time <br />
            and build your landing page in minutes.
          </p>
          <div className="flex gap-5">
            <button className="bg-blue-900 w-[150px] h-[45px] rounded-[5px] cursor-pointer text-white font-bold hover:bg-orange-500 transition-all shadow-2xl">
              Explore
            </button>
            <button className="bg-white w-[150px] h-[45px] rounded-[5px] cursor-pointer text-blue-900 font-bold hover:bg-orange-500 hover:text-white transition-all shadow-2xl">
              Learn More
            </button>
          </div>
        </div>

        {/* Image */}
        <div
          className={`transition-all duration-1000 delay-400
            ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
          `}
        >
          <img src={laptopImage} alt="" />
        </div>
      </div>

      {/* Centered Section */}
      <div
        className={`text-center mt-20 sm:mt-37 p-3 transition-all duration-1000 delay-600
          ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        <h2 className="font-bold text-[30px] sm:text-[55px] text-blue-900">
          Introduce your <br />
          product quickly & <br />
          effectively
        </h2>
        <p className="text-blue-900 mt-7 mb-7 text-[12px] sm:text-[20px]">
          Haven comes with multi-lingual support, all of the content <br />
          is stored in the JSON files, so that you can manage the texts <br />
          without having any prior knowledge in developing web <br />
          applications using React.js.
        </p>
        <button className="bg-blue-900 w-[150px] h-[45px] rounded-[5px] cursor-pointer text-white font-bold hover:bg-orange-500 transition-all shadow-2xl">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Home;
