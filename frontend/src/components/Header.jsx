import "../css/Header.css";
import { TypeAnimation } from "react-type-animation";
const Header = () => {
  return (
    <header id="header">
      <div className="heading">
        <h1>
          Data-Driven
          <TypeAnimation
            sequence={[
              " Grade Prediction",
              1000,
              " Performance Insights",
              1000,
              " Student Evaluation",
              1000,
              " Academic Metrics",
              1000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />{" "}
        </h1>
      </div>
      <div id="hero-section">
        <div className="hero-content-wrapper">
          <p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-6 inline"
            >
              <path
                fillRule="evenodd"
                d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm4.5 7.5a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0v-2.25a.75.75 0 0 1 .75-.75Zm3.75-1.5a.75.75 0 0 0-1.5 0v4.5a.75.75 0 0 0 1.5 0V12Zm2.25-3a.75.75 0 0 1 .75.75v6.75a.75.75 0 0 1-1.5 0V9.75A.75.75 0 0 1 13.5 9Zm3.75-1.5a.75.75 0 0 0-1.5 0v9a.75.75 0 0 0 1.5 0v-9Z"
                clipRule="evenodd"
              />
            </svg>
            Not just grades, but growth.
            <br />
            Not just ranks, but potential.
            <br />
            Smart insights for kinder teaching,
            <br />
            so every student finds their best self.
          </p>
          <div className="header-btns">
            <button className="btn1" onClick={() => (window.location.href = "#Analyze")}>Start Analyzing</button>

            <button className="btn2" onClick={() => (window.location.href = "#Sample")}>View Sample Report</button>
          </div>
        </div>
        <div className="hero-image-slider"></div>
      </div>
    </header>
  );
};

export default Header;
