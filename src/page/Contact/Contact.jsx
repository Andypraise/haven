import React from "react";
import { useInView } from "react-intersection-observer";

function Contact() {
  const { ref, inView } = useInView({
    triggerOnce: true, // animates only once
    threshold: 0.2,    // triggers when 20% is visible
  });

  return (
    <div
      id="contact"
      ref={ref}
      className={`flex flex-col sm:flex-row justify-center mt-10 sm:mt-35 gap-3 sm:gap-30 p-4 
        transition-all duration-1000 ease-out
        ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}
      `}
    >
      <div>
        <h2 className="font-bold text-[40px] sm:text-[55px] text-blue-900">
          Contact form
        </h2>
        <p className="text-blue-900 mt-7 mb-7 text-[15px] sm:text-[20px]">
          The following form demonstrates form <br />
          validation in action. Contact form <br />
          component reduces the amount of time it <br />
          is being re-rendered by the user as it <br />
          embraces uncontrolled form validation to <br />
          reduce any unnecessary performance <br />
          penalty.
        </p>
      </div>

      <div>
        <form action="">
          <label>Name</label>
          <br />
          <input
            type="text"
            placeholder="Your Name"
            className="w-[300px] sm:w-[455px] h-[45px] rounded-[5px] p-4 border border-gray-300 bg-white 
             focus:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-black transition mt-2"
          />
          <br /><br />

          <label>Email</label>
          <br />
          <input
            type="email"
            placeholder="Your Email"
            className="w-[300px] sm:w-[455px] h-[47px] rounded-[5px] p-4 border border-gray-300 bg-white 
             focus:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-black transition mt-2"
          />
          <br /><br />

          <label>Message</label>
          <br />
          <textarea
            placeholder="Your Message"
            className="w-[300px] sm:w-[455px] h-[200px] rounded-[5px] p-4 resize-none border border-gray-300 bg-white 
             focus:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-black transition mt-2"
          ></textarea>

          <div className="flex justify-end mt-3">
            <button
              type="submit"
              className="bg-blue-900 w-[150px] h-[45px] rounded-[5px] cursor-pointer text-white font-bold hover:bg-orange-500 transition-all shadow-2xl"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Contact;
