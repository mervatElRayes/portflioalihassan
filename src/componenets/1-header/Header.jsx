import { useEffect, useState } from "react";
import "./header.css";
import { useTranslation } from "react-i18next";
import Languages from "../lang/Languages";

const Header = () => {
  const { t } = useTranslation();
  const [showModal, setshowModal] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("currentMode") ?? "dark"
  );
  useEffect(() => {
    if (theme === "light") {
      document.body.classList.remove("dark");
      document.body.classList.add("light");
    } else {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    }
  }, [theme]);

  return (
    <header className="container flex">
      <a href="/" className="avatar">
        <img src="../../../public/img/baby.png" alt="" />
      </a>

      <button
        onClick={() => {
          setshowModal(true);
        }}
        className="menu icon-menu flex"
      />

      <Languages />

      <nav id="up">
        <ul className="flex">
          <li>
            <a href="/about">{t("About")}</a>
          </li>
          <li>
            <a href="/main">{t("Main")}</a>
          </li>
          <li>
            <a href="/testimonial">{t("Testimonial")}</a>
          </li>

          <li>
            <a href="/contact">{t("Contact")} </a>
          </li>
        </ul>
      </nav>

      <button
        onClick={() => {
          // send value to local storge
          localStorage.setItem(
            "currentMode",
            theme === "dark" ? "light" : "dark"
          );
          // get value from local storge
          setTheme(localStorage.getItem("currentMode"));
        }}
        className="mode flex"
      >
        {theme === "dark" ? (
          <span className="icon-moon-o"></span>
        ) : (
          <span className="icon-sun"></span>
        )}
      </button>
      {showModal && (
        <div className="fixed">
          <ul className="border modal" style={{ display: "block" }}>
            <li>
              <button
                className="icon-close"
                onClick={() => {
                  setshowModal(false);
                }}
              />
            </li>
            <li>
              <a href="/" className="avatar">
                <img src="../../../public/img/baby.png" alt="" />
              </a>
            </li>
            <li style={{ display: "block" }}>
              <a href="/about">{t("About")}</a>
            </li>
            <li>
              <a href="/main">{t("Main")}</a>
            </li>
            <li>
              <a href="/testimonial">{t("Testimonial")}</a>
            </li>
            <li>
              <a href="/contact">{t("Contact")}</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
