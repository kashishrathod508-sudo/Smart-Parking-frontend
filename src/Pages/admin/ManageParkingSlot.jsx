import React, { useState, useEffect } from "react";
import "../../assets/css/admin.css";

export default function ManageParkingLot() {
  const API = "http://localhost:3002/parking"; // 👉 Replace with your backend URL

  const [lots, setLots] = useState([]);
  const [search, setSearch] = useState("");
  const [editingLot, setEditingLot] = useState(null);

  const [form, setForm] = useState({
    name: "",
    city: "",
    totalSlots: "",
    availableSlots: "",
    pricePerHour: "",
    status: "Active",
  });

  // 🚀 FETCH ALL PARKINGS FROM BACKEND
  const loadParking = async () => {
    try {
      const res = await fetch(`${API}/all`);
      const data = await res.json();
      if (res.ok) {
        // ✔ Transform backend fields to match frontend UI names
        const mapped = data.data.map((p) => ({
          id: p._id,
          name: p.name,
          city: p.location,
          totalSlots: p.totalSlots,
          availableSlots: p.availableSlots,
          pricePerHour: p.hourlyRate,
          status: p.status || "Active",
        }));
        setLots(mapped);
      }
    } catch (err) {
      console.log("Error loading parking:", err);
    }
  };

  // 🟢 Load all on page open
  useEffect(() => {
    loadParking();
  }, []);

  // Reset form
  const resetForm = () => {
    setForm({
      name: "",
      city: "",
      totalSlots: "",
      availableSlots: "",
      pricePerHour: "",
      status: "Active",
    });
    setEditingLot(null);
  };

  // Edit existing
  const handleEdit = (lot) => {
    setEditingLot(lot);
    setForm({
      name: lot.name,
      city: lot.city,
      totalSlots: lot.totalSlots,
      availableSlots: lot.availableSlots,
      pricePerHour: lot.pricePerHour,
      status: lot.status,
    });
  };

  // DELETE PARKING FROM BACKEND
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this parking lot?")) return;

    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        loadParking(); // refresh list
      }
    } catch (err) {
      console.log(err);
    }
  };

  // SUBMIT → CREATE OR UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      location: form.city,
      totalSlots: Number(form.totalSlots),
      availableSlots: Number(form.availableSlots),
      hourlyRate: Number(form.pricePerHour),
      admin: "67a9e3aa13209c1f5b123456", // 👉 replace with actual admin ID
    };

    try {
      if (editingLot) {
        // UPDATE API CALL
        await fetch(`${API}/${editingLot.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      } else {
        // CREATE API CALL
        await fetch(`${API}/create`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      resetForm();
      loadParking();

    } catch (err) {
      console.log(err);
      alert("Error saving parking!");
    }
  };

  const filteredLots = lots.filter((l) => {
    const q = search.toLowerCase();
    return l.name.toLowerCase().includes(q) || l.city.toLowerCase().includes(q);
  });

  return (
    <>
      <div className="admin-page-header">
        <h2 className="admin-page-title">Parking Slot Management</h2>
        <p className="admin-page-subtitle">
          Add, edit, and control all SpotSaver parking locations and slots.
        </p>
      </div>

      <section className="admin-section">
        <div className="admin-section-header">
          <h3 className="admin-section-title">
            {editingLot ? "Edit Parking Lot" : "Add Parking Lot"}
          </h3>
          <button
            className="admin-btn admin-btn-outline admin-btn-small"
            type="button"
            onClick={resetForm}
          >
            + New Parking Lot
          </button>
        </div>

        <div className="admin-controls-row" style={{ marginBottom: 12 }}>
          <input
            type="text"
            placeholder="Search by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search-input"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px",
            }}
          >
            <div>
              <label>Parking Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="admin-search-input"
                required
              />
            </div>

            <div>
              <label>City / Area</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="admin-search-input"
                required
              />
            </div>

            <div>
              <label>Total Slots</label>
              <input
                type="number"
                min="0"
                value={form.totalSlots}
                onChange={(e) =>
                  setForm({ ...form, totalSlots: e.target.value })
                }
                className="admin-search-input"
              />
            </div>

            <div>
              <label>Available Slots</label>
              <input
                type="number"
                min="0"
                value={form.availableSlots}
                onChange={(e) =>
                  setForm({ ...form, availableSlots: e.target.value })
                }
                className="admin-search-input"
              />
            </div>

            <div>
              <label>Price / Hour (INR)</label>
              <input
                type="number"
                min="0"
                value={form.pricePerHour}
                onChange={(e) =>
                  setForm({ ...form, pricePerHour: e.target.value })
                }
                className="admin-search-input"
              />
            </div>

            <div>
              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="admin-select"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="admin-controls-row" style={{ marginTop: 16 }}>
            <button className="admin-btn admin-btn-primary admin-btn-small" type="submit">
              {editingLot ? "Save Changes" : "Add Lot"}
            </button>
          </div>
        </form>
      </section>

      {/* LIST OF LOTS */}
      <section className="admin-section">
        <div className="admin-section-header">
          <h3 className="admin-section-title">All Parking Areas</h3>
          <span className="admin-summary-label">{filteredLots.length} lots</span>
        </div>

        {filteredLots.length === 0 ? (
          <div className="admin-empty">No parking lots found.</div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "12px",
            }}
          >
            {filteredLots.map((lot) => (
              <div key={lot.id} className="admin-card">
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <h4 className="admin-card-title">{lot.name}</h4>
                    <p className="admin-cell-sub">{lot.city}</p>
                    <p className="admin-cell-sub">
                      Slots: {lot.availableSlots}/{lot.totalSlots}
                    </p>
                    <p className="admin-cell-sub">₹{lot.pricePerHour}/hour</p>
                  </div>

                  <span
                    className={
                      "admin-status-pill " +
                      (lot.status === "Active"
                        ? "admin-status-success"
                        : "admin-status-danger")
                    }
                  >
                    {lot.status}
                  </span>
                </div>

                <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                  <button
                    className="admin-btn admin-btn-outline admin-btn-small"
                    onClick={() => handleEdit(lot)}
                  >
                    Edit
                  </button>

                  <button
                    className="admin-btn admin-btn-danger admin-btn-small"
                    onClick={() => handleDelete(lot.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}