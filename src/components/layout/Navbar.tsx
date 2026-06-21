"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-50">
      <nav className="max-w-[1110px] mx-auto px-6 py-10 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          className="text-gray-900 font-bold text-[1.7rem] leading-none focus:outline-none focus:underline"
          aria-label="Shortly - Home"
        >
          Shortly
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 flex-1 ml-10">
          <div className="flex items-center gap-6">
            <a href="#" className="nav-link">Features</a>
            <a href="#" className="nav-link">Pricing</a>
            <a href="#" className="nav-link">Resources</a>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <a
              href="#"
              className="nav-link"
            >
              Login
            </a>
            <a href="#" className="btn-primary text-sm px-6 py-2">
              Sign Up
            </a>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 focus:outline-none focus:ring-2 focus:ring-cyan-primary rounded"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <span
            className={`block w-6 h-[3px] bg-gray-500 transition-all duration-300 origin-center ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-[3px] bg-gray-500 transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[3px] bg-gray-500 transition-all duration-300 origin-center ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu dropdown */}
      <div
        className={`md:hidden absolute top-[76px] left-4 right-4 bg-purple-dark rounded-2xl overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-[400px] opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-6 py-8 flex flex-col items-center gap-6">
          <a
            href="#"
            className="text-white font-bold hover:text-cyan-primary transition-colors w-full text-center focus:outline-none focus:underline"
            onClick={() => setIsOpen(false)}
          >
            Features
          </a>
          <a
            href="#"
            className="text-white font-bold hover:text-cyan-primary transition-colors w-full text-center focus:outline-none focus:underline"
            onClick={() => setIsOpen(false)}
          >
            Pricing
          </a>
          <a
            href="#"
            className="text-white font-bold hover:text-cyan-primary transition-colors w-full text-center focus:outline-none focus:underline"
            onClick={() => setIsOpen(false)}
          >
            Resources
          </a>

          <hr className="border-gray-500/30 w-full" />

          <a
            href="#"
            className="text-white font-bold hover:text-cyan-primary transition-colors w-full text-center focus:outline-none focus:underline"
            onClick={() => setIsOpen(false)}
          >
            Login
          </a>
          <a
            href="#"
            className="btn-primary w-full text-center"
            onClick={() => setIsOpen(false)}
          >
            Sign Up
          </a>
        </div>
      </div>
    </header>
  );
}