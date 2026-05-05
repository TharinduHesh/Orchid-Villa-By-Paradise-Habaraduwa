import { BOOKING_URL } from '../constants/externalLinks'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-veil" />
      <div className="container footer-shell">
        <div className="footer-brand-block">
          <img src="/images/819698229.jpg" alt="Orchid Villa logo" className="footer-logo" />
          <p className="footer-mark">ORCHID VILLA</p>
          <p className="footer-mark-sub">By Paradise • Habaraduwa</p>
        </div>

        <div className="footer-grid">
          <section>
            <p className="footer-heading">Get In Touch</p>
            <p>Orchid Villa By Paradise, Habaraduwa, Sri Lanka.</p>
            <p>Call. +94 77 123 4567</p>
            <p>Email. booking@orchidvilla.lk</p>
          </section>

          <section>
            <p className="footer-heading">Useful Links</p>
            <div className="footer-links-grid">
              <div>
                <a href="/">Overview</a>
                <a href="/rooms">Accommodation</a>
                <a href="/booking">Special Offers</a>
                <a href="/contact">Experiences</a>
                <a href="/contact">Gallery</a>
              </div>
              <div>
                <a href="/contact">Testimonials</a>
                <a href="/contact">Location</a>
                <a href="/contact">FAQ</a>
                <a href="/contact">Contact Us</a>
              </div>
            </div>
          </section>

          <section className="footer-reserve">
            <p className="footer-heading">Reserve Now</p>
            <p>Journey begins at Orchid Villa.</p>
            <a href={BOOKING_URL} className="btn btn-solid square footer-button">
              Book Now
            </a>
          </section>
        </div>

        <div className="footer-bottom">
          <a href="/">Privacy Policy</a>
          <a href="/">Terms &amp; Conditions</a>
          <a href="/">Sitemap</a>
          <span>© {new Date().getFullYear()} Orchid Villa By Paradise. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
