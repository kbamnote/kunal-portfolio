import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:kunalbamnote7@gmail.com" data-cursor="disable">
                kunalbamnote7@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>BE in Mechanical Engineering<br />YCCE, Nagpur (2019–2023)</p>
            <br />
            <h4>Awards & Certifications</h4>
            <p>Best Performer (June '24) - Hubnex Labs<br />Web Dev Certificate - Infosys</p>
          </div>
          <div className="contact-box">
            <h4>Social & Contact</h4>
            <a
              href="https://www.linkedin.com/in/kunal-bamnote"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="mailto:kunalbamnote7@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              kunalbamnote7@gmail.com <MdArrowOutward />
            </a>
            <a
              href="tel:+919370339841"
              data-cursor="disable"
              className="contact-social"
            >
              +91 9370339841 <MdArrowOutward />
            </a>
            <a
              href="https://github.com/kunal-bamnote"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Kunal Bamnote</span>
            </h2>
            <h5>
              <MdCopyright /> 2025
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
