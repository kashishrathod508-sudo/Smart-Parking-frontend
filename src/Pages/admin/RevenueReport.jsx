import React, { useState } from "react";
import "../../assets/css/admin.css"; // can just import admin.css inside this

const mockSummary = {
  totalRevenue: 325000,
  thisMonth: 58000,
  thisWeek: 14500,
  today: 3200,
};

const mockDaily = [
  { date: "2026-03-21", revenue: 4200 },
  { date: "2026-03-22", revenue: 5100 },
  { date: "2026-03-23", revenue: 3800 },
  { date: "2026-03-24", revenue: 6100 },
  { date: "2026-03-25", revenue: 7200 },
  { date: "2026-03-26", revenue: 5400 },
  { date: "2026-03-27", revenue: 3200 },
];

const mockPayments = [
  {
    id: "PMT-101",
    bookingId: "BK-1001",
    userName: "Rahul Sharma",
    method: "UPI",
    amount: 180,
    status: "Success",
    date: "2026-03-27 10:12",
  },
  {
    id: "PMT-102",
    bookingId: "BK-1002",
    userName: "Anita Verma",
    method: "Card",
    amount: 220,
    status: "Success",
    date: "2026-03-27 11:05",
  },
  {
    id: "PMT-103",
    bookingId: "BK-1003",
    userName: "Amit Jain",
    method: "UPI",
    amount: 300,
    status: "Failed",
    date: "2026-03-26 18:40",
  },
];

export default function RevenueReports() {
  const [range, setRange] = useState("Daily");
  const [search, setSearch] = useState("");

  const filteredPayments = mockPayments.filter(
    (p) =>
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.bookingId.toLowerCase().includes(search.toLowerCase()) ||
      p.userName.toLowerCase().includes(search.toLowerCase())
  );

  // Outlet-only content
  return (
    <>
      {/* Page header */}
      <div className="admin-page-header">
        <h2 className="admin-page-title">Revenue & Reports</h2>
        <p className="admin-page-subtitle">
          See total earnings and payment history for SpotSaver.
        </p>
      </div>

      {/* Top summary: total revenue, today/week/month */}
      <section className="admin-section">
        <div className="admin-section-header">
          <h3 className="admin-section-title">Revenue Overview</h3>
        </div>

        <div className="admin-summary-cards">
          <div className="admin-summary-card highlighted">
            <p className="admin-summary-label">Total Revenue (All Time)</p>
            <p className="admin-summary-value">
              ₹{mockSummary.totalRevenue.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="admin-summary-card">
            <p className="admin-summary-label">This Month</p>
            <p className="admin-summary-value">
              ₹{mockSummary.thisMonth.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="admin-summary-card">
            <p className="admin-summary-label">This Week</p>
            <p className="admin-summary-value">
              ₹{mockSummary.thisWeek.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="admin-summary-card">
            <p className="admin-summary-label">Today</p>
            <p className="admin-summary-value">
              ₹{mockSummary.today.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </section>

      {/* Two-column: reports + payment history */}
      <div className="admin-two-column-grid">
        {/* Revenue Reports (Daily/Weekly/Monthly) */}
        <section className="admin-section">
          <div className="admin-section-header">
            <h3 className="admin-section-title">Revenue Reports</h3>
            <div className="admin-controls-row">
              <button
                type="button"
                className={
                  "admin-btn admin-btn-small " +
                  (range === "Daily"
                    ? "admin-btn-primary"
                    : "admin-btn-outline")
                }
                onClick={() => setRange("Daily")}
              >
                Daily
              </button>
              <button
                type="button"
                className={
                  "admin-btn admin-btn-small " +
                  (range === "Weekly"
                    ? "admin-btn-primary"
                    : "admin-btn-outline")
                }
                onClick={() => setRange("Weekly")}
              >
                Weekly
              </button>
              <button
                type="button"
                className={
                  "admin-btn admin-btn-small " +
                  (range === "Monthly"
                    ? "admin-btn-primary"
                    : "admin-btn-outline")
                }
                onClick={() => setRange("Monthly")}
              >
                Monthly
              </button>
            </div>
          </div>

          {/* Simple list-style “chart” */}
          {range === "Daily" && (
            <div>
              {mockDaily.map((item) => (
                <div
                  key={item.date}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "120px 1fr 80px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "0.85rem",
                    marginBottom: "6px",
                  }}
                >
                  <span className="admin-summary-label">{item.date}</span>
                  <div
                    style={{
                      backgroundColor: "#e5e7eb",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: 10,
                        width: `${Math.min(
                          (item.revenue / 8000) * 100,
                          100
                        )}%`,
                        background:
                          "linear-gradient(to right, #38bdf8, #6366f1, #f97316)",
                      }}
                    />
                  </div>
                  <span className="admin-summary-value">
                    ₹{item.revenue}
                  </span>
                </div>
              ))}
            </div>
          )}

          {range === "Weekly" && (
            <p className="admin-empty-state">
              Weekly revenue data yahan API se aayega.
            </p>
          )}

          {range === "Monthly" && (
            <p className="admin-empty-state">
              Monthly revenue data yahan API se aayega.
            </p>
          )}
        </section>

        {/* Payment History */}
        <section className="admin-section">
          <div className="admin-section-header">
            <h3 className="admin-section-title">Payment History</h3>
            <input
              type="text"
              placeholder="Search by payment, booking, user…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="admin-search-input"
            />
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Payment ID</th>
                  <th>Booking ID</th>
                  <th>User</th>
                  <th>Method</th>
                  <th>Amount (INR)</th>
                  <th>Status</th>
                  <th>Date & Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.length === 0 && (
                  <tr>
                    <td colSpan="7" className="admin-empty">
                      No payments found.
                    </td>
                  </tr>
                )}
                {filteredPayments.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.bookingId}</td>
                    <td>{p.userName}</td>
                    <td>{p.method}</td>
                    <td>₹{p.amount}</td>
                    <td>
                      <span
                        className={
                          "admin-status-pill " +
                          (p.status === "Success"
                            ? "admin-status-success"
                            : "admin-status-danger")
                        }
                      >
                        {p.status}
                      </span>
                    </td>
                    <td>{p.date}</td>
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