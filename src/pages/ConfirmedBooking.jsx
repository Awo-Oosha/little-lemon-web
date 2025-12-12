import { Link } from "react-router-dom";

export default function ConfirmedBooking() {
  return (
    <section className="confirmed-booking">
      <div className="confirmed-container">
        <div className="success-icon">✓</div>
        <h1>Booking Confirmed!</h1>
        <p className="confirmation-message">
          Thank you for choosing Little Lemon! Your table reservation has been successfully confirmed.
        </p>
        <p className="confirmation-details">
          You will receive a confirmation email shortly with all the details of your reservation.
        </p>
        <div className="confirmation-actions">
          <Link to="/">
            <button className="btn-primary">Return to Homepage</button>
          </Link>
          <Link to="/booking">
            <button className="btn-secondary">Make Another Reservation</button>
          </Link>
        </div>
      </div>
    </section>
  );
}
