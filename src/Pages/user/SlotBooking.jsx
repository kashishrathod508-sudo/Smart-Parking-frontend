import React, { useState, useEffect } from "react";
import "../../assets/css/SlotBooking.css";

function SlotBooking({ parkingName = "SpotSaver Parking" }) {
  const [slotTypeId, setSlotTypeId] = useState("standard");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState(1);
  const [status, setStatus] = useState("");

  const [parkingList, setParkingList] = useState([]);
  const [selectedParking, setSelectedParking] = useState(null);

  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("");

  const SLOT_TYPES = [
    { id: "standard", label: "Standard", pricePerHour: 80 },
    { id: "compact", label: "Compact", pricePerHour: 70 },
    { id: "ev", label: "EV Charging", pricePerHour: 120 },
    { id: "vip", label: "VIP Valet", pricePerHour: 200 },
  ];

  // ✅ SAFE SLOT FALLBACK
  const selectedSlot =
    SLOT_TYPES.find((s) => s.id === slotTypeId) || SLOT_TYPES[0];

  useEffect(() => {
    loadParking();
  }, []);

const loadParking = async () => {
  try {
    const res = await fetch("http://localhost:3002/parking/all");
    const data = await res.json();

    if (res.ok) {
      setParkingList(data.data);
    }
  } catch (err) {
    console.log("Error loading parking:", err);
    setStatus("Failed to load parking data.");
  }
};

  // ✅ BOOKING API
const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("Booking button clicked");

    const userId = localStorage.getItem("userId");
      const token = localStorage.getItem("token");
const bookingData = {
  user_id: userId,
  parkingLot: selectedParking._id,

  date,
  time,
  duration: Number(duration || 1),
  price: selectedSlot.pricePerHour * Number(duration || 1),

  // ✅ MUST BE PRESENT
  vehicleNumber: vehicleNumber?.trim(),
  vehicleType: vehicleType?.trim(),
};

  console.log("BOOKING DATA:", bookingData);

  try {
if (!vehicleNumber || !vehicleType) {
  setStatus("Please enter vehicle details");
  return;
}
  const res = await fetch("http://localhost:3002/booking/create", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify(bookingData),
});

const data = await res.json();

console.log("STATUS:", res.status);
console.log("RESPONSE ERROR:", data);  
  

    if (!res.ok) {
      setStatus(data.message || "Booking failed");
      return;
    }

    setStatus("Booking success ✅");
  } catch (err) {
    console.log("ERROR:", err);
    setStatus("Server error");
  }
};

  return (
    <div className="sb-root">
      <div className="sb-shell">
        <header className="sb-header">
          <div>
            <h1 className="sb-title">Book your parking slot</h1>
            <p className="sb-subtitle">{parkingName}</p>
          </div>
        </header>

        {selectedParking && (
          <div className="sb-status">
            Selected Parking: {selectedParking.name} ({selectedParking.location})
          </div>
        )}

        <form className="sb-form" onSubmit={handleSubmit}>
          <div className="sb-form-grid">

            {/* Slot Type */}
            <div className="sb-field">
              <label className="sb-label">Slot type</label>
              <select
                className="sb-select"
                value={slotTypeId}
                onChange={(e) => setSlotTypeId(e.target.value)}
              >
                {SLOT_TYPES.map((slot) => (
                  <option key={slot.id} value={slot.id}>
                    {slot.label} — ₹{slot.pricePerHour}/hour
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div className="sb-field">
              <label className="sb-label">Date</label>
              <input
                className="sb-input"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            {/* Time */}
            <div className="sb-field">
              <label className="sb-label">Time</label>
              <input
                className="sb-input"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>

            {/* Duration */}
            <div className="sb-field">
              <label className="sb-label">Duration (hours)</label>
              <input
                className="sb-input"
                type="number"
                min="1"
                max="24"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
              />
            </div>

            {/* Vehicle Number */}
            <div className="sb-field">
              <label className="sb-label">Vehicle Number</label>
              <input
                className="sb-input"
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
              />
            </div>

            {/* Vehicle Type */}
            <div className="sb-field">
              <label className="sb-label">Vehicle Type</label>
              <input
                className="sb-input"
                type="text"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              />
            </div>

          </div>

          {/* Price */}
          <div className="sb-summary">
            <div className="sb-summary-left">
              <span className="sb-summary-label">Estimated total</span>
              <span className="sb-summary-price">
                ₹{selectedSlot.pricePerHour * Number(duration || 1)}
              </span>
              <span className="sb-summary-note">
                {selectedSlot.label} • ₹{selectedSlot.pricePerHour}/hour
              </span>
            </div>

            <button type="submit" className="sb-button">
              Confirm booking
            </button>
          </div>
        </form>

        <div className="sb-status">{status}</div>

        {/* Parking List */}
        <section className="sb-available-slots">
          <h2 className="sb-section-title">Available Parking Slots</h2>

          <div className="sb-table-wrapper">
            <table className="sb-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Available</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Select</th>
                </tr>
              </thead>

              <tbody>
                {parkingList.map((p) => (
                  <tr key={p._id}>
                    <td>{p.name}</td>
                    <td>{p.location}</td>
                    <td>{p.availableSlots}</td>
                    <td>{p.totalSlots}</td>

                    <td className={p.availableSlots > 0 ? "sb-status-open" : "sb-status-full"}>
                      {p.availableSlots > 0 ? "Open" : "Full"}
                    </td>

                    <td>
                      {p.availableSlots > 0 ? (
                        <button
                          type="button"
                          className="sb-button"
                          onClick={() => setSelectedParking(p)}
                        >
                          Select
                        </button>
                      ) : (
                        "Full"
                      )}
                    </td>
                  </tr>
                ))}

                {parkingList.length === 0 && (
                  <tr>
                    <td colSpan="6">No parking found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SlotBooking;