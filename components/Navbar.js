"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  const menuItems = [
    { name: "Home", link: "/" },
    { name: "Services", link: "/services" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-yellow-400/20">
      
      <nav className="flex justify-between items-center px-6 md:px-16 py-4 text-white">

        {/* 🔹 Logo */}
        <motion.h1 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent"
        >
          AproposDrive Tech
        </motion.h1>

        {/* 🔹 Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium items-center">

          {/* Normal Links */}
          {menuItems.map((item, i) => (
            <motion.li 
              key={i}
              whileHover={{ scale: 1.08 }}
              className="relative group"
            >
              <Link href={item.link}>
                <span className="transition duration-300 group-hover:text-yellow-400">
                  {item.name}
                </span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </motion.li>
          ))}

          {/* 🔹 Products Dropdown */}
          <li
            className="relative group"
            onMouseEnter={() => setProductOpen(true)}
            onMouseLeave={() => setProductOpen(false)}
          >
            <span className="cursor-pointer transition duration-300 group-hover:text-yellow-400">
              Products
            </span>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>

            {productOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-10 left-0 bg-black/80 backdrop-blur-md border border-yellow-400/20 rounded-lg p-4 space-y-2 min-w-[220px] shadow-xl"
              >
                <Link href="/products/wheel-traction" className="block hover:text-yellow-400">
                  Wheel Traction Drive
                </Link>
                <Link href="/products/ev-controller" className="block hover:text-yellow-400">
                  EV Motor Controller
                </Link>
                <Link href="/products/magnetless-motor" className="block hover:text-yellow-400">
                  Magnetless Motor
                </Link>
              </motion.div>
            )}
          </li>

        </ul>

        {/* 🔹 Mobile */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? "✖" : "☰"}
          </button>
        </div>
      </nav>

      {/* 🔹 Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/90 backdrop-blur-md text-white px-6 py-6 space-y-4"
        >
          {menuItems.map((item, i) => (
            <Link
              key={i}
              href={item.link}
              onClick={() => setOpen(false)}
              className="block text-lg hover:text-yellow-400"
            >
              {item.name}
            </Link>
          ))}

          {/* Products */}
          <div>
            <p className="text-lg mb-2 text-yellow-400 font-semibold">
              Products
            </p>
            <div className="ml-4 space-y-2">
              <Link href="/products/wheel-traction" className="block hover:text-yellow-400">
                Wheel Traction Drive
              </Link>
              <Link href="/products/ev-controller" className="block hover:text-yellow-400">
                EV Motor Controller
              </Link>
              <Link href="/products/magnetless-motor" className="block hover:text-yellow-400">
                Magnetless Motor
              </Link>
            </div>
          </div>
        </motion.div>
      )}

    </header>
  );
};

export default Navigation;