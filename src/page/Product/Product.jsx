import React from "react";
import { useInView } from "react-intersection-observer";
import productImage from "../../assets/image6.png";

function Product() {
  const { ref, inView } = useInView({
    triggerOnce: true,  // animate only once
    threshold: 0.2,     // fire when 20% is visible
  });

  return (
    <div>
      <div
        id="product"
        ref={ref}
        className={`flex flex-col sm:flex-row justify-center mt-10 sm:mt-35 gap-3 sm:gap-30 p-4
          transition-all duration-1000 ease-out
          ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        {/* Image Section */}
        <div
          className={`transition-all duration-1000 delay-200
            ${inView ? "opacity-100 -translate-x-0" : "opacity-0 -translate-x-10"}
          `}
        >
          <img
            src={productImage}
            alt="Product showcase"
            className="w-[350px] sm:w-[550px] h-[300px] sm:h-[400px]"
          />
        </div>

        {/* Text Section */}
        <div
          className={`transition-all duration-1000 delay-400
            ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
          `}
        >
          <h2 className="font-bold text-[40px] sm:text-[55px] text-blue-900">
            That's about it!
          </h2>
          <p className="text-blue-900 mt-7 mb-7 text-[15px] sm:text-[20px]">
            If you are familiar with React, or SPA frameworks in <br />
            general, there shouldn't be any confusing parts <br />
            about this template. If not, you can always reach <br />
            out to me and I'll try my best to answer your <br />
            questions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Product;
