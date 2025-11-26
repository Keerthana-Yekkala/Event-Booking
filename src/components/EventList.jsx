import React from "react";
import EventCard from "./EventCard";

export default function EventList({ events, handleBooking }) {
  return (
    <div className="events-container">
      {events.map((event) => (
        <EventCard key={event.id} event={event} handleBooking={handleBooking} />
      ))}
    </div>
  );
}
