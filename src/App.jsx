import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MyBookings from "./pages/MyBookings";
import "./styles.css"

export default function App() {
  const initialEvents = [
    {
      id: 1,
      title: "Music Concert",
      date: "2025-01-10",
      time: "7:00 PM",
      location: "Hyderabad",
      price: 299,
      type: "Paid",
      seats: 50,
      image: "/events/music.jpg"
    },
    {
      id: 2,
      title: "Tech Conference",
      date: "2025-02-14",
      time: "10:00 AM",
      location: "Bengaluru",
      price: 0,
      type: "Free",
      seats: 100,
      image: "/events/tech.jpg"
    },
    {
      id: 3,
      title: "Art Exhibition",
      date: "2025-03-21",
      time: "11:00 AM",
      location: "Mumbai",
      price: 199,
      type: "Paid",
      seats: 30,
      image: "/events/art.jpg"
    },
    {
      id: 4,
      title: "Food Festival",
      date: "2025-04-05",
      time: "5:00 PM",
      location: "Delhi",
      price: 99,
      type: "Paid",
      seats: 80,
      image: "/events/food.jpg"
    }
  ];

  const [events, setEvents] = useState(initialEvents);
  const [myBookings, setMyBookings] = useState([]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            events={events}
            setEvents={setEvents}
            myBookings={myBookings}
            setMyBookings={setMyBookings}
          />
        }
      />
      <Route
        path="/mybookings"
        element={<MyBookings bookings={myBookings} />}
      />
    </Routes>
  );
}
