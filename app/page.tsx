import React from "react";

export default function MoneyMentorshipLanding() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* NAV */}
      <header className="flex justify-between items-center p-6 border-b">
        <h1 className="text-xl font-bold">Income Engine</h1>
        <a
          href="#cta"
          className="bg-black text-white px-4 py-2 rounded-xl text-sm"
        >
          Get Started
        </a>
      </header>

      {/* HERO */}
      <section className="px-6 py-16 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold leading-tight">
          Learn how to make money by building skills and teaching others
        </h2>
        <p className="mt-4 text-gray-600">
          No hype. No fake promises. Just a simple system: learn a skill, get
          results, and turn it into income through content, coaching, or digital
          products.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#cta"
            className="bg-black text-white px-6 py-3 rounded-xl"
          >
            Start for $10
          </a>
          <a
            href="#how"
            className="border border-black px-6 py-3 rounded-xl"
          >
            How it works
          </a>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          Built for beginners starting from zero
        </p>
      </section>

      {/* PROBLEM */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold">Why most people stay stuck</h3>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li>• They chase random “make money online” methods</li>
            <li>• They never build one real skill deeply</li>
            <li>• They don’t know how to turn skills into income</li>
            <li>• They quit before anything works</li>
          </ul>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="how" className="py-16 px-6 max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold">The simple system</h3>

        <div className="mt-6 space-y-4">
          <div className="p-4 border rounded-xl">
            <h4 className="font-semibold">1. Learn a real skill</h4>
            <p className="text-sm text-gray-600">
              Editing, fitness, music, social media, freelancing—anything useful.
            </p>
          </div>

          <div className="p-4 border rounded-xl">
            <h4 className="font-semibold">2. Apply it and get results</h4>
            <p className="text-sm text-gray-600">
              Even small wins matter. Proof is everything.
            </p>
          </div>

          <div className="p-4 border rounded-xl">
            <h4 className="font-semibold">3. Teach what you learn</h4>
            <p className="text-sm text-gray-600">
              Turn your process into content, coaching, or a simple digital product.
            </p>
          </div>

          <div className="p-4 border rounded-xl">
            <h4 className="font-semibold">4. Build income streams</h4>
            <p className="text-sm text-gray-600">
              Courses, calls, content monetization, and automation.
            </p>
          </div>
        </div>
      </section>

      {/* OFFER */}
      <section className="bg-black text-white py-16 px-6 text-center">
        <h3 className="text-3xl font-bold">Start building your first income system</h3>
        <p className="mt-3 text-gray-300 max-w-xl mx-auto">
          Get the starter guide + framework that shows you exactly how to go from
          zero to your first $100–$1,000 online.
        </p>

        <div className="mt-6">
          <a
            id="cta"
            href="https://your-stripe-link-here.com"
            className="bg-white text-black px-6 py-3 rounded-xl font-semibold"
          >
            Get Access — $10
          </a>
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Instant access after payment
        </p>
      </section>

      {/* SOCIAL PROOF (placeholder) */}
      <section className="py-16 px-6 max-w-3xl mx-auto text-center">
        <h3 className="text-2xl font-bold">What people are saying</h3>
        <div className="mt-6 space-y-4 text-gray-600">
          <p>“Finally something that feels real and not like scams.”</p>
          <p>“Simple system I can actually follow.”</p>
          <p>“Helped me understand how people actually make money online.”</p>
        </div>
      </section>

      {/* EMAIL CAPTURE */}
      <section className="bg-gray-50 py-16 px-6 text-center">
        <h3 className="text-xl font-bold">Get free updates</h3>
        <p className="text-gray-600 mt-2">
          Learn what’s working right now before everyone else does.
        </p>

        <div className="mt-4 flex flex-col sm:flex-row gap-2 justify-center">
          <input
            placeholder="Enter your email"
            className="border px-4 py-2 rounded-xl w-full sm:w-64"
          />
          <button className="bg-black text-white px-4 py-2 rounded-xl">
            Subscribe
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold">FAQ</h3>

        <div className="mt-4 space-y-4">
          <div>
            <p className="font-semibold">Is this a get-rich-quick scheme?</p>
            <p className="text-gray-600 text-sm">
              No. This is about learning skills and building real income over time.
            </p>
          </div>

          <div>
            <p className="font-semibold">Do I need experience?</p>
            <p className="text-gray-600 text-sm">
              No. It’s built for beginners.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t p-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Income Engine. All rights reserved.
      </footer>
    </div>
  );
}
