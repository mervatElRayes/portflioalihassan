import { useRef } from "react";
import "./about.css";
import devAnimation from "../../animations/dev.json";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Header from "../1-header/Header";
import Footer from "../5-footer/Footer";
import Divider from "../7-divider/Divider";

function About() {
  const lottieRef = useRef();
  const { t } = useTranslation();
  return (
    <div className="container">
      <Header />
      {/* <Divider /> */}
      <section className="hero flex">
        <div className="left-section">
          <div className="parent-avatar flex">
            <motion.img
              initial={{ transform: "scale(0)" }}
              animate={{ transform: "scale(1.1)" }}
              transition={{ damping: 8, type: "spring", stiffness: 100 }}
              src="/public/12.jpg"
              className="avatar"
              alt=""
            />
            <div className="icon-verified"></div>
          </div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 15 }}
            className="title"
          >
            {t("Software_designer")}, 
             {t("founder")},{t("and amateur astronaut")}
            .
          </motion.h1>

         <p className="sub-title">
            {t("I am a software")}, {t("designer")} {t("and entrepreneur")}{" "}
            {t("based")} {t("in New York City")}. {t("I am the")} {t("founder")}{" "}
            {t("and")} CEO of Planetaria, {t("where we develop")}{" "}
            {t("technologies")} {t("that empower")}
            {t("regular people")} {t("to explore space")}{" "}
            {t("on their own terms")}.
          </p> 

          <div className="all-icons flex">
            <div className="icon icon-twitter"></div>
            <div className="icon icon-instagram"></div>
            <div className="icon icon-github"></div>
            <div className="icon icon-linkedin"></div>
          </div>
        </div>

        <div className="right-section animation">
          <Lottie
            lottieRef={lottieRef}
            onLoadedImages={() => {
              // @ts-ignore
              //https://lottiereact.com/
              lottieRef.current.setSpeed(0.8);
            }}
            animationData={devAnimation}
          />
        </div>
      </section>
      {/* <Divider /> */}
      <Footer />
    </div>
  );
}

export default About;
