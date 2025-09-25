import React from "react";
import { useInView } from "react-intersection-observer";
import rocketImage from "../../assets/image5.png";

function Mission() {
  const { ref, inView } = useInView({
    triggerOnce: true,  // animate only once
    threshold: 0.2,     // trigger when 20% is visible
  });

  return (
    <div>
      <div
        id="mission"
        ref={ref}
        className={`flex flex-col-reverse sm:flex-row justify-center mt-10 sm:mt-35 gap-3 sm:gap-30 p-4
          transition-all duration-1000 ease-out
          ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        {/* Text Section */}
        <div
          className={`transition-all duration-1000 delay-200
            ${inView ? "opacity-100 -translate-x-0" : "opacity-0 -translate-x-10"}
          `}
        >
          <h2 className="font-bold text-[40px] sm:text-[55px] text-blue-900">
            Ready made <br />
            sections
          </h2>
          <p className="text-blue-900 mt-7 mb-7 text-[15px] sm:text-[20px]">
            Haven comes with a set of ready to use sections to <br />
            help you easily create a landing page for your <br />
            brand, with all the content your startup desires. In <br />
            order to replace any dummy elements (text, image, <br />
            etc..) all you need to do is go to content folder and <br />
            input your real content.
          </p>
        </div>

        {/* Image Section */}
        <div
          className={`transition-all duration-1000 delay-400
            ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
          `}
        >
          <img
            src={rocketImage}
            alt="Rocket illustration"
            className="w-[350px] sm:w-[550px] h-[300px] sm:h-[450px]"
          />
        </div>
      </div>
    </div>
  );
}

export default Mission;
