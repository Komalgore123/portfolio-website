import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My <span>Education</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Engineering</h4>
                <h5>SNJB's COE, Chandwad</h5>
              </div>
              <h3>Pursuing</h3>
            </div>
            <p>CGPA: 8.88</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Honours</h4>
                <h5>SNJB's COE, Chandwad</h5>
              </div>
              <h3>Pursuing</h3>
            </div>
            <p>-</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>HSC</h4>
                <h5>K.B.H.Jr.College Malegaon Camp, Malegaon</h5>
              </div>
              <h3>2023-2024</h3>
            </div>
            <p>Percentage: 77.17%</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SSC</h4>
                <h5>T.K.R.H.Vidyalaya, Nimgaon</h5>
              </div>
              <h3>2021-2022</h3>
            </div>
            <p>Percentage: 91.40%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
