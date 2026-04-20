import React, { useEffect, useState } from "react";
import "../../assets/css/admin.css";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalSlots: 0,
    totalRevenue: 0,
  });

  const [recentBookings, setRecentBookings] = useState([]);

  // 🔄 Auto-Refresh Every 3 Seconds
  useEffect(() => {
    fetchDashboardData();

    const interval = setInterval(() => {
      fetchDashboardData();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // 📌 Fetch Dashboard Data (Users + Bookings)
  const fetchDashboardData = async () => {
    try {
      const userRes = await axios.get("http://localhost:3002/user/all");
      const bookingRes = await axios.get("http://localhost:3002/booking/all");
      const summaryRes = await axios.get("http://localhost:3002/parking/summary");
      
      const bookings = bookingRes.data.data || [];

      const totalRevenue = bookings.reduce(
        (sum, b) => sum + (b.amount || 0),
        0
      );

      setStats({
        totalUsers: userRes.data.totalUsers || 0,
        totalBookings: bookings.length,
        totalSlots: summaryRes.data.totalSlots || 0,
        totalRevenue: totalRevenue,
      });

      const latest = bookings.slice(0, 5).map((b) => ({
        id: b.booking_id,
        userName: b.user_id?.name || "User",
        location: b.parking_id?.name || "Parking",
        amount: b.amount,
        status: b.status,
      }));

      setRecentBookings(latest);
    } catch (err) {
      console.log("Dashboard Error:", err);
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <h2 className="admin-page-title">Dashboard</h2>
        <p className="admin-page-subtitle">
          High-level snapshot of SpotSaver users, bookings and revenue.
        </p>
      </div>

      <section className="admin-section">
        <div className="admin-summary-cards">
          <div className="admin-summary-card highlighted">
            <p className="admin-summary-label">Total Users</p>
            <p className="admin-summary-value">
              {stats.totalUsers.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="admin-summary-card">
            <p className="admin-summary-label">Total Bookings</p>
            <p className="admin-summary-value">
              {stats.totalBookings.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="admin-summary-card">
            <p className="admin-summary-label">Total Parking Slots</p>
            <p className="admin-summary-value">
              {stats.totalSlots.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="admin-summary-card">
            <p className="admin-summary-label">Total Revenue (INR)</p>
            <p className="admin-summary-value">
              ₹{stats.totalRevenue.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </section>

      <div className="admin-two-column-grid">
        <section className="admin-section">
          <div className="admin-section-header">
            <h3 className="admin-section-title">Overview</h3>
          </div>

          <div className="admin-card">
            <p className="admin-cell-sub">
              Yeh section baad me charts ke liye use kar sakte ho.
            </p>
          </div>
        </section>

        <section className="admin-section">
          <div className="admin-section-header">
            <h3 className="admin-section-title">Recent Bookings</h3>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>User</th>
                  <th>Location</th>
                  <th>Amount (INR)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.length === 0 && (
                  <tr>
                    <td colSpan="5" className="admin-empty">
                      No recent bookings.
                    </td>
                  </tr>
                )}

                {recentBookings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.id}</td>
                    <td>{b.userName}</td>
                    <td>{b.location}</td>
                    <td>₹{b.amount}</td>
                    <td>
                      <span
                        className={
                          "admin-status-pill " +
                          (b.status === "pending"
                            ? "admin-status-warning"
                            : b.status === "confirmed" ||
                              b.status === "completed"
                            ? "admin-status-success"
                            : "admin-status-danger")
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
      </div>
    </>
  );
}