// components/Navbar.js
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-amber-950 text-white px-6 py-4 flex items-center justify-between relative">
      <div className="hidden md:flex ml-auto space-x-6">
        <Link href="/">Home</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/courses">Courses</Link>
        <Link href="/contact">contact</Link>
      </div>
    </nav>
  );
}
