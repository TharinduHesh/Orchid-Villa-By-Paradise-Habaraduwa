import { Link } from 'react-router-dom'
import { rooms } from '../data/rooms'
import { BOOKING_URL } from '../constants/externalLinks'

const galleryFileNames = [
  '807023409.jpg',
  '807023590.jpg',
  '807023600.jpg',
  '807023624.jpg',
  '807023634.jpg',
  '819353198.jpg',
  '819698229.jpg',
  '822573296.jpg',
  '822575325.jpg',
  '822575836 (1).jpg',
  '822575836.jpg',
  'WhatsApp Image 2026-05-05 at 15.09.51 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.51 (2).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.51.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.52 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.52 (2).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.52.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.53 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.53 (2).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.53.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.54 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.54 (2).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.54.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.55 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.55.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.56 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.56 (2).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.56 (3).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.56.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.57 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.57.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.58 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.58.jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.59 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.09.59.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.00 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.00.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.01.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.02 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.02.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.03 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.03.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.04 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.04.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.05 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.05 (2).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.05.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.06 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.06 (2).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.06.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.07 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.07.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.08 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.08.jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.09 (1).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.09 (2).jpeg',
  'WhatsApp Image 2026-05-05 at 15.10.09.jpeg',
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
