import Aboutus from "./aboutus";
import FaqSection from "./faq";
import Home from "./home";
import Services from "./services";
import Studyplans from "./studyplan";

const About = () => {
  return (
    <div>
      <Home/>
      <Aboutus/>
      <Services/>
      <Studyplans/>
      <FaqSection/>
    </div>
  );
};

export default About;
