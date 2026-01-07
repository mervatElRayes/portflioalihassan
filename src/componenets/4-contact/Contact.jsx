
import "./contact.css";
import { useForm, ValidationError } from "@formspree/react";
import Lottie from "lottie-react";
import doneAnimation from "../../animations/done.json";
import contactAnimation from "../../animations/contact.json";
import { useTranslation } from "react-i18next";
import Header from "../1-header/Header";
import Footer from "../5-footer/Footer";

function Contact() {
  const { t } = useTranslation();
  const [state, handleSubmit] = useForm("xoqoybjl");

  return (
    <div className="container">
    <Header />
    <section className="contact-us" id="contactUs">
      <h1 className="title">
        <span className="icon-envelope">  {t('Contact Us')} </span>
      </h1>
      <p className="sub-title">
        {t('Contact Us')} {t('for more')}  {t('from')} {t('information')}  {t('and will Get notified')} {t('when we Puvlish')}
         {t('something new')}.
      </p>

      <div style={{ justifyContent: "space-between" }} className="flex">
        <form onSubmit={handleSubmit} className="contactForm border">
          <div className="flex">
            <label htmlFor="email">{t('Email Address')}:</label>
            <input
              autoComplete="off"
              required
              type="email"
              name="email"
              id="email"
            />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>
          <div className="flex" style={{ marginTop: "24px" }}>
            <label htmlFor="message">  {t('Your Maessage')}  </label>
            <textarea required name="message" id="message"></textarea>
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>

          <button type="submit" disabled={state.submitting} className="submit">
            {state.submitting ? "Submitting ..." : "Submit"}
          </button>

          {state.succeeded && (
            <p
            className="messageDone"
              style={{ display: "flex", fontSize: "16px", marginTop: "1.7rem" }}
            >
              <Lottie
                loop={false}
                style={{ height: "33px" }}
                animationData={doneAnimation}
              />
              {t('Your message has been sent successfully')} 👌
            </p>
          )}
        </form>
        <div className="animation">
          <Lottie
          className="contact-animation"
            style={{ height: "355px", backgroundColor: "var(--secondary)" }}
            animationData={contactAnimation}
          />
        </div>
      </div>
    </section>
    <Footer />
    </div>
  );
}

export default Contact;
