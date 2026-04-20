import React, { useState } from "react";
import "../../assets/css/parkingsearch.css"; // Import CSS for styling
const API_BASE = "http://localhost:3002/api/parking"; // Backend API base URL

function ParkingSearchPage() {
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    const trimmed = location.trim();
    if (!trimmed) {
      setStatus("Please enter a location.");
      setResults([]);
      return;
    }

    setLoading(true);
    setStatus("Searching...");
    setResults([]);

    try {
      const res = await fetch(
        `${API_BASE}/search?location=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json();

      if (!res.ok) {
        setStatus(data.error || "Something went wrong.");
        setLoading(false);
        return;
      }

      const spots = data.results || [];
      if (spots.length === 0) {
        setStatus(`No parking spots found for "${trimmed}".`);
      } else {
        setStatus(`Found ${spots.length} place(s) in "${trimmed}".`);
      }
      setResults(spots);
    } catch (err) {
      setStatus("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="parking-page">
      <h1 className="parking-title">Search Parking</h1>

      <div className="parking-search-bar">
        <input
          type="text"
          placeholder="Enter location or area (e.g., Mumbai)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={handleKeyDown}
          className="parking-input"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="parking-button"
        >
          {loading ? "Searching..." : "Find Slots"}
        </button>
      </div>

      <div className="parking-status">{status}</div>

      <div className="parking-results">
        {results.map((spot) => {
          const hasSlots = spot.availableSlots > 0;
          return (
            <div key={spot.id} className="parking-card">
              <div className="parking-card-header">
                <strong>{spot.name}</strong>
                <span className="parking-location">{spot.location}</span>
              </div>

              <div className="parking-card-body">
                <span
                  className={
                    hasSlots ? "parking-available" : "parking-no-slots"
                  }
                >
                  {hasSlots
                    ? `${spot.availableSlots} slots available`
                    : "No slots available"}
                </span>
                <span className="parking-price">
                  ₹{spot.pricePerHour}/hour
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ParkingSearchPage;