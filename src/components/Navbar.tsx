"use client";

import Image from "next/image";
import CartIcon from "./CartIcon";
import MapIcon from "./MapIcon";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left */}
        <div className="flex items-center gap-3">
          <Image src="/kidslogo.jpg" alt="logo" width={40} height={40} />
          <span className="text-xl font-bold text-primary">
            Kidscloth
          </span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          <MapIcon />
          <CartIcon />
        </div>

      </div>
    </nav>
  );
}
