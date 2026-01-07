import "./testimonials.css";
import Container from "react-bootstrap/Container";
import Carousel from "react-bootstrap/Carousel";

import Divider from "../7-divider/Divider";
import { useTranslation } from "react-i18next";




function Testimonial() {
  const { t } = useTranslation();
  return (
  <div className="container">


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
                {t('We attest')} {t('to your punctuality')} {t('and accuracy')} {t('in implementing')} {t('Whatever the required')} 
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



















    {/* <Carousel>
      <Carousel.Item className="carouselItem">
        <img className="carouselImg" src="../../../public/img/Person-2.jpg" alt="First slide" />
        <h6 className="center">Shickoo</h6>
        <Carousel.Caption className="carouselCaption">
          <h3>Accountant</h3>
          <p></p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item className="carouselItem">
        <img className="carouselImg" src="../../../public/img/Person-3.jpg" alt="Second slide" />
        <h6 className="center">Jasmin Perry</h6>
        <Carousel.Caption className="carouselCaption">
          <h3>Accountant</h3>
          <p>A company that offers the best prices and offers throughout the year..</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item className="carouselItem">
        <img className="carouselImg" src="../../../public/img/Person-4.jpg" alt="Third slide" />
        <h6 className="center">mervat</h6>
        <Carousel.Caption className="carouselCaption">
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel> */}






    </section>
  

  
  </div>
  );
}
export default Testimonial;
