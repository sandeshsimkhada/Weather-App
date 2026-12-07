
import "./About.css";

export default function About() {
  return (
    <div className="about-container">

      <section className="about-hero">
        <h1>About Weather Detector</h1>
        <p>
          Learn more about our weather detection application.
        </p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h2>Welcome to Weather Detector!</h2>

          <p>
            Weather Detector is a web-based application designed
            to provide users with useful and up-to-date weather
            information. Users can search for a city and check
            its current weather conditions.
          </p>

          <p>
            The application provides weather details such as
            temperature, humidity, wind speed, and general weather
            conditions. It helps users understand the weather
            before planning their daily activities.
          </p>

          <p>
            The main purpose of this project is to make weather
            information easy to access through a simple and
            user-friendly interface.
          </p>
        </div>
      </section>

      <section className="about-details">

        <div className="about-card">
          <h3>Project Features</h3>
          <p>Search weather by city name</p>
          <p>Display current temperature</p>
          <p>Show humidity and wind speed</p>
          <p>Display weather conditions</p>
        </div>

        <div className="about-card">
          <h3>Technologies Used</h3>
          <p>React.js</p>
          <p>JavaScript</p>
          <p>HTML</p>
          <p>CSS</p>
          <p>Weather API</p>
        </div>

        <div className="about-card">
          <h3>Project Goal</h3>
          <p>
            To create a simple and responsive weather application
            that helps users access weather information quickly
            and easily.
          </p>
        </div>

      </section>
    </div>
  );
}
