import Aboutwithouthead from "../2-about/AboutwithoutHead";
import Mainwithouthead from "../3-main/Mainwithouthead";
import Contactwithouthead from "../4-contact/Contactwithouthead";

import "./home.css";
import Header from "../1-header/Header";
import Footer from "../5-footer/Footer";
import Divider from "../7-divider/Divider";
import Testimowithouthead from "../6-testimonials/Testimowithouthead";
const Home = () => {
  return (
    <div className="container">
      <Header />
    
      <Aboutwithouthead />
      <Divider />
      <Mainwithouthead />
      <Divider />
      <Testimowithouthead />
      <Divider />
      <Contactwithouthead />
    
      <Footer />
    </div>
  );
};

export default Home;
