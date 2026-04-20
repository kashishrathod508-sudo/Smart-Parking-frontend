import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../assets/css/admin.css";

const STATUS_OPTIONS = ["pending", "confirmed", "completed", "cancelled"];

export default function BookingManagement() {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // 🔥 FETCH BOOKINGS FROM BACKEND
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:3002/booking/all");

      const data = res.data.data || [];
      setBookings(data);
      setSelectedBooking(data[0] || null);

    } catch (err) {
      console.log("Error fetching bookings:", err);
    }
  };

  // 🔥 FILTER LOGIC
  const filteredBookings = bookings.filter((b) => {
    const q = search.toLowerCase();

    const matchesSearch =
      b.booking_id?.toLowerCase().includes(q) ||
      b.vehicleNumber?.toLowerCase().includes(q) ||
      b.user_id?.fullName?.toLowerCase().includes(q) ||
      b.user_id?.email?.toLowerCase().includes(q);

    const matchesStatus =
      statusFilter === "All" ? true : b.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // 🔥 SELECT BOOKING
  const handleSelectBooking = (booking) => {
    setSelectedBooking(booking);
  };

  // 🔥 UPDATE STATUS (API)
  const handleChangeStatus = async (bookingId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:3002/booking/update-status/${bookingId}`,
        { status: newStatus }
      );

      fetchBookings(); // refresh
    } catch (err) {
      console.log("Status update error:", err);
    }
  };

  // 🔥 SUMMARY CALCULATION
  const totalAmount = bookings.reduce(
    (sum, b) => sum + (b.amount || 0),
    0
  );

  const totalBookings = bookings.length;

  const pendingCount = bookings.filter(
    (b) => b.status === "pending"
  ).length;

  return (
    <>
      {/* Page header */}
      <div className="admin-page-header">
        <h2 className="admin-page-title">Booking Management</h2>
        <p className="admin-page-subtitle">
          View and control all SpotSaver bookings and their status.
        </p>
      </div>

      {/* All Bookings List */}
      <section className="admin-section">
        <div className="admin-section-header">
          <h3 className="admin-section-title">All Bookings</h3>

          <div className="admin-controls-row">
            <input
              type="text"
              placeholder="Search by booking id, user, email, vehicle…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="admin-search-input"
            />

            <select
              className="admin-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>User</th>
                <th>Vehicle</th>
                <th>Slot</th>
                <th>Location</th>
                <th>Time</th>
                <th>Amount (INR)</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan="8" className="admin-empty">
                    No bookings found.
                  </td>
                </tr>
              )}

              {filteredBookings.map((b) => (
                <tr
                  key={b._id}
                  className={
                    selectedBooking?._id === b._id
                      ? "admin-row selected"
                      : "admin-row"
                  }
                  onClick={() => handleSelectBooking(b)}
                >
                  <td>{b.booking_id}</td>

                  <td>
                    <div className="admin-cell-main">
                      {b.user_id?.fullName}
                    </div>
                    <div className="admin-cell-sub">
                      {b.user_id?.email}
                    </div>
                  </td>

                  <td>{b.vehicleNumber}</td>

                  <td>{b.slotNumber}</td>

                  <td>{b.parking_id?.name}</td>

                  <td>
                    <div className="admin-cell-main">
                      {new Date(b.startTime).toLocaleString()}
                    </div>
                    <div className="admin-cell-sub">
                      to {new Date(b.endTime).toLocaleString()}
                    </div>
                  </td>

                  <td>₹{b.amount}</td>

                  <td>
                    <span
                      className={
                        "admin-status-pill " +
                        (b.status === "pending"
                          ? "admin-status-warning"
                          : b.status === "cancelled"
                          ? "admin-status-danger"
                          : "admin-status-success")
                      }
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Details + summary grid */}
      <div className="admin-two-column-grid">
        {/* Booking Details */}
        <section className="admin-section">
          <div className="admin-section-header">
            <h3 className="admin-section-title">Booking Details</h3>
          </div>

          {selectedBooking ? (
            <div className="admin-card">
              <h4 className="admin-card-title">
                {selectedBooking.booking_id}
              </h4>

              <p>
                <strong>User:</strong>{" "}
                {selectedBooking.user_id?.fullName} (
                {selectedBooking.user_id?.email})
              </p>

              <p>
                <strong>Vehicle:</strong>{" "}
                {selectedBooking.vehicleNumber}
              </p>

              <p>
                <strong>Slot:</strong> {selectedBooking.slotNumber}
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {selectedBooking.parking_id?.name}
              </p>

              <p>
                <strong>Start:</strong>{" "}
                {new Date(selectedBooking.startTime).toLocaleString()}
              </p>

              <p>
                <strong>End:</strong>{" "}
                {new Date(selectedBooking.endTime).toLocaleString()}
              </p>

              <p>
                <strong>Amount:</strong> ₹{selectedBooking.amount}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    "admin-status-pill " +
                    (selectedBooking.status === "pending"
                      ? "admin-status-warning"
                      : selectedBooking.status === "cancelled"
                      ? "admin-status-danger"
                      : "admin-status-success")
                  }
                >
                  {selectedBooking.status}
                </span>
              </p>

              <div className="booking-details-actions">
                {STATUS_OPTIONS.map((s) => (
                  <button
                    key={s}
                    className={
                      "admin-btn admin-btn-small " +
                      (selectedBooking.status === s
                        ? "admin-btn-primary"
                        : "admin-btn-outline")
                    }
                    onClick={() =>
                      handleChangeStatus(selectedBooking._id, s)
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="admin-empty">
              Select a booking from the table to see details.
            </p>
          )}
        </section>

        {/* Summary */}
        <section className="admin-section">
          <div className="admin-section-header">
            <h3 className="admin-section-title">Bookings Summary</h3>
          </div>

          <div className="admin-summary-cards">
            <div className="admin-summary-card">
              <p className="admin-summary-label">Total Bookings</p>
              <p className="admin-summary-value">{totalBookings}</p>
            </div>

            <div className="admin-summary-card">
              <p className="admin-summary-label">Total Revenue</p>
              <p className="admin-summary-value">₹{totalAmount}</p>
            </div>

            <div className="admin-summary-card">
              <p className="admin-summary-label">Pending</p>
              <p className="admin-summary-value">{pendingCount}</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}