import { useState } from "react";
import "./main.css";
import { myProjects } from "./myProject";
import { AnimatePresence, motion, spring } from "framer-motion";
import { useTranslation } from "react-i18next";
import Header from "../1-header/Header";
import Divider from "../7-divider/Divider";
import Footer from "../5-footer/Footer";

const Main = () => {
  const { t } = useTranslation();
  const [currentActive, setcurrentActive] = useState("all");
  const [arr, setArr] = useState(myProjects);
  const handleClick = (buttonCategory) => {
    setcurrentActive(buttonCategory);
    const newArr = myProjects.filter((item) => {
      const zzz = item.category.find((myItem) => {
        return myItem === buttonCategory;
      });

      return zzz === buttonCategory;
    });

    setArr(newArr);
  };
  return (
    <div className="container">
      <Header />
      {/* <Divider /> */}
      <main className="flex">
        <section className="flex left-section">
          <button
            onClick={() => {
              setcurrentActive("all");
              setArr(myProjects);
            }}
            className={currentActive === "all" ? "active" : null}
          >
            {t("all Pojects")}
          </button>

          <button
            onClick={() => {
              handleClick("css");
            }}
            className={currentActive === "css" ? "active" : null}
          >
            HTML & CSS
          </button>

          <button
            onClick={() => {
              handleClick("react");
            }}
            className={currentActive === "react" ? "active" : null}
          >
            React & MUI
          </button>

          <button
            onClick={() => {
              handleClick("java");
            }}
            className={currentActive === "java" ? "active" : null}
          >
            Java Script
          </button>

          <button
            onClick={() => {
              handleClick("node");
            }}
            className={currentActive === "node" ? "active" : null}
          >
            Node & Express
          </button>
        </section>









































        <section className="flex right-section">
          <AnimatePresence>
            {arr.map((item) => {
              return (
                <motion.article
                  layout
                  initial={{ transform: "scale(0)" }}
                  animate={{ transform: "scale(1)" }}
                  transition={{ type: "spring", damping: 14, stiffness: 50 }}
                  key={item.imgPath}
                  className="card"
                >
                  <img width={160} src={item.imgPath} alt="" />

                  <div style={{ width: "160px" }} className="box">
                    <h1 className="title">{item.projectTitle}</h1>
                    <p className="sub-title">
                      Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                      Architecto culpa eius saepe suscipit id nam eligendi
                      doloremque voluptate, debitis aliquid!
                    </p>
                    <div className="flex icons">
                      <div style={{ gap: "11px" }} className="flex">
                        <div className="icon-link"></div>
                        <div className="icon-github"></div>
                      </div>
                      <a className="link flex" href="">
                        {t("more")}
                        <span
                          style={{ alignSelf: "end" }}
                          className="icon-arrow-right"
                        ></span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </section>




















        
      </main>
      {/* <Divider /> */}
      <Footer />
    </div>
  );
};

export default Main;
