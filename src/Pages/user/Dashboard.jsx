import React, { useState } from "react";
import "../../assets/css/Dashboard.css";

const MOCK_LOTS = [
  {
    id: 1,
    name: "City Center Plaza",
    distance: "0.5 km",
    address: "Near Metro Station, Sector 21",
    totalSlots: 120,
    availableSlots: 34,
    supportsEV: true,
    supportsHandicap: true,
    type: "car",
  },
  {
    id: 2,
    name: "Tech Park Basement",
    distance: "1.2 km",
    address: "IT Park Road, Tower 3",
    totalSlots: 80,
    availableSlots: 12,
    supportsEV: false,
    supportsHandicap: true,
    type: "car",
  },
  {
    id: 3,
    name: "Market Street Parking",
    distance: "0.9 km",
    address: "Main Market, Block B",
    totalSlots: 50,
    availableSlots: 5,
    supportsEV: true,
    supportsHandicap: false,
    type: "bike",
  },
  {
    id: 4,
    name: "EV Hub Garage",
    distance: "2.0 km",
    address: "Green Energy Lane",
    totalSlots: 40,
    availableSlots: 27,
    supportsEV: true,
    supportsHandicap: true,
    type: "car",
  },
];

const DashboardPage = () => {
  const [filterEV, setFilterEV] = useState(false);
  const [filterHandicap, setFilterHandicap] = useState(false);
  const [vehicleType, setVehicleType] = useState("all");

  const filteredLots = MOCK_LOTS.filter((lot) => {
    if (filterEV && !lot.supportsEV) return false;
    if (filterHandicap && !lot.supportsHandicap) return false;
    if (vehicleType !== "all" && lot.type !== vehicleType) return false;
    return true;
  });

  return (
    <div className="dashboard-page">


      <main className="dash-main">
        {/* TOP BAR */}
        <section className="dash-hero">
          <div>
            <p className="dash-kicker">Live Parking Overview</p>
            <h1 className="dash-title">Nearby Parking Dashboard</h1>
            <p className="dash-subtitle">
              View nearby parking lots, check available slots, and filter by EV,
              handicap access, and vehicle type.
            </p>
          </div>

          <div className="dash-map-placeholder">
            Map / Live View
          </div>
        </section>

        {/* FILTERS */}
        <section className="dash-filters">
          <div className="dash-filter-group">
            <label className="dash-checkbox">
              <input
                type="checkbox"
                checked={filterEV}
                onChange={(e) => setFilterEV(e.target.checked)}
              />
              <span>EV charging</span>
            </label>

            <label className="dash-checkbox">
              <input
                type="checkbox"
                checked={filterHandicap}
                onChange={(e) => setFilterHandicap(e.target.checked)}
              />
              <span>Handicap access</span>
            </label>
          </div>

          <div className="dash-filter-group dash-vehicle-type">
            <span className="dash-filter-label">Vehicle:</span>
            <button
              className={
                vehicleType === "all"
                  ? "dash-pill dash-pill-active"
                  : "dash-pill"
              }
              onClick={() => setVehicleType("all")}
            >
              All
            </button>
            <button
              className={
                vehicleType === "car"
                  ? "dash-pill dash-pill-active"
                  : "dash-pill"
              }
              onClick={() => setVehicleType("car")}
            >
              Car
            </button>
            <button
              className={
                vehicleType === "bike"
                  ? "dash-pill dash-pill-active"
                  : "dash-pill"
              }
              onClick={() => setVehicleType("bike")}
            >
              Bike
            </button>
          </div>
        </section>

        {/* LOTS LIST */}
        <section className="dash-lots">
          <header className="dash-lots-header">
            <h2>Nearby Parking Lots</h2>
            <p>{filteredLots.length} locations found</p>
          </header>

          <div className="dash-lots-grid">
            {filteredLots.map((lot) => (
              <article key={lot.id} className="dash-lot-card">
                <div className="dash-lot-top">
                  <div>
                    <h3 className="dash-lot-name">{lot.name}</h3>
                    <p className="dash-lot-address">{lot.address}</p>
                    <p className="dash-lot-distance">{lot.distance} away</p>
                  </div>
                  <div className="dash-lot-availability">
                    <span className="dash-lot-available">
                      {lot.availableSlots}
                    </span>
                    <span className="dash-lot-label">Available</span>
                    <span className="dash-lot-total">
                      / {lot.totalSlots} total
                    </span>
                  </div>
                </div>

                <div className="dash-lot-tags">
                  <span className="dash-tag dash-tag-type">
                    {lot.type === "car" ? "Car" : "Bike"}
                  </span>
                  {lot.supportsEV && (
                    <span className="dash-tag dash-tag-ev">EV</span>
                  )}
                  {lot.supportsHandicap && (
                    <span className="dash-tag dash-tag-handicap">
                      Handicap
                    </span>
                  )}
                </div>

                <div className="dash-lot-actions">
                  <button className="dash-btn-primary">
                    View Details
                  </button>
                  <button className="dash-btn-secondary">
                    Navigate
                  </button>
                </div>
              </article>
            ))}

            {filteredLots.length === 0 && (
              <div className="dash-empty">
                No parking lots match your filters yet.
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
