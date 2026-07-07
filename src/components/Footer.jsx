import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">
          <h2>❤️ Blood Donor Finder</h2>

          <p>
            Every drop counts. Join our community and help save lives
            by becoming a blood donor.
          </p>
        </div>

        <div className="footer-box">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/become-donor">Become Donor</Link>
          <Link to="/find-blood">Find Blood</Link>
          <Link to="/emergency">Emergency</Link>

        </div>

        <div className="footer-box">

          <h3>Contact</h3>

          <p>📍 Karachi, Pakistan</p>
          <p>📞 +92 300 1234567</p>
          <p>📧 blooddonor@gmail.com</p>

        </div>

        <div className="footer-box">

          <h3>Follow Us</h3>

          <p>Facebook</p>
          <p>Instagram</p>
          <p>LinkedIn</p>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Blood Donor Finder | All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;