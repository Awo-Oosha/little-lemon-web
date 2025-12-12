import { useState } from "react";

export default function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("");

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    // Dispatch to update available times based on selected date
    dispatch({ type: "UPDATE_TIMES", date: selectedDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formData = {
      date,
      time,
      guests,
      occasion,
    };
    
    submitForm(formData);
  };

  // Check if form is valid
  const isFormValid = date && time && guests >= 1 && guests <= 10 && occasion;

  return (
    <form 
      className="booking-form" 
      onSubmit={handleSubmit}
      aria-label="Table reservation form"
      role="form"
    >
      <div className="form-group">
        <label htmlFor="res-date">Choose Date *</label>
        <input
          type="date"
          id="res-date"
          name="date"
          value={date}
          onChange={handleDateChange}
          required
          min={new Date().toISOString().split("T")[0]}
          aria-required="true"
          aria-label="Choose reservation date"
          aria-describedby="date-description"
        />
        <span id="date-description" className="sr-only">
          Select a date for your reservation. Must be today or a future date.
        </span>
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose Time *</label>
        <select
          id="res-time"
          name="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
          aria-required="true"
          aria-label="Choose reservation time"
          aria-describedby="time-description"
        >
          <option value="">Select a time</option>
          {availableTimes.map((availableTime) => (
            <option key={availableTime} value={availableTime}>
              {availableTime}
            </option>
          ))}
        </select>
        <span id="time-description" className="sr-only">
          Select a time slot from available options for your chosen date.
        </span>
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of Guests *</label>
        <input
          type="number"
          id="guests"
          name="guests"
          value={guests}
          onChange={(e) => setGuests(parseInt(e.target.value))}
          min="1"
          max="10"
          required
          aria-required="true"
          aria-label="Number of guests"
          aria-describedby="guests-description"
          aria-valuemin="1"
          aria-valuemax="10"
          aria-valuenow={guests}
        />
        <span id="guests-description" className="sr-only">
          Enter the number of guests. Minimum 1, maximum 10.
        </span>
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion *</label>
        <select
          id="occasion"
          name="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          required
          aria-required="true"
          aria-label="Select occasion"
          aria-describedby="occasion-description"
        >
          <option value="">Select an occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
          <option value="Other">Other</option>
        </select>
        <span id="occasion-description" className="sr-only">
          Select the occasion for your reservation.
        </span>
      </div>

      <button
        type="submit"
        className="btn-primary btn-submit"
        disabled={!isFormValid}
        aria-label="Submit reservation form"
        aria-disabled={!isFormValid}
      >
        Make Your Reservation
      </button>
      
      {!isFormValid && (
        <div role="alert" aria-live="polite" className="sr-only">
          Please fill in all required fields to submit your reservation.
        </div>
      )}
    </form>
  );
}
