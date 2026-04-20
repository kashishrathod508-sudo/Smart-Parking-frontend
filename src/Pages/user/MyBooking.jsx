import React, { useState } from "react";
import "../../assets/css/MyBooking.css";

const dummyBooking = [
  {
    id: 1,
    status: "active",
    slot: "A-12",
    location: "Phoenix Mall Parking, Pune",
    date: "2026-03-27",
    time: "10:30 AM – 1:30 PM",
    amount: "₹180",
    vehicle: "MH12 AB 1234",
  },
  {
    id: 2,
    status: "active",
    slot: "B-07",
    location: "City Center Parking, Mumbai",
    date: "2026-03-29",
    time: "6:00 PM – 9:00 PM",
    amount: "₹240",
    vehicle: "MH01 XY 9876",
  },
  {
    id: 3,
    status: "past",
    slot: "C-03",
    location: "Airport Parking, Bangalore",
    date: "2026-03-15",
    time: "8:00 AM – 11:00 AM",
    amount: "₹300",
    vehicle: "KA05 PQ 4567",
  },
  {
    id: 4,
    status: "past",
    slot: "P-21",
    location: "Metro Station Parking, Delhi",
    date: "2026-02-28",
    time: "5:00 PM – 7:00 PM",
    amount: "₹120",
    vehicle: "DL02 CD 7654",
  },
];

export default function MyBooking() {
  const [tab, setTab] = useState("active");

  const filtered = dummyBooking.filter((b) => b.status === tab);

  return (
    <div className="mybooking">
      <header className="mybooking-header">
        <h1>My Booking</h1>
        <p>View your active and past parking reservations.</p>
      </header>

      <div className="mybooking-tabs">
        <button
          className={tab === "active" ? "tab active" : "tab"}
          onClick={() => setTab("active")}
        >
          Active
        </button>
        <button
          className={tab === "past" ? "tab active" : "tab"}
          onClick={() => setTab("past")}
        >
          Past
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="mybooking-empty">
          {tab === "active"
            ? "No active booking right now."
            : "No past bookings yet."}
        </div>
      ) : (
        <div className="mybooking-list">
          {filtered.map((b) => (
            <div key={b.id} className="booking-card">
              <div className="booking-main">
                <div>
                  <h2>{b.location}</h2>
                  <p className="booking-slot">Slot: {b.slot}</p>
                  <p className="booking-vehicle">Vehicle: {b.vehicle}</p>
                </div>
                <div className="booking-meta">
                  <p className="booking-amount">{b.amount}</p>
                  <p className="booking-date">{b.date}</p>
                  <p className="booking-time">{b.time}</p>
                </div>
              </div>

              <div className="booking-actions">
                {b.status === "active" ? (
                  <>
                    <button className="btn-primary">
                      Navigate to Parking
                    </button>
                    <button className="btn-ghost">
                      Cancel Booking
                    </button>
                  </>
                ) : (
                  <button className="btn-ghost">Book Again</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

