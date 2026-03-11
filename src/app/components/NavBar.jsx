"use client";

import Link from "next/link";

const navItems = [
  "Home",
  "Services",
  "Portfolio",
  "About",
  "Contact",
];

export default function Navbar() {
  return (
    <header className="fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-start p-8 text-white">

        {/* Logo */}
        <div className="text-xl tracking-widest font-semibold">
          ARCSTUDIO
        </div>

        {/* Curved Navigation */}
        <div className="flex flex-col items-end gap-4 mt-6">

          {navItems.map((item, index) => (
            <Link
              key={index}
              href="#"
              className={`
              text-3xl md:text-4xl font-light
              transition-transform duration-300
              hover:scale-110
              `}
              style={{
                transform: `rotate(${index * -5}deg)`
              }}
            >
              {item}
            </Link>
          ))}

        </div>
      </div>
    </header>
  );
}