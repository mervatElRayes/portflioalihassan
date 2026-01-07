import "./footer.css";
import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();
  return (
    <div className="container">
      <footer className="flex">
        <ul className="flex">
          <li>
            <a href="/about">{t("About")} </a>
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

        <p>
          {t("All rights")} {t("reserved")}.@ 2023 {t("Spencer Sharp")} .
        </p>
      </footer>
    </div>
  );
}

export default Footer;
