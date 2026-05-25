// app/page.tsx
import React from "react";

export default function Page() {
  return (
    <main className="min-h-screen bg-green-50">
      {/* Header */}
      <header className="flex items-center rounded-lg top-5 justify-between px-8 py-4 shadow-sm bg-white">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src="/logo.svg" alt="Logo" className="h-6 w-6" />
          <span className="text-xl font-semibold text-gray-900">MyWebsite</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-800">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/about" className="hover:text-blue-600">Emergency Contact</a>
          <a href="/services" className="hover:text-blue-600">Services</a>
          <a href="/contact" className="hover:text-blue-600">Contact</a>
        </nav>

        {/* Buttons */}
        <div className="flex items-center space-x-3">
          <a
            href="/login"
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-800 hover:bg-gray-100"
          >
            Login
          </a>
          <a
            href="/signup"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Sign Up
          </a>
        </div>
      </header>

      {/* Page Content */}
      <section className="p-8">
        <h1 className="text-3xl font-bold">Welcome to MyWebsite</h1>
        <p className="mt-2 text-gray-600">
          This is a simple Next.js + Tailwind CSS header example inside page.tsx without using Link.
        </p>
      </section>
    </main>
  );
}
