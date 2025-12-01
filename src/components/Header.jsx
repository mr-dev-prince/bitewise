"use client";

import { Menu, X, Activity } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link
            href={"/"}
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <div className="bg-linear-to-tr from-emerald-400 to-cyan-500 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-gray-400">
              Bitewise
            </span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            {["features", "working", "community", "pricing"].map((item) => (
              <Link
                key={item}
                href={`/${item}`}
                className="text-gray-300 hover:text-emerald-400 transition-colors text-sm font-medium capitalize"
              >
                {item}
              </Link>
            ))}
            <Link
              href={"/auth/login"}
              className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-2 px-6 rounded-full transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-emerald-400"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 absolute w-full border-b border-gray-800">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {["Features", "How it Works", "Community", "Pricing"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
                >
                  {item}
                </a>
              )
            )}
            <button className="w-full mt-4 bg-emerald-500 py-3 rounded-lg text-black font-bold">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
