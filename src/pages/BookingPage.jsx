import BookingForm from "../components/BookingForm";

export default function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking-page">
      <div className="booking-container">
        <h1>Reserve a Table</h1>
        <p className="booking-subtitle">
          Book your table at Little Lemon and experience authentic Mediterranean cuisine
        </p>
        
        <BookingForm 
          availableTimes={availableTimes}
          dispatch={dispatch}
          submitForm={submitForm}
        />
      </div>
    </section>
  );
}
