import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Filters from "../components/Filters";
import EventList from "../components/EventList";

export default function Home({
  events,
  setEvents,
  myBookings,
  setMyBookings
}) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterLocation, setFilterLocation] = useState("All");
  const [sortOption, setSortOption] = useState("None");
  const [bookedEvent, setBookedEvent] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  // Booking
  const handleBooking = (event) => {
    if (event.seats > 0) {
      const updatedEvents = events.map((ev) =>
        ev.id === event.id ? { ...ev, seats: ev.seats - 1 } : ev
      );
      setEvents(updatedEvents);

      setMyBookings([...myBookings, event]);
      setBookedEvent(event);
      setShowPopup(true);
    }
  };

  // Filtering
  const filteredEvents = events
    .filter((ev) =>
      ev.title.toLowerCase().includes(search.toLowerCase()) ||
      ev.location.toLowerCase().includes(search.toLowerCase())
    )
    .filter((ev) => (filterType === "All" ? true : ev.type === filterType))
    .filter((ev) => (filterLocation === "All" ? true : ev.location === filterLocation))
    .sort((a, b) => {
      if (sortOption === "Price Low-High") return a.price - b.price;
      if (sortOption === "Price High-Low") return b.price - a.price;
      if (sortOption === "Date") return new Date(a.date) - new Date(b.date);
      return 0;
    });

  return (
    <div className="app">
      <Navbar />

      <h1 className="heading">🎟 Event Booking App</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        setFilterType={setFilterType}
        setFilterLocation={setFilterLocation}
        setSortOption={setSortOption}
      />

      <EventList events={filteredEvents} handleBooking={handleBooking} />

      {showPopup && (
        <div className="popup">
          <div className="popup-box">
            <h2>Booking Confirmed 🎉</h2>
            <p>You booked: <strong>{bookedEvent.title}</strong></p>
            <button className="close-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
