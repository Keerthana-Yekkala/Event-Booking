import React from "react";

export default function EventCard({ event, handleBooking }) {
  return (
    <div className="event-card">
      <img src={event.image} className="event-img" alt={event.title} />
      <h2>{event.title}</h2>
      <p>📅 {event.date}</p>
      <p>⏰ {event.time}</p>
      <p>📍 {event.location}</p>
      <p className="price">
        {event.type === "Free" ? "Free" : `₹ ${event.price}`}
      </p>
      <p className="seats">Seats Left: {event.seats}</p>
      <button
        className="btn"
        disabled={event.seats === 0}
        onClick={() => handleBooking(event)}
      >
        {event.seats === 0 ? "Sold Out" : "Book Now"}
      </button>
    </div>
  );
}
