import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Elite Associate</h5>
              </div>
              <h3>2025 - Present</h3>
            </div>
            <p>
              Developed 14+ responsive websites (React.js, Next.js). Built mobile apps using React Native. Designed Lead & Property Management Systems for sales automation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Kartik Engitech</h5>
              </div>
              <h3>2024 - 2025</h3>
            </div>
            <p>
              Developed responsive web applications using React.js and TailwindCSS. Led UI/UX design reviews to improve usability and implemented Git branching strategies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Hubnex Labs</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed responsive web interfaces that increased user engagement by 40%. Built reusable UI component libraries and managed workflows using Git.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
