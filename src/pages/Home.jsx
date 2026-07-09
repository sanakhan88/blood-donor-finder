import { Link } from "react-router-dom";
import BloodCompatibility from "./BloodCompatibility";
import PageTransition from "../components/PageTransition";
function Home() {
  return (
    <PageTransition>
    <div className="home">

      {/* ================= HERO SECTION ================= */}

      <section className="hero">
        <div className="hero-content">

          <span className="hero-tag">
            ❤️ Donate Blood • Save Lives
          </span>

          <h1>
  Every <span className="red-text">Drop</span>
  <br />
  Counts,
  <br />
  Every <span className="red-text">Donor</span>
  <br />
  Matters
</h1>
          <p>
            Find blood donors near you in just a few clicks.
            Become a lifesaver by registering as a donor and help patients during emergencies.
          </p>

          <div className="hero-buttons">
            <Link to="/find-blood">
              <button className="find-btn">Find Blood</button>
            </Link>

            <Link to="/become-donor">
              <button className="donor-btn">Become Donor</button>
            </Link>
          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900"
            alt="Blood Donation"
          />
        </div>
      </section>

      {/* ================= STATISTICS ================= */}

      <section className="stats">

        <h2>Our Impact</h2>

        <div className="stats-container">

          <div className="stat-card">
            <h3>2500+</h3>
            <p>Registered Donors</p>
          </div>

          <div className="stat-card">
            <h3>450+</h3>
            <p>Emergency Requests</p>
          </div>

          <div className="stat-card">
            <h3>35+</h3>
            <p>Cities Covered</p>
          </div>

          <div className="stat-card">
            <h3>1800+</h3>
            <p>Successful Donations</p>
          </div>

        </div>

      </section>

      {/* ================= BLOOD GROUPS ================= */}

      <section className="blood-groups">

        <h2>Available Blood Groups</h2>

        <div className="blood-container">

          <div className="blood-card">A+</div>
          <div className="blood-card">A-</div>
          <div className="blood-card">B+</div>
          <div className="blood-card">B-</div>
          <div className="blood-card">AB+</div>
          <div className="blood-card">AB-</div>
          <div className="blood-card">O+</div>
          <div className="blood-card">O-</div>

        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="how-it-works">

        <h2>How It Works</h2>

        <div className="steps-container">

          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Register as a Donor</h3>
            <p>
              Create your account and complete your donor profile with your blood group and location.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Search by Blood Group</h3>
            <p>
              Search blood donors by blood group, city and area in just a few clicks.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Contact Donor</h3>
            <p>
              Contact the donor directly using the provided phone number and details.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">4</div>
            <h3>Save a Life ❤️</h3>
            <p>
              Your blood donation can save lives and bring hope to families in emergencies.
            </p>
          </div>

        </div>

      </section>

      {/* ================= WHY DONATE ================= */}

      <section className="why-donate">

        <h2>Why Donate Blood?</h2>

        <div className="donate-container">

          <div className="donate-card">
            <span>❤️</span>
            <h3>Save Lives</h3>
            <p>
              Every blood donation can save up to three lives and give someone another chance to live.
            </p>
          </div>

          <div className="donate-card">
            <span>🩺</span>
            <h3>Free Health Check</h3>
            <p>
              Before donating, every donor receives a basic health screening at no cost.
            </p>
          </div>

          <div className="donate-card">
            <span>🤝</span>
            <h3>Support Community</h3>
            <p>
              Become a hero in your community by helping hospitals and patients during emergencies.
            </p>
          </div>

        </div>

      </section>

{/* ================= BLOOD COMPATIBILITY ================= */}

<BloodCompatibility />

{/* ================= CALL TO ACTION ================= */}

<section className="cta">

        <h2>Become a Hero Today ❤️</h2>

        <p>
          Join our community of blood donors and help save lives every single day.
        </p>

        <Link to="/register">
          <button className="cta-btn">
            Register Now
          </button>
        </Link>

      </section>
{/* ================= TESTIMONIALS ================= */}

<section className="testimonials">

  <h2>What People Say ❤️</h2>

  <p className="testimonial-subtitle">
    Real stories from people who found blood donors through our platform.
  </p>

  <div className="testimonial-container">

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>
      <p>
        "I found an O+ donor within 20 minutes. This platform really helped my family during an emergency."
      </p>
      <h3>Ali Khan</h3>
      <span>Blood Recipient</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>
      <p>
        "Registering as a donor was very easy. I'm happy to help people in need whenever possible."
      </p>
      <h3>Sara Ahmed</h3>
      <span>Blood Donor</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>
      <p>
        "A beautiful and user-friendly website. It makes finding blood donors quick and simple."
      </p>
      <h3>Ahmed Raza</h3>
      <span>Volunteer</span>
    </div>

  </div>

</section>
    </div>
    </PageTransition>
  );
}

export default Home;