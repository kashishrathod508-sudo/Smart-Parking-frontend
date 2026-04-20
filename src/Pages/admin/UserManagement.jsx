import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../assets/css/admin.css";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");

  // 📌 Fetch Users from Backend
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3002/user/all");

      const usersData = res.data.data || [];

      setUsers(usersData);

      if (usersData.length > 0) {
        setSelectedUser(usersData[0]);
      }
    } catch (err) {
      console.log("User fetch error:", err);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      (u.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectUser = (user) => {
    setSelectedUser(user);
  };

  const handleBlockUser = (userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u._id === userId
          ? {
              ...u,
              status: u.status === "Active" ? "Blocked" : "Active",
            }
          : u
      )
    );

    if (selectedUser && selectedUser._id === userId) {
      setSelectedUser((prev) => ({
        ...prev,
        status: prev.status === "Active" ? "Blocked" : "Active",
      }));
    }
  };

  const handleDeleteUser = (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    setUsers((prev) => prev.filter((u) => u._id !== userId));

    if (selectedUser && selectedUser._id === userId) {
      setSelectedUser(null);
    }
  };

  const totalBookingsAllUsers = users.reduce(
    (sum, u) => sum + (u.totalBookings || 0),
    0
  );

  const totalRevenueAllUsers = users.reduce(
    (sum, u) => sum + (u.revenue || 0),
    0
  );

  return (
    <>
      {/* Page header */}
      <div className="admin-page-header">
        <h2 className="admin-page-title">User Management</h2>
        <p className="admin-page-subtitle">
          Manage SpotSaver users, bookings count, and actions.
        </p>
      </div>

      {/* All Users List */}
      <section className="admin-section">
        <div className="admin-section-header">
          <h3 className="admin-section-title">All Users</h3>
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search-input"
          />
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Total Bookings</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="admin-empty">
                    No users found.
                  </td>
                </tr>
              )}

              {filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  className={
                    selectedUser && selectedUser._id === user._id
                      ? "admin-row selected"
                      : "admin-row"
                  }
                  onClick={() => handleSelectUser(user)}
                >
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone || "N/A"}</td>
                  <td>{user.totalBookings || 0}</td>
                  <td>
                    <span
                      className={
                        "admin-status-pill " +
                        (user.status === "Active"
                          ? "admin-status-active"
                          : "admin-status-blocked")
                      }
                    >
                      {user.status || "Active"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="admin-btn admin-btn-small admin-btn-outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBlockUser(user._id);
                      }}
                    >
                      {user.status === "Active" ? "Block" : "Unblock"}
                    </button>

                    <button
                      className="admin-btn admin-btn-small admin-btn-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteUser(user._id);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Details + Summary grid */}
      <div className="admin-two-column-grid">
        {/* User Details */}
        <section className="admin-section">
          <div className="admin-section-header">
            <h3 className="admin-section-title">User Details</h3>
          </div>

          {selectedUser ? (
            <div className="admin-card">
              <h4 className="admin-card-title">{selectedUser.name}</h4>

              <p>
                <strong>Email:</strong> {selectedUser.email}
              </p>

              <p>
                <strong>Phone:</strong> {selectedUser.phone || "N/A"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    "admin-status-pill " +
                    (selectedUser.status === "Active"
                      ? "admin-status-active"
                      : "admin-status-blocked")
                  }
                >
                  {selectedUser.status || "Active"}
                </span>
              </p>

              <p>
                <strong>Total Bookings:</strong>{" "}
                {selectedUser.totalBookings || 0}
              </p>

              <p>
                <strong>Revenue (INR):</strong> ₹
                {selectedUser.revenue || 0}
              </p>

              <div className="user-details-actions">
                <button
                  className="admin-btn admin-btn-primary admin-btn-small"
                  onClick={() => handleBlockUser(selectedUser._id)}
                >
                  {selectedUser.status === "Active"
                    ? "Block User"
                    : "Unblock User"}
                </button>

                <button
                  className="admin-btn admin-btn-danger admin-btn-small"
                  onClick={() => handleDeleteUser(selectedUser._id)}
                >
                  Delete User
                </button>
              </div>
            </div>
          ) : (
            <p className="admin-empty">
              Select a user from the list to see details.
            </p>
          )}
        </section>

        {/* Summary */}
        <section className="admin-section">
          <div className="admin-section-header">
            <h3 className="admin-section-title">User Summary</h3>
          </div>

          <div className="admin-summary-cards">
            <div className="admin-summary-card">
              <p className="admin-summary-label">Total Users</p>
              <p className="admin-summary-value">{users.length}</p>
            </div>

            <div className="admin-summary-card">
              <p className="admin-summary-label">
                Total Bookings (All Users)
              </p>
              <p className="admin-summary-value">
                {totalBookingsAllUsers}
              </p>
            </div>

            <div className="admin-summary-card">
              <p className="admin-summary-label">Total Revenue (INR)</p>
              <p className="admin-summary-value">
                ₹{totalRevenueAllUsers}
              </p>
            </div>

            {selectedUser && (
              <div className="admin-summary-card highlighted">
                <p className="admin-summary-label">
                  {selectedUser.name} – Bookings
                </p>
                <p className="admin-summary-value">
                  {selectedUser.totalBookings || 0}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}