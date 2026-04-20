import { useEffect, useState } from "react";
import axios from "axios";

const UserProfile = () => {
    const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

useEffect(() => {
  const fetchBookings = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const res = await axios.get(
        `http://localhost:3002/booking/user/${userId}`
      );

      setBookings(res.data.data);
    } catch (err) {
      console.log("Error fetching bookings:", err);
    }
  };

  fetchBookings();
}, []);

  const nextBooking = bookings
    .filter((b) => b.status === "confirmed" || b.status === "pending")
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))[0];

  const pastBookings = bookings.filter(
    (b) => b.status === "completed"
  );
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 md:px-6 lg:px-8">
        {/* HEADER */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
              User Profile
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Manage your SpotSaver account
            </h1>
            <p className="mt-3 text-sm text-slate-600">
              Update your details, manage vehicles, review reservations, and
              track payments — all in one place.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm shadow-slate-200/80">
            <p className="font-medium text-slate-800">Current plan</p>
            <p className="text-slate-600">Standard user • INR payments enabled</p>
          </div>
        </section>

        {/* GRID: LEFT (profile + vehicle) / RIGHT (search + details) */}
        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)]">
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            {/* Profile update */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
              <h2 className="text-lg font-semibold text-slate-900">
                Profile update
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Keep your contact details up to date so we can reach you about
                bookings and payments.
              </p>
              <form className="mt-4 space-y-3 text-sm">
                <div>
                  <label className="block text-slate-800">Full name</label>
                  <input
                    type="text"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none shadow-inner shadow-slate-100 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-slate-800">Email</label>
                  <input
                    type="email"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none shadow-inner shadow-slate-100 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-slate-800">Phone</label>
                  <input
                    type="tel"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none shadow-inner shadow-slate-100 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <button
                  type="button"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-200 hover:bg-indigo-500"
                >
                  Save changes
                </button>
              </form>
            </div>

            {/* Vehicle info */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
              <h2 className="text-lg font-semibold text-slate-900">
                Vehicle info
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Add or update vehicles used for your SpotSaver bookings.
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2">
                  <div>
                    <p className="font-medium text-slate-800">
                      KA 01 AB 1234
                    </p>
                    <p className="text-xs text-slate-600">Sedan • Primary</p>
                  </div>
                  <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">
                    Edit
                  </button>
                </div>
                <button className="inline-flex items-center justify-center rounded-full border border-dashed border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-600">
                  + Add vehicle
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Search parking */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
              <h2 className="text-lg font-semibold text-slate-900">
                Search parking
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Find available spots near your destination and reserve in
                advance.
              </p>
              <form className="mt-4 grid gap-3 text-sm md:grid-cols-[2fr_1fr]">
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none shadow-inner shadow-slate-100 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100 md:col-span-2"
                  placeholder="Search by area, landmark, or city"
                />
                <input
                  type="datetime-local"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none shadow-inner shadow-slate-100 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-200 hover:bg-indigo-500"
                >
                  Search
                </button>
              </form>
            </div>


        {/* My reservations list (replace static list only) */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
          <h2 className="text-lg font-semibold text-slate-900">
            My reservations
          </h2>

            <div className="mt-4 space-y-2 text-xs text-slate-700">
  {bookings.length === 0 ? (
    <p>No reservations found</p>
  ) : (
    bookings.map((b) => (
      <div
        key={b._id}
        className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2"
      >
        <div>
          <p className="font-semibold text-slate-800">
            Booking • {b.vehicleType}
          </p>

          <p>
            {new Date(b.startTime).toLocaleString()} • Slot {b.slotNumber}
          </p>

          <p className="text-[10px] text-slate-500">
            {b.parking_id?.name}
          </p>
        </div>

        <span
          className={
            "rounded-full px-2 py-0.5 text-[10px] font-semibold " +
            (b.status === "pending"
              ? "bg-amber-100 text-amber-700"
              : b.status === "confirmed"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-slate-200 text-slate-700")
          }
        >
          {b.status}
        </span>
      </div>
    ))
  )}
</div>
        </div>
          </div>
        </section>

        {/* PAYMENT HISTORY */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Payment history */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
            <h2 className="text-lg font-semibold text-slate-900">
              Payment history
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              View your recent payments in INR for SpotSaver bookings.
            </p>
            <div className="mt-4 space-y-2 text-xs text-slate-700">
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2">
                <div>
                  <p className="font-semibold text-slate-800">
                    ₹250 • Valet Parking
                  </p>
                  <p>City Center Mall • 10 Apr 2026</p>
                </div>
                <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">
                  Invoice
                </button>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2">
                <div>
                  <p className="font-semibold text-slate-800">
                    ₹120 • Reserved Slot
                  </p>
                  <p>Tech Park • 05 Apr 2026</p>
                </div>
                <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">
                  Invoice
                </button>
              </div>
            </div>
          </div>

        </section>
      </main>
    </div>
  );
};

export default UserProfile;