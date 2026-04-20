import React, { useState } from "react";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // TODO: replace with your real API call
      // await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
      await new Promise((r) => setTimeout(r, 800));
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Page container */}
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10 md:px-6 lg:px-8">
        {/* INTRO / HERO */}
        <section className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
              Contact Support
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Get in touch with SpotSaver
            </h1>
            <p className="mt-4 text-base text-slate-600">
              Have questions about bookings, payments in INR, or your account?
              Send us a message and our team will help you as soon as possible.
            </p>
            <dl className="mt-6 space-y-3 text-sm text-slate-600">
              <div>
                <dt className="font-medium text-slate-800">Support hours</dt>
                <dd>Mon – Sun, 8:00 AM – 10:00 PM (Asia/Kolkata)</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-800">Email</dt>
                <dd>support@spotsaver.com</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-100 via-sky-100 to-emerald-100 opacity-70 blur-2xl" />
            <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
              <h2 className="text-lg font-semibold text-slate-900">
                Why contact SpotSaver?
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                SpotSaver is your smart valet and parking companion. Reach out
                if you need help with:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>• Booking issues or last‑minute changes</li>
                <li>• Payment in INR, refunds, or billing questions</li>
                <li>• Members area / profile access</li>
                <li>• Parking location or live navigation problems</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FORM + CONTACT INFO */}
        <section className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
          {/* FORM */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80">
            <h2 className="text-xl font-semibold text-slate-900">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Fill in the details below and we’ll get back to you via email.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-inner shadow-slate-100 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-inner shadow-slate-100 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Phone (optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-inner shadow-slate-100 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-inner shadow-slate-100 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    placeholder="Booking, payment, account..."
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-800"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-inner shadow-slate-100 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  placeholder="Tell us what you need help with..."
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:shadow-lg hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "loading" ? "Sending..." : "Submit"}
                </button>

                {status === "success" && (
                  <p className="text-sm text-emerald-600">
                    Thanks! We’ve received your message.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm text-rose-600">
                    Something went wrong. Please try again.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* CONTACT INFO / QUICK LINKS */}
          <aside className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
              <h3 className="text-base font-semibold text-slate-900">
                SpotSaver Support
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                For urgent booking issues, include your booking ID in the
                message so we can resolve it faster.
              </p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p>
                  <span className="font-medium text-slate-800">HQ:</span>{" "}
                  123 Parking Way, City Center, Metropolis
                </p>
                <p>
                  <span className="font-medium text-slate-800">Phone:</span>{" "}
                  +91-90000-00000
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-5 text-slate-50 shadow-md shadow-slate-300/60">
              <h3 className="text-base font-semibold">
                Manage your bookings online
              </h3>
              <p className="mt-2 text-sm text-slate-200">
                View your booking history, update details, or cancel when
                allowed directly from your SpotSaver account.
              </p>
              <a
                href="/my-bookings"
                className="mt-4 inline-flex items-center text-sm font-semibold text-emerald-300 hover:text-emerald-200"
              >
                Go to My Bookings
                <span className="ml-1 text-xs">→</span>
              </a>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
};

export default ContactPage;