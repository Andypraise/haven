import React from "react";
import { useInView } from "react-intersection-observer";
import aboutImage from "../../assets/image3.png";
import bookImage from "../../assets/image4.png";

function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,  // only animate once
    threshold: 0.2,     // trigger when 20% visible
  });

  return (
    <div>
      <div
        id="about"
        ref={ref}
        className={`flex flex-col sm:flex-row justify-center mt-10 sm:mt-35 gap-3 sm:gap-30 p-4
          transition-all duration-1000 ease-out
          ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        <div>
          <img
            src={aboutImage}
            alt=""
            className="w-[350px] sm:w-[550px] h-[300px] sm:h-[450px]"
          />
        </div>
        <div className="p-4">
          <h2 className="font-bold text-[40px] sm:text-[55px] text-blue-900">
            Light, fast & <br />
            responsive
          </h2>
          <p className="text-blue-900 mt-7 mb-7 text-[15px] sm:text-[20px]">
            This template is ready to use, so you don't need to <br />
            change anything at a component level, unless you <br />
            want to customize the default styling.
          </p>
          <div className="flex gap-10">
            <div className={`transition-all duration-1000 delay-200
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
            `}>
              <img src={bookImage} alt="" />
              <h4 className="uppercase">Why Antd?</h4>
              <p className="text-[10px] sm:text-[13px] text-blue-900 pt-2.5">
                Ant Design is a React UI library that <br />
                has a lot of easy-to-use components <br />
                for building elegant UI.
              </p>
            </div>

            <div className={`transition-all duration-1000 delay-400
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
            `}>
              <img src={bookImage} alt="" />
              <h4 className="uppercase">Why styled-components?</h4>
              <p className="text-[12px] sm:text-[13px] text-blue-900 pt-2.5">
                Styled Components gives you total <br />
                control over your components.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
