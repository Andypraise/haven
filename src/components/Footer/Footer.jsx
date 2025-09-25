import React from "react";
import { useTranslation } from "react-i18next";

function Footer() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="bg-[#f1f2f3] w-[100%]">
      <div className="flex flex-col justify-center mt-20 pt-10">
        {/* Top Section */}
        <div className="flex flex-col sm:flex-row justify-center gap-10 sm:gap-70 p-4">
          {/* Contact */}
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-[22px]">{t("contact")}</h4>
            <li className="list-none">
              <a
                href=""
                className="text-[15px] text-blue-500 underline decoration-transparent hover:decoration-wavy 
                hover:decoration-orange-500 underline-offset-4 hover:text-orange-500 transition-all"
              >
                {t("tell")}
              </a>
            </li>
            <p>{t("question")}</p>
            <p className="text-[15px] underline cursor-pointer hover:text-orange-500 transition-all">
              {t("chat")}
            </p>
          </div>

          {/* Policy */}
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-[22px]">{t("policy")}</h4>
            <li className="list-none">
              <a href="" className="footer-link">
                {t("appSecurity")}
              </a>
            </li>
            <li className="list-none">
              <a href="" className="footer-link">
                {t("softwarePrinciples")}
              </a>
            </li>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-[22px]"></h4>
            <li className="list-none">
              <a href="" className="footer-link">
                {t("supportCenter")}
              </a>
            </li>
            <li className="list-none">
              <a href="" className="footer-link">
                {t("customerSupport")}
              </a>
            </li>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-center gap-10 sm:gap-70 mt-10 p-4">
          {/* Address */}
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-[22px]">{t("address")}</h4>
            <p>
              Rancho Santa Margarita <br />
              2131 Elk Street <br />
              California
            </p>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-[25px]">{t("company")}</h4>
            <li className="list-none">
              <a href="" className="footer-link">
                {t("about")}
              </a>
            </li>
            <li className="list-none">
              <a href="" className="footer-link">
                {t("blog")}
              </a>
            </li>
            <li className="list-none">
              <a href="" className="footer-link">
                {t("press")}
              </a>
            </li>
            <li className="list-none">
              <a href="" className="footer-link">
                {t("career")}
              </a>
            </li>
          </div>

          {/* Languages */}
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-[22px]">{t("language")}</h4>
            <ul className="space-y-2">
              <li
                onClick={() => changeLanguage("en")}
                className="cursor-pointer flex items-center gap-2 hover:text-orange-500"
              >
                <span className="fi fi-us"></span> English
              </li>
              <li
                onClick={() => changeLanguage("fr")}
                className="cursor-pointer flex items-center gap-2 hover:text-orange-500"
              >
                <span className="fi fi-fr"></span> Français
              </li>
              <li
                onClick={() => changeLanguage("es")}
                className="cursor-pointer flex items-center gap-2 hover:text-orange-500"
              >
                <span className="fi fi-es"></span> Español
              </li>
              <li
                onClick={() => changeLanguage("ig")}
                className="cursor-pointer flex items-center gap-2 hover:text-orange-500"
              >
                <span className="fi fi-ng"></span> Igbo
              </li>
            </ul>
          </div>
        </div>
      </div>
     <div className="flex justify-center flex-col w-[100%] p-10">
        <hr className="max-w-[100%] border-t-[1px]" />
        <div className="flex justify-between gap-4 sm:gap-[200px] mt-4">

            <h1 className="text-4xl font-medium text-blue-900">Haven</h1>
         <a
  href="https://www.facebook.com/rootsnigeria"  // or the shop’s website / page
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="w-[150px] h-[40px] bg-blue-950 rounded-[5px] text-white cursor-pointer hover:bg-blue-800 transition">
    🧉 Buy me a coffee
  </button>
</a>

        </div>
     </div>
    </div>
  );
}

export default Footer;
