import React from "react";

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10 md:px-6 lg:px-8">
        {/* HERO */}
        <section className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
            Our Services
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Smart valet & parking solutions for busy cities
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            SpotSaver offers a suite of services that help drivers reserve
            parking in advance, pay securely in INR, and arrive on time with
            guided navigation.
          </p>
        </section>

        {/* SERVICES GRID */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Service 1 */}
          <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
            <div className="mb-3 h-10 w-10 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-lg font-bold">
              V
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Valet Parking
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Hand over your car to trusted valet partners at select locations.
              Track your booking and payments directly through SpotSaver.
            </p>
            <p className="mt-3 inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              Available online
            </p>
            <a
              href="/book-online"
              className="mt-4 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              Secure a valet slot →
            </a>
          </article>

          {/* Service 2 */}
          <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
            <div className="mb-3 h-10 w-10 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center text-lg font-bold">
              R
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Reserved Parking Slots
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Pre‑book a dedicated parking spot at partner locations so you
              never have to circle the block again.
            </p>
            <p className="mt-3 inline-flex w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
              High demand
            </p>
            <a
              href="/book-online"
              className="mt-4 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              Check availability →
            </a>
          </article>

          {/* Service 3 */}
          <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
            <div className="mb-3 h-10 w-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-lg font-bold">
              M
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Monthly Parking Pass
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Ideal for regular commuters. Get a fixed spot or valet access on
              a monthly plan with predictable costs.
            </p>
            <p className="mt-3 inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              Limited slots
            </p>
            <a
              href="/service-page"
              className="mt-4 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              Explore plans →
            </a>
          </article>

          {/* Service 4 */}
          <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
            <div className="mb-3 h-10 w-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-lg font-bold">
              N
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Live Navigation
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Turn‑by‑turn navigation from your current location to your
              reserved parking spot, reducing confusion and delays.
            </p>
            <p className="mt-3 inline-flex w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              Included with bookings
            </p>
            <a
              href="/book-online"
              className="mt-4 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              Reserve & navigate →
            </a>
          </article>

          {/* Service 5 */}
          <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
            <div className="mb-3 h-10 w-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-lg font-bold">
              P
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Cashless INR Payments
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Pay securely using cards, UPI, and popular wallets. All payments
              are processed in INR with clear receipts.
            </p>
            <p className="mt-3 inline-flex w-fit rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700">
              Secure & fast
            </p>
            <a
              href="/book-online"
              className="mt-4 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              Start a booking →
            </a>
          </article>

          {/* Service 6 */}
          <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
            <div className="mb-3 h-10 w-10 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center text-lg font-bold">
              H
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Booking History & Support
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              View past bookings, download invoices, and contact support for any
              trip directly from your SpotSaver account.
            </p>
            <p className="mt-3 inline-flex w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
              Self‑service
            </p>
            <a
              href="/my-bookings"
              className="mt-4 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              View my bookings →
            </a>
          </article>
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 px-6 py-8 text-slate-50 shadow-md shadow-slate-300/60">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold">
                Ready to try SpotSaver services?
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Reserve a spot in advance, choose the service that fits you, and
                let us handle the rest.
              </p>
            </div>
            <a
              href="/book-online"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:shadow-lg hover:brightness-105"
            >
              View availability
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ServicesPage;