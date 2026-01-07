import Header from "./componenets/1-header/Header";
// import Languages from "./componenets/lang/Languages";
import About from "./componenets/2-about/About";
import Main from "./componenets/3-main/Main";
import Contact from "./componenets/4-contact/Contact";
import Footer from "./componenets/5-footer/Footer";
import { useEffect, useState } from "react";
import cookies from 'js-cookie'



function App() {

    useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300 ) {
        setshowScrollBTN(true)
      }else{
        setshowScrollBTN(false)
      }
      
     })

  }, [])
   const [showScrollBTN, setshowScrollBTN] = useState(false)

   return (
      <div className="container">
      <Header />

      <About />
      <div className="divider" />
      <Main />
      <div className="divider" />
      <Contact />
      <div className="divider" />
      <Footer />
    
  
        <a style={{opacity: showScrollBTN ? 1 : 0, transition: "1s"}} href="#up">
          <button className="icon-keyboard_arrow_up scroll2Top"></button>
        </a>
    
    </div>
  );
}

export default App;

