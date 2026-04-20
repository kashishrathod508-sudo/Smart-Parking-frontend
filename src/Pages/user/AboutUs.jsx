import React from "react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10 md:px-6 lg:px-8">
        {/* HERO */}
        <section className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
              About SpotSaver
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Find Your Spot, Save Your Time.
            </h1>
            <p className="mt-4 text-base text-slate-600">
              SpotSaver is a smart valet and parking platform built to remove
              the daily stress of finding a safe, reliable parking spot in busy
              cities. We combine real‑time data, seamless payments in INR, and
              guided navigation to make parking feel effortless.
            </p>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-100 via-sky-100 to-emerald-100 opacity-70 blur-2xl" />
            <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
              <h2 className="text-lg font-semibold text-slate-900">
                Our mission
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                We want drivers to spend less time circling blocks and more time
                doing what matters. By connecting drivers, parking partners, and
                valet teams through one platform, SpotSaver turns parking into a
                predictable, cashless, and safe experience.
              </p>
            </div>
          </div>
        </section>

        {/* STORY / VALUES */}
        <section className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80">
            <h2 className="text-xl font-semibold text-slate-900">
              How SpotSaver started
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              SpotSaver was born from a simple frustration: wasting time in
              traffic just to find a parking spot. We saw how much time and fuel
              drivers were losing every day and decided to build a smarter way
              to park.
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Today, SpotSaver connects drivers with trusted parking locations
              and valet partners. With real‑time availability, instant booking,
              and digital payments in INR, we help drivers park with confidence
              while helping partners use their spaces more efficiently.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
              <h3 className="text-base font-semibold text-slate-900">
                What we care about
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Saving time for drivers</li>
                <li>• Transparent, cashless payments</li>
                <li>• Safe and verified parking partners</li>
                <li>• Smooth, app‑first experience</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/80">
              <h3 className="text-base font-semibold text-slate-900">
                Operating region
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                SpotSaver currently operates in India (Asia/Kolkata time zone),
                with payments in INR and support tailored to local drivers and
                city patterns.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 px-6 py-8 text-slate-50 shadow-md shadow-slate-300/60">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold">
                Ready to experience smarter parking?
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Reserve a spot in advance, skip the cash, and let SpotSaver
                guide you straight to your parking.
              </p>
            </div>
            <a
              href="/book-online"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:shadow-lg hover:brightness-105"
            >
              Book a Spot
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;
