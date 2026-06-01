"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = ["Home", "About", "Relief Aid", "Evacuation Centers", "Safety Tips"];

export default function Page() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-canvas-white font-labil-grotesk-variable">
      {/* Floating Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-midnight-ink shadow-subtle-2" : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <img src="/mayang.png" alt="Mayang Logo" className="h-8 w-8 rounded-xl" />

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    scrolled
                      ? "text-muted-ash hover:text-canvas-white"
                      : "text-muted-ash hover:text-midnight-ink"
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                scrolled
                  ? "text-muted-ash hover:text-canvas-white"
                  : "text-muted-ash hover:text-midnight-ink"
              }`}
            >
              Login
            </button>
            <button
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                scrolled
                  ? "bg-canvas-white text-midnight-ink hover:bg-whisper-gray"
                  : "bg-midnight-ink text-canvas-white hover:bg-surface-charcoal"
              }`}
            >
              Get free trial
            </button>
          </div>

          {/* Hamburger */}
          <div className="md:hidden">
            <input type="checkbox" id="menu-toggle" className="peer hidden" />
            <label
              htmlFor="menu-toggle"
              className={`cursor-pointer transition-colors ${
                scrolled ? "text-canvas-white" : "text-midnight-ink"
              }`}
            >
              <Menu size={24} className="peer-checked:hidden" />
              <X size={24} className="hidden peer-checked:block" />
            </label>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="hidden peer-checked:block md:hidden border-t border-midnight-ink/8">
          <div className="px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className={`block px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-muted-ash hover:text-canvas-white"
                    : "text-muted-ash hover:text-midnight-ink"
                }`}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="px-6 pb-4 space-y-3">
            <button
              className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
                scrolled
                  ? "text-muted-ash hover:text-canvas-white"
                  : "text-muted-ash hover:text-midnight-ink"
              }`}
            >
              Login
            </button>
            <button
              className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                scrolled
                  ? "bg-canvas-white text-midnight-ink hover:bg-whisper-gray"
                  : "bg-midnight-ink text-canvas-white hover:bg-surface-charcoal"
              }`}
            >
              Get free trial
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-[620px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(386.06% 162.79% at -13.1926% -17.1008%, rgb(232, 64, 13) 0%, rgb(255, 238, 216) 26.1559%, rgb(208, 178, 255) 84.1533%)",
          }}
        />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6 py-24">
          <h1 className="text-display leading-display tracking-display font-bold text-midnight-ink">
            Built to <span className="italic">power</span> disaster response heroes
          </h1>
          <p className="mt-6 text-body leading-body tracking-body text-muted-ash max-w-xl mx-auto">
            Real-time data, AI-driven alerts, and smart resource coordination for
            everyone on the front line.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-72 px-4 py-3 bg-canvas-white text-midnight-ink border border-midnight-ink/8 rounded-xl text-sm outline-none focus:border-midnight-ink/20 transition-colors"
            />
            <button className="px-4 py-3 bg-midnight-ink text-canvas-white rounded-lg text-sm font-medium hover:bg-surface-charcoal transition-colors">
              Get free trial
            </button>
          </div>
        </div>
      </section>

      {/* Role Cards */}
      <section className="py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <div className="bg-petal-pink rounded-xl p-5">
              <p className="font-medium text-midnight-ink text-subheading leading-subheading tracking-subheading">
                Rescuers
              </p>
              <div className="mt-4 h-24 flex items-center justify-center text-muted-ash">
                <span className="text-caption leading-caption tracking-caption italic">
                  Illustration here
                </span>
              </div>
            </div>
            <div className="bg-mint-green rounded-xl p-5">
              <p className="font-medium text-midnight-ink text-subheading leading-subheading tracking-subheading">
                Volunteers
              </p>
              <div className="mt-4 h-24 flex items-center justify-center text-muted-ash">
                <span className="text-caption leading-caption tracking-caption italic">
                  Illustration here
                </span>
              </div>
            </div>
            <div className="bg-canary-yellow rounded-xl p-5">
              <p className="font-medium text-midnight-ink text-subheading leading-subheading tracking-subheading">
                Medical Teams
              </p>
              <div className="mt-4 h-24 flex items-center justify-center text-muted-ash">
                <span className="text-caption leading-caption tracking-caption italic">
                  Illustration here
                </span>
              </div>
            </div>
            <div className="bg-subtle-lavender rounded-xl p-5">
              <p className="font-medium text-midnight-ink text-subheading leading-subheading tracking-subheading">
                Evacuation Staff
              </p>
              <div className="mt-4 h-24 flex items-center justify-center text-muted-ash">
                <span className="text-caption leading-caption tracking-caption italic">
                  Illustration here
                </span>
              </div>
            </div>
            <div className="bg-whisper-gray rounded-xl p-5">
              <p className="font-medium text-midnight-ink text-subheading leading-subheading tracking-subheading">
                Community Leaders
              </p>
              <div className="mt-4 h-24 flex items-center justify-center text-muted-ash">
                <span className="text-caption leading-caption tracking-caption italic">
                  Illustration here
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-14 px-6 bg-whisper-gray">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-heading leading-heading tracking-heading font-semibold text-midnight-ink">
              Empowering responders
            </h2>
            <button className="mt-4 px-4 py-3 rounded-lg text-sm font-medium text-muted-ash hover:text-midnight-ink transition-colors">
              Explore Response Solutions
            </button>
          </div>
          <div>
            <h3 className="text-heading-sm leading-heading-sm tracking-heading-sm font-semibold text-midnight-ink">
              Coordinate faster
            </h3>
            <p className="mt-2 text-body leading-body tracking-body text-muted-ash">
              Use real-time data and AI-driven alerts to improve coordination and
              save lives.
            </p>
          </div>
          <div>
            <h3 className="text-heading-sm leading-heading-sm tracking-heading-sm font-semibold text-midnight-ink">
              Optimize resources
            </h3>
            <p className="mt-2 text-body leading-body tracking-body text-muted-ash">
              Manage supplies, volunteers, and shelters efficiently with smart
              tracking tools.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Section */}
      <section className="py-14 px-6 bg-midnight-ink">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-heading leading-heading tracking-heading font-semibold text-canvas-white">
            Ambulance Services
          </h2>
          <p className="mt-4 text-body leading-body tracking-body text-muted-ash max-w-xl">
            Emergency medical response coordination and tracking for critical
            situations.
          </p>
        </div>
      </section>
    </div>
  );
}
