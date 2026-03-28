"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// animation
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// ✅ Slides
const slides = [
  {
    image: "/front4.png",
    tag: "Electric Drive Technology",
    title: "Future of EV Systems",
    desc: "High-performance motor drives and scalable EV solutions.",
    btn1: "Get Started",
    btn2: "Services",
  },
  {
    image: "/Front4th.png",
    tag: "EV Motor Controller",
    title: "Extraordinary Performance",
    desc: "In the automotive matrix with high efficiency and reliability.",
    btn1: "Learn More",
    btn2: "Contact",
  },
  {
    image: "/Front3rd.png",
    tag: "Wheel Traction Drive",
    title: "Universal E-Powertrain",
    desc: "Applicable to motorbikes, scooters, e-rickshaws & small cars. India's first wheel with built-in motor, gearbox and controller.",
    btn1: "Learn More",
    btn2: "Products",
  },
];

export default function Page() {
  const [current, setCurrent] = useState(0);

  // ✅ Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50 text-gray-800">

      {/* 🔹 HERO CAROUSEL */}
      <section className="relative w-full h-screen overflow-hidden">

        {/* Images */}
        {slides.map((slide, index) => (
          <Image
            key={index}
            src={slide.image}
            alt="Hero"
            fill
            priority
            className={`object-cover object-center transition-all duration-1000 ${
              index === current
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          />
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center px-6 md:px-20 pt-20">
          <motion.div
            key={current}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-white max-w-lg"
          >
            <p className="text-green-400 font-medium mb-2 text-sm tracking-wide">
              {slides[current].tag}
            </p>

            <h1 className="text-2xl md:text-4xl font-bold mb-3 leading-tight">
              {slides[current].title}
            </h1>

            <p className="text-sm md:text-base mb-5 text-gray-200">
              {slides[current].desc}
            </p>

            <div className="flex gap-3">
              <Link
                href="/contact"
                className="bg-green-600 px-5 py-2 rounded-md text-white hover:bg-green-700 transition text-sm"
              >
                {slides[current].btn1}
              </Link>

              <Link
                href="/services"
                className="border border-yellow-400 px-5 py-2 rounded-md hover:bg-yellow-400 hover:text-black transition text-sm"
              >
                {slides[current].btn2}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`transition-all duration-300 ${
                i === current
                  ? "w-6 h-2 bg-yellow-400 rounded-full"
                  : "w-2 h-2 bg-white/50 rounded-full"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 🔹 WHY CHOOSE US */}
      <section className="py-14 px-6 md:px-20 bg-white text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Why Choose Us
        </h2>

        <p className="text-gray-500 mb-10 max-w-xl mx-auto text-sm">
          Reliable and innovative EV solutions backed by engineering excellence.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {["Efficiency", "Innovation", "Reliability", "Scalability"].map(
            (title, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-lg border hover:shadow-md transition"
              >
                <Image
                  src="/front2.png"
                  alt=""
                  width={50}
                  height={50}
                  className="mx-auto mb-3"
                />
                <h3 className="text-green-600 font-semibold text-sm">
                  {title}
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  EV solutions
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* 🔹 STATS */}
      <section className="py-10 px-6 md:px-20 bg-green-700 text-white text-center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "50+", text: "Projects" },
            { num: "20+", text: "Clients" },
            { num: "5+", text: "Years" },
            { num: "100%", text: "Quality" },
          ].map((item, i) => (
            <div key={i}>
              <h3 className="text-lg md:text-xl font-bold">{item.num}</h3>
              <p className="text-xs">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 PRODUCTS */}
      <section className="py-14 px-6 md:px-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Our Products
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {["Wheel Traction", "EV Controller", "Magnetless Motor"].map(
            (item, i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow hover:shadow-lg transition"
              >
                <div className="relative h-48">
                  <Image
                    src="/front2.png"
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-2">{item}</h3>
                  <p className="text-xs text-gray-600 mb-3">
                    Advanced EV technology solution.
                  </p>
                  <Link
                    href="/"
                    className="text-green-600 text-xs font-medium hover:underline"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            )
          )}
        </div>
      </section>

    </div>
  );
}