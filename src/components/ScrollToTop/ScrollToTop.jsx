import React, { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react"; // icon library (npm install lucide-react)

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-9 p-3 rounded-full bg-blue-100 shadow-lg hover:shadow-2xl transition z-50"
        >
          <ChevronUp className="text-purple-800 w-6 h-6" />
        </button>
      )}
    </>
  );
}

export default ScrollToTop;
