import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Projects <span>&</span>
          <br /> Practical Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Application Project</h4>
                <h5>Gym Management System</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built a basic gym management web app to manage member
              registration, attendance, and membership plans. Implemented a
              clean UI with core data-handling features.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development Project</h4>
                <h5>Jewellery Shop Website</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Designed and developed a responsive jewellery e-commerce website
              using HTML, CSS, and JavaScript. Added product listing sections
              and improved navigation for mobile and desktop users.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cyber Security Project</h4>
                <h5>Port Scanner & Vulnerability Assessment Tool</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed a beginner-friendly security tool using Python,
              TypeScript, JavaScript, HTML, and CSS. Integrated Shodan API to
              scan open ports and display basic vulnerability insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
