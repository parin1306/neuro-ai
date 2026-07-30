"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="text-3xl font-extrabold">
          <span className="text-white">Neuro</span>
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            AI
          </span>
        </Link>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-8 text-gray-300">
          <Link href="/" className="hover:text-cyan-400 transition">
            Home
          </Link>

          <Link href="#features" className="hover:text-cyan-400 transition">
            Features
          </Link>

          <Link href="#pricing" className="hover:text-cyan-400 transition">
            Pricing
          </Link>

          <Link href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </Link>
        </nav>

        {/* Button */}
        <button className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-400">
          Get Started
        </button>
      </div>
    </header>
  );
}