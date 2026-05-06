import { Link } from 'react-router-dom'
import { rooms } from '../data/rooms'
import { BOOKING_URL } from '../constants/externalLinks'

// Curated gallery - showing one image from each timestamp group to avoid duplicates
const galleryFileNames = [
  '807023409.jpg',
  '807023590.jpg',
  '807023600.jpg',
  '807023624.jpg',
  '807023634.jpg',
  '819353198.jpg',
  '822573296.jpg',
  '822575325.jpg',
  '822575836.jpg',
  'WhatsApp Image 2026-05-05 at 15.09.51.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.52 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.53.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.54 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.55 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.56 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.57 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.58 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.59 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.00 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.01.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.02 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.03 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.04 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.05 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.06 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.07 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.08 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.09 (1).jpeg',
]

const gallery = galleryFileNames.map((fileName) => `/images/${encodeURIComponent(fileName)}`)

const offers = [
  {
    title: 'Advance Purchase Offer',
    text: 'Book early and enjoy special savings for your tropical retreat.',
    image: '/images/822575836 (1).jpg',
  },
  {
    title: 'Extended Stay Benefits',
    text: 'Stay longer and receive curated dining and wellness value adds.',
    image: '/images/807023624.jpg',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <img src="/images/822573296.jpg" alt="Orchid Villa evening experience" className="hero-image" />
        <div className="hero-overlay">
          <div className="container hero-content">
            <p className="eyebrow">ORCHID VILLA BY PARADISE</p>
            <h1>Orchid Villa by Paradise Habaraduwa</h1>
            <p>
              Where ocean breeze, contemporary comforts, and effortless Sri Lankan hospitality meet.
            </p>
            <div className="hero-actions">
              <a href={BOOKING_URL} className="btn btn-solid">
                Book Now
              </a>
            </div>
          </div>
        </div>

        <div className="review-chip">
          <span className="score">4.8</span>
          <span>/5 Excellent</span>
          <small>612 reviews</small>
        </div>
      </section>

      <section className="container section intro-section">
        <h2 className="display-title">ORCHID VILLA&apos;S TIMELESS ESCAPE</h2>
        <div className="split-copy">
          <div>
            <p className="eyebrow line">ORCHID VILLA BY PARADISE</p>
            <h3>Luxury, serenity, and coastal views above Habaraduwa</h3>
            <a href="#rooms" className="text-link">
              Explore More
            </a>
          </div>
          <p>
            Moments from the beach yet beautifully secluded, Orchid Villa offers sunlit suites,
            tropical gardens, and personalized service designed for slow, restorative getaways.
          </p>
        </div>
      </section>

      <section className="container section feature-section">
        <img src="/images/819353198.jpg" alt="Orchid Villa architecture" className="feature-image" />
        <div>
          <h3>Book Direct and Make the Most</h3>
          <ul className="feature-list">
            <li>Best Rate Guaranteed with added value benefits.</li>
            <li>Flexible check-in and check-out support.</li>
            <li>Exclusive dining and wellness privileges.</li>
            <li>Personalized host assistance from arrival to departure.</li>
          </ul>
        </div>
      </section>

      <section className="container section" id="rooms">
        <div className="section-head row-head">
          <p className="eyebrow line">Explore Rooms</p>
          <a href="#" className="text-link">
            Explore All
          </a>
        </div>
        <h2 className="section-title">Boutique Rooms with Timeless Elegance</h2>
        <div className="room-grid large-cards">
          {rooms.map((room) => (
            <article key={room.id} className="room-card">
              <img src={room.image} alt={room.name} />
              <div>
                <h3>{room.name.toUpperCase()}</h3>
                <p className="price-tag">From ${room.price} per night</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section offers-layout" id="offers">
        <div>
          <p className="eyebrow line">Explore Offers</p>
          <h2 className="section-title">Exclusive stays, exceptional savings</h2>
          <p>
            Unlock curated offers with unmatched comfort, stunning scenery, and benefits reserved just for you.
          </p>
          <a href="#" className="text-link">
            Explore All
          </a>
        </div>
        <div className="offers-grid">
          {offers.map((offer) => (
            <article key={offer.title} className="offer-card">
              <img src={offer.image} alt={offer.title} />
              <div className="offer-overlay">
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section experience-layout" id="experiences">
        <img src="/images/807023600.jpg" alt="Dining at Orchid Villa" />
        <div>
          <p className="eyebrow line">Chef by Orchid Villa</p>
          <h2 className="section-title">Where East Meets West on Every Plate</h2>
          <p>
            Delight in refined coastal cuisine surrounded by lush views, creating a memorable dining experience.
          </p>
          <a href="#" className="text-link">
            Explore All
          </a>
        </div>
      </section>

      <section className="container section" id="about">
        <div className="section-head">
          <p className="eyebrow line">About Us</p>
          <h2 className="section-title">Welcome to Orchid Villa By Paradise</h2>
        </div>
        <div className="about-content">
          <img src="/images/822575836.jpg" alt="Orchid Villa by Paradise, Galle" className="about-image" />
          <div className="about-text">
            <h3>Orchid Villa By Paradise – Your Tranquil Getaway in Habaraduwa</h3>
            <p>
              Nestled along the pristine southern coastline of Sri Lanka, Orchid Villa by Paradise in Habaraduwa is a serene sanctuary where tropical elegance meets modern comfort. Surrounded by swaying palms, golden sandy beaches, and the soothing rhythm of the Indian Ocean, this exclusive villa offers a refined escape for travelers seeking privacy, relaxation, and authentic coastal charm.
            </p>
            <p>
              Orchid Villa is thoughtfully designed to blend contemporary luxury with the natural beauty of its surroundings. Spacious interiors, stylish furnishings, and open-plan living spaces create a light-filled ambiance that feels both sophisticated and welcoming. Large windows and outdoor areas invite in the ocean breeze, allowing guests to fully immerse themselves in the tranquil atmosphere of Habaraduwa.
            </p>
            <p>
              Whether you are planning a romantic getaway, a family holiday, or a peaceful retreat with friends, the villa provides the perfect balance of comfort and exclusivity. Orchid Villa by Paradise is more than just a place to stay—it is an experience crafted around comfort, tranquility, and coastal beauty.
            </p>
          </div>
        </div>

        <div className="about-features">
          <div className="feature-card">
            <h4>About the Villa</h4>
            <p>
              Located on Nambanmullawatta, Dikkumbura Road, Habaraduwa, Galle, Southern Province, 80630, Orchid Villa By Paradise is a well-loved accommodation option known for its welcoming environment and personalized service. The villa has earned high praise from guests for its attentive staff and overall comfort.
            </p>
            <p className="contact-info">
              <strong>Telephone:</strong> <a href="tel:+94775444135">+94 775 444 135</a><br />
              <strong>Email:</strong> <a href="mailto:paradisegloballeisures@gmail.com">paradisegloballeisures@gmail.com</a><br />
              <strong>Address:</strong> Nambanmullawatta, Dikkumbura Road, Habaraduwa, Southern Province, Sri Lanka
            </p>
          </div>

          <div className="feature-card">
            <h4>What Makes It Special</h4>
            <ul>
              <li><strong>Peaceful Location:</strong> Habaraduwa is a charming coastal town just a short drive from the historic city of Galle, offering travelers easy access to pristine beaches and local culture.</li>
              <li><strong>Comfort & Ambience:</strong> The resort provides a calm and soothing environment — perfect for relaxation.</li>
              <li><strong>Warm Hospitality:</strong> Guests consistently highlight the friendly and helpful staff who go out of their way to ensure a pleasant stay.</li>
              <li><strong>Ideal Base for Exploring:</strong> From Habaraduwa, visitors can explore nearby attractions such as Unawatuna, Koggala, Ahangama, Mirissa Beach, and the historic Galle Fort.</li>
            </ul>
          </div>

          <div className="feature-card">
            <h4>Comfort and Elegance</h4>
            <p>
              Orchid Villa by Paradise focuses on comfort and simplicity, providing guests with essential amenities needed for a comfortable stay. Every detail is curated to ensure a memorable stay:
            </p>
            <ul>
              <li>Beautifully appointed bedrooms designed for ultimate relaxation</li>
              <li>Expansive living and dining areas ideal for gathering and entertaining</li>
              <li>A private outdoor space perfect for lounging and soaking in the tropical sunshine</li>
              <li>Modern amenities that cater to both short and extended stays</li>
            </ul>
          </div>
        </div>

        <div className="nearby-attractions">
          <h3>Nearby Attractions</h3>
          <p>While staying at Orchid Villa By Paradise, you're just minutes away from some of Southern Sri Lanka's most beautiful spots:</p>
          <div className="attractions-grid">
            <div className="attraction-item">
              <h5>Koggala Beach</h5>
              <p>Golden sands and inviting waters perfect for swimming and sunbathing</p>
            </div>
            <div className="attraction-item">
              <h5>Unawatuna Beach</h5>
              <p>World-renowned bay with coral reefs and vibrant nightlife</p>
            </div>
            <div className="attraction-item">
              <h5>Galle Fort</h5>
              <p>A UNESCO World Heritage Site rich with colonial history and culture</p>
            </div>
            <div className="attraction-item">
              <h5>Ahangama Beach</h5>
              <p>Stilt fishermen stand balanced on wooden poles just offshore</p>
            </div>
            <div className="attraction-item">
              <h5>Mirissa Beach</h5>
              <p>Peaceful, tropical vibe with boutique hotels, cozy cafés, and suitable for surfing</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container section" id="gallery">
        <div className="section-head">
          <p className="eyebrow line">Gallery</p>
          <h2 className="section-title">Discover the atmosphere of Orchid Villa</h2>
        </div>
        <div className="gallery-grid">
          {gallery.map((image) => (
            <img key={image} src={image} alt="Orchid Villa gallery" />
          ))}
        </div>
      </section>
    </>
  )
}
