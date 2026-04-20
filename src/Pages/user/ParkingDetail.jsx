// ParkingDetail.jsx
import React from "react";
import "../../assets/css/ParkingDetail.css";

function ParkingDetail({ parking }) {
  const data =
    parking || {
      name: "SpotSaver Mumbai Central",
      address: "123 Parking Way, Mumbai, MH",
      city: "Mumbai",
      description:
        "Secure multi-level parking with CCTV, EV chargers and valet support.",
      basePricePerHour: 80,
      slotTypes: [
        { id: "standard", label: "Standard", available: 20, pricePerHour: 80 },
        { id: "compact", label: "Compact", available: 10, pricePerHour: 70 },
        { id: "ev", label: "EV Charging", available: 5, pricePerHour: 120 },
        { id: "vip", label: "VIP Valet", available: 3, pricePerHour: 200 },
      ],
      openingHours: "Open 24/7",
      amenities: ["CCTV", "EV Charging", "Covered Parking", "Valet"],
    };

  return (
    <div className="pd-root">
      <div className="pd-shell">
        <header className="pd-header">
          <div>
            <h1 className="pd-title">{data.name}</h1>
            <p className="pd-address">
              {data.address} • {data.city}
            </p>
          </div>
          <div className="pd-price-pill">From ₹{data.basePricePerHour}/hour</div>
        </header>

        <section className="pd-section pd-section--two-col">
          <div>
            <h2 className="pd-section-title">About this parking</h2>
            <p className="pd-text">{data.description}</p>
          </div>
          <div className="pd-details-block">
            <div className="pd-detail-row">
              <span className="pd-detail-label">Opening hours</span>
              <span className="pd-detail-value">{data.openingHours}</span>
            </div>
            <div className="pd-detail-row">
              <span className="pd-detail-label">Amenities</span>
              <span className="pd-detail-value">
                {data.amenities?.join(", ")}
              </span>
            </div>
          </div>
        </section>

        <section className="pd-section">
          <h2 className="pd-section-title">Slot types & prices</h2>
          <div className="pd-slot-grid">
            {data.slotTypes.map((slot) => {
              const hasSlots = slot.available > 0;
              return (
                <article key={slot.id} className="pd-slot-card">
                  <div className="pd-slot-head">
                    <span className="pd-slot-label">{slot.label}</span>
                    <span className="pd-slot-price">
                      ₹{slot.pricePerHour}/hour
                    </span>
                  </div>
                  <div className="pd-slot-body">
                    <span
                      className={
                        hasSlots ? "pd-slot-available" : "pd-slot-unavailable"
                      }
                    >
                      {hasSlots
                        ? `${slot.available} slots available`
                        : "No slots available"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ParkingDetail;