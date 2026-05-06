export default function ContactPage() {
  return (
    <div className="page-container contact-page">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Get In Touch</p>
          <h1>Contact Orchid Villa By Paradise</h1>
          <p className="subtitle">We'd love to hear from you. Reach out to us for bookings, inquiries, or any questions.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>Telephone</h3>
            <p>
              <a href="tel:+94775444135">+94 775 444 135</a>
            </p>
            <p className="contact-label">Call us for immediate assistance</p>
          </div>

          <div className="contact-card">
            <h3>Email</h3>
            <p>
              <a href="mailto:paradisegloballeisures@gmail.com">paradisegloballeisures@gmail.com</a>
            </p>
            <p className="contact-label">Send us an email anytime</p>
          </div>

          <div className="contact-card">
            <h3>Address</h3>
            <p>
              Nambanmullawatta, Dikkumbura Road<br />
              Habaraduwa, Galle<br />
              Southern Province, 80630<br />
              Sri Lanka
            </p>
            <p className="contact-label">Visit us at our villa</p>
          </div>
        </div>
      </div>
    </div>
  )
}
