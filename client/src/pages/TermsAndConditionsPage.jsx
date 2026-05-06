export default function TermsAndConditionsPage() {
  return (
    <div className="container section policy-section">
      <h1>Terms & Conditions</h1>
      
      <div className="policy-content">
        <p className="intro-text">By booking or staying at Orchid Villa, you agree to:</p>

        <section className="policy-section-item">
          <h3>Guest Obligations</h3>
          <ul>
            <li>Provide accurate booking details</li>
            <li>Pay all applicable charges on time</li>
            <li>Be responsible for any damages caused during your stay</li>
            <li>Follow villa rules and local laws</li>
          </ul>
        </section>

        <section className="policy-section-item">
          <h3>Management Rights</h3>
          <p>Management reserves the right to:</p>
          <ul>
            <li>Refuse service for misconduct</li>
            <li>Charge for damages or violations</li>
          </ul>
        </section>

        <section className="policy-section-item">
          <h3>Booking Confirmation</h3>
          <p>
            All bookings are subject to availability and confirmation.
          </p>
        </section>
      </div>
    </div>
  )
}
