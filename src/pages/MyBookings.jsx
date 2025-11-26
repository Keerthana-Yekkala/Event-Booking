import React from "react";
import { Link } from "react-router-dom";

export default function MyBookings({ bookings }) {
  return (
    <div className="mybookings-page">
      <h1>📘 My Bookings</h1>

      <Link to="/" className="back-btn">Back</Link>

      {bookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        <div className="bookings-container">
          {bookings.map((ev, index) => (
            <div key={index} className="booking-card">
              <h3>{ev.title}</h3>
              <p>{ev.date} • {ev.time}</p>
              <p>{ev.location}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
