import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-left">
            <div className="landing-intro">
              <h2>Hello! I'm</h2>
              <h1>
                KOMAL
                <br />
                <span>GORE</span>
              </h1>
            </div>
          </div>
          <div className="landing-center">
            {children}
          </div>
          <div className="landing-right">
            <div className="landing-info">
              <h3>An Aspiring</h3>
              <h2 className="landing-info-h2">
                <div className="landing-h2-1">Data Analyst</div>
                <div className="landing-h2-2">Data Analyst</div>
              </h2>
              <h2>
                <div className="landing-h2-info">Data Analyst</div>
                <div className="landing-h2-info-1">Data Analyst</div>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Landing;
