import PageTransition from "../components/PageTransition";
function Contact() {
  return (
    <PageTransition>
    <div className="contact-container">

      <h1>Contact Us</h1>

      <div className="contact-box">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p><strong>📞 Phone:</strong> +92 300 1234567</p>

          <p><strong>📧 Email:</strong> support@blooddonor.com</p>

          <p><strong>📍 Address:</strong> Karachi, Pakistan</p>

          <p>
            We are available 24/7 to help people find blood donors during emergencies.
          </p>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            placeholder="Write Your Message..."
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
    </PageTransition>
  );
}

export default Contact;