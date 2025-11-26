import React from "react";

export default function Filters({
  search,
  setSearch,
  setFilterType,
  setFilterLocation,
  setSortOption
}) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search by title or location"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setFilterType(e.target.value)}>
        <option value="All">All Types</option>
        <option value="Free">Free</option>
        <option value="Paid">Paid</option>
      </select>

      <select onChange={(e) => setFilterLocation(e.target.value)}>
        <option value="All">All Locations</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Delhi">Delhi</option>
        <option value="Bengaluru">Bengaluru</option>
      </select>

      <select onChange={(e) => setSortOption(e.target.value)}>
        <option value="None">Sort By</option>
        <option value="Price Low-High">Price: Low to High</option>
        <option value="Price High-Low">Price: High to Low</option>
        <option value="Date">Date</option>
      </select>
    </div>
  );
}
