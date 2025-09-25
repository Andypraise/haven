import React, { useState } from "react";
import menuImage from "../../assets/image2.png"; // your menu icon
import closeImage from "../../assets/close.png"; // add a close icon in your assets

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <nav>
        <div className="flex justify-between sm:justify-around items-center p-4 gap-20">
          {/* Logo */}
          <div>
            <h1 className="text-4xl font-medium text-blue-900">Haven</h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex gap-20">
            <ul className="flex gap-10 pt-3">
              <li>
                <a
                  href="#about"
                  className="text-[20px] text-blue-800 underline decoration-transparent hover:decoration-wavy hover:decoration-orange-500 underline-offset-4 hover:text-orange-500 transition-all"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#mission"
                  className="text-[20px] text-blue-800 underline decoration-transparent hover:decoration-wavy hover:decoration-orange-500 underline-offset-4 hover:text-orange-500 transition-all"
                >
                  Mission
                </a>
              </li>
              <li>
                <a
                  href="#product"
                  className="text-[20px] text-blue-800 underline decoration-transparent hover:decoration-wavy hover:decoration-orange-500 underline-offset-4 hover:text-orange-500 transition-all"
                >
                  Product
                </a>
              </li>
            </ul>
            <div>
              <a href="#contact">
                <button className="bg-blue-900 w-[150px] h-[45px] rounded-[5px] cursor-pointer text-white font-bold hover:bg-orange-500 transition-all shadow-2xl">
                  Contact
                </button>
              </a>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <div className="block sm:hidden cursor-pointer z-50">
            <img
              src={open ? closeImage : menuImage}
              alt="menu"
              className="w-[30px] h-[30px]"
              onClick={() => setOpen(!open)}
            />
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <div
          className={`sm:hidden fixed top-0 right-0 h-full w-[250px] bg-blue-900 text-white p-6 transform ${
            open ? "translate-x-0" : "translate-x-full"
          } transition-transform duration-300 ease-in-out z-40`}
        >
          <ul className="flex flex-col gap-6 mt-10 text-lg font-medium">
            <li>
              <a href="#about" onClick={() => setOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#mission" onClick={() => setOpen(false)}>
                Mission
              </a>
            </li>
            <li>
              <a href="#product" onClick={() => setOpen(false)}>
                Product
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
