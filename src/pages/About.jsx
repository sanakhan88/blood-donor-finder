import PageTransition from "../components/PageTransition";
function About() {
  return (
    <PageTransition>
    <div className="about-container">

      <h1>About Blood Donor Finder ❤️</h1>

      <div className="about-card">

        <h2>Our Mission</h2>

        <p>
          Our mission is to connect blood donors with patients quickly
          during emergencies and help save precious lives.
        </p>

      </div>

      <div className="about-card">

        <h2>Our Vision</h2>

        <p>
          We believe no one should lose their life because blood
          was unavailable at the right time.
        </p>

      </div>

      <div className="about-card">

        <h2>Why Donate Blood?</h2>

        <ul>
          <li>❤️ Save Lives</li>
          <li>❤️ Help Your Community</li>
          <li>❤️ Support Emergency Patients</li>
          <li>❤️ Improve Health Awareness</li>
        </ul>

      </div>

    </div>
    </PageTransition>
  );
}

export default About;