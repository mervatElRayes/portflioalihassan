import "./testimonials.css";
import Container from "react-bootstrap/Container";
import Carousel from "react-bootstrap/Carousel";
import Header from "../1-header/Header";
import Footer from "../5-footer/Footer";
import Divider from "../7-divider/Divider";
import { useTranslation } from "react-i18next";

function Testimonial() {
  const { t } = useTranslation();
  return (
    <div className="container">
      <Header />
      {/* <Divider /> */}
      <section id="testimonials" className="testimonials-block">
        <Carousel>
          <Carousel.Item className="carouselItem">
            <img
              className="carouselImg"
              src="../../../public/img/Person-2.jpg"
              alt="First slide"
            />
            <h6 className="center">{t('Rocky Johnson')}</h6>
            <Carousel.Caption className="carouselCaption">
              <h3 className="carouselH3">{t('CEO')}</h3>
              <p>
                {t('We attest')} {t('to your punctuality')} {t('and accuracy')} {t('in implementing')}
                {('  ')} {t('in the shortest')} {t('time')} {t('and with the best quality')}.
              </p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item className="carouselItem">
            <img
              className="carouselImg"
              src="../../../public/img/Person-3.jpg"
              alt="Second slide"
            />
            <h6 className="center">{t('Jasmin Perry')}</h6>
            <Carousel.Caption className="carouselCaption">
              <h3 className="carouselH3">{t('Accountant')}</h3>
              <p>
                {t('A company')} {t('that offers')} {t('the best prices')} {t('and offers')} {t('throughout the year')}.
              </p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item className="carouselItem">
            <img
              className="carouselImg"
              src="../../../public/img/Person-4.jpg"
              alt="Third slide"
            />
            <h6 className="center">{t('Jon Hilly')}</h6>
            <Carousel.Caption className="carouselCaption">
              <h3 className="carouselH3">{t('Designer')}</h3>
              <p>
              {t('Experts in')} {t('diversity')} {t('and satisfaction')} {t('all customers')}, {t('regardless')} {t('of their choices.')}
              </p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </section>
      {/* <Divider /> */}
      <Footer />
    </div>
  );
}
export default Testimonial;
