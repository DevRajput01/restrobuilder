"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Calendar, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-white">
      {/* Background Decorative Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[550px] h-[550px] rounded-full bg-gradient-to-br from-orange-200/40 via-amber-100/30 to-transparent blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 -translate-x-1/2 w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-orange-100/50 via-rose-100/20 to-transparent blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-1/4 w-[380px] h-[380px] rounded-full bg-orange-200/30 blur-2xl -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* LEFT COLUMN: Content & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col items-start text-left z-10"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff4ec] border border-[#fddbc9] text-[#e8592c] text-xs sm:text-sm font-semibold mb-4 shadow-xs">
              <span className="flex items-center justify-center text-sm">
                ✨
              </span>
              <span>No Coding Required</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-black text-slate-900 tracking-tight leading-[1.12]">
              Create Your Restaurant <br className="hidden sm:inline" />
              Website in <span className="text-[#f05a28]">5 Minutes</span>
            </h1>

            {/* Subtitle */}
            {/* <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Launch a professional website for your restaurant, cafe or food business without writing a single line of code. Get online, take bookings and start accepting orders — all in one place.
            </p> */}

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#f05a28] hover:bg-[#d94d1f] text-white font-bold text-base transition-all duration-200 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:scale-95"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="#demo"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-base transition-all duration-200 shadow-xs hover:-translate-y-0.5 active:scale-95"
              >
                Watch Demo
              </Link>
            </div>

            {/* Trust Checks */}
            <div className="mt-10 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs sm:text-sm font-medium text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10b981] fill-[#10b981]/15 shrink-0" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10b981] fill-[#10b981]/15 shrink-0" />
                <span>Setup in minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10b981] fill-[#10b981]/15 shrink-0" />
                <span>Mobile friendly</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Browser Mockup + Phone + Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-6 relative w-full flex justify-center lg:justify-end"
          >
            {/* Ambient circular backdrop halo */}
            <div className="absolute -inset-4 sm:-inset-8 bg-gradient-to-tr from-orange-300/30 to-amber-200/40 rounded-full blur-2xl -z-10" />

            {/* DESKTOP BROWSER CONTAINER */}
            <div className="relative w-full max-w-[560px] bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden">

              {/* Browser Header Bar */}
              <div className="h-9 bg-slate-100/90 border-b border-slate-200/80 px-3.5 flex items-center justify-between">
                {/* macOS traffic light window dots */}
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f] border border-[#1aab29]" />
                </div>

                {/* Simulated URL pill */}
                <div className="bg-white border border-slate-200/70 text-[10px] text-slate-400 px-4 py-0.5 rounded-full shadow-2xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span className="font-mono text-slate-500">thegrandfeast.restrobuilder.com</span>
                </div>

                {/* Right controls placeholder */}
                <div className="flex items-center gap-1 text-slate-300 text-xs">
                  <span>⋮</span>
                </div>
              </div>

              {/* Website Preview Inside Browser */}
              <div className="bg-[#140e0b] text-white overflow-hidden">

                {/* Mini Website Navbar */}
                <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[11px]">
                  <div className="font-serif italic font-bold tracking-wider text-amber-100 text-xs flex items-center gap-1">
                    <span>🍷</span>
                    <span>The Grand Feast</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 text-slate-300 text-[10px]">
                    <span className="text-white hover:text-orange-400 cursor-pointer">About Us</span>
                    <span className="hover:text-orange-400 cursor-pointer">Our Menu</span>
                    <span className="hover:text-orange-400 cursor-pointer">Review</span>
                    <span className="hover:text-orange-400 cursor-pointer">Contact</span>
                  </div>
                  <div className="bg-[#f05a28] text-white text-[9px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <span>Book</span>
                  </div>
                </div>

                {/* Mini Website Hero Banner */}
                <div className="relative px-4 sm:px-5 py-5 sm:py-6 bg-gradient-to-r from-[#140e0b] via-[#1a120e] to-[#251811] flex items-center justify-between gap-3">
                  <div className="max-w-[55%] z-10">
                    <p className="text-[9px] uppercase tracking-widest text-orange-400 font-semibold mb-1">
                      Fresh Flavors Daily
                    </p>
                    <h3 className="text-lg sm:text-2xl font-black text-white leading-tight">
                      Good Food <br />
                      <span className="text-amber-100">Better Mood</span>
                    </h3>
                    <p className="text-[10px] text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                      Discover artisan culinary dishes crafted with love and organic spices.
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="bg-[#f05a28] hover:bg-orange-600 text-white font-bold text-[9px] px-3 py-1.5 rounded-full shadow-xs cursor-pointer">
                        Book a Table
                      </span>
                      <span className="border border-white/30 text-white text-[9px] px-2.5 py-1.5 rounded-full hover:bg-white/10 cursor-pointer">
                        Menu
                      </span>
                    </div>
                  </div>

                  {/* Sizzling Feast Photo */}
                  <div className="relative w-36 h-28 sm:w-44 sm:h-32 rounded-xl overflow-hidden shadow-lg border border-amber-500/20 shrink-0">
                    <Image
                      src="/images/food/hero-dish.jpg"
                      alt="Gourmet dish"
                      fill
                      sizes="200px"
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                </div>

                {/* "Our Specialties" Preview Section */}
                <div className="bg-white text-slate-900 p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs sm:text-sm font-extrabold tracking-tight text-slate-900">
                      Our Specialties
                    </h4>
                    <span className="text-[10px] text-orange-600 font-semibold hover:underline cursor-pointer">
                      View All →
                    </span>
                  </div>

                  {/* 3 Food Item Cards */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {/* Card 1: Pasta */}
                    <div className="bg-slate-50 rounded-xl p-1.5 sm:p-2 border border-slate-100 hover:shadow-md transition-shadow">
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-1.5 bg-slate-200">
                        <Image
                          src="/images/food/pasta.jpg"
                          alt="Pasta"
                          fill
                          sizes="150px"
                          className="object-cover"
                        />
                      </div>
                      <div className="font-bold text-[10px] sm:text-[11px] text-slate-800">
                        Pasta
                      </div>
                      <div className="text-[8px] text-slate-400 truncate">
                        Italian herb cream
                      </div>
                    </div>

                    {/* Card 2: Burger */}
                    <div className="bg-slate-50 rounded-xl p-1.5 sm:p-2 border border-slate-100 hover:shadow-md transition-shadow">
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-1.5 bg-slate-200">
                        <Image
                          src="/images/food/burger.jpg"
                          alt="Burgers"
                          fill
                          sizes="150px"
                          className="object-cover"
                        />
                      </div>
                      <div className="font-bold text-[10px] sm:text-[11px] text-slate-800">
                        Burgers
                      </div>
                      <div className="text-[8px] text-slate-400 truncate">
                        Smoky angus beef
                      </div>
                    </div>

                    {/* Card 3: Pizza */}
                    <div className="bg-slate-50 rounded-xl p-1.5 sm:p-2 border border-slate-100 hover:shadow-md transition-shadow">
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-1.5 bg-slate-200">
                        <Image
                          src="/images/food/pizza.jpg"
                          alt="Pizza"
                          fill
                          sizes="150px"
                          className="object-cover"
                        />
                      </div>
                      <div className="font-bold text-[10px] sm:text-[11px] text-slate-800">
                        Pizza
                      </div>
                      <div className="text-[8px] text-slate-400 truncate">
                        Woodfired Napoli
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* OVERLAPPING SMARTPHONE MOCKUP */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
              className="absolute -bottom-6 -right-2 sm:-right-4 w-[165px] sm:w-[190px] md:w-[205px] bg-slate-950 p-2 rounded-[34px] shadow-2xl ring-4 ring-slate-900/80 z-20"
            >
              {/* Phone Dynamic Island / Camera Notch */}
              <div className="w-14 h-3 bg-black rounded-full mx-auto mb-1.5 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-slate-900 ml-auto mr-1.5" />
              </div>

              {/* Mobile Screen */}
              <div className="rounded-[24px] overflow-hidden bg-[#18120e] text-white border border-white/5">
                {/* Mobile Header */}
                <div className="p-2 flex items-center justify-between border-b border-white/10">
                  <span className="font-serif italic text-[10px] text-amber-100 font-bold">
                    The Grand Feast
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <div className="w-3 h-0.5 bg-white/70 rounded" />
                    <div className="w-3 h-0.5 bg-white/70 rounded" />
                  </div>
                </div>

                {/* Mobile Hero View */}
                <div className="relative p-2.5 bg-gradient-to-b from-[#18120e] to-[#241712] text-center">
                  <div className="relative w-full h-16 rounded-lg overflow-hidden mb-2">
                    <Image
                      src="/images/food/hero-dish.jpg"
                      alt="Mobile Preview"
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                  </div>
                  <div className="text-[11px] font-black leading-tight text-white">
                    Good Food <br />
                    <span className="text-amber-200">Better Mood</span>
                  </div>
                  <div className="mt-2">
                    <span className="inline-block bg-[#f05a28] text-white text-[8px] font-bold px-3 py-1 rounded-full shadow-xs">
                      Book a Table
                    </span>
                  </div>
                </div>

                {/* Mobile Specialties Preview */}
                <div className="bg-white text-slate-900 p-2 text-left">
                  <div className="text-[9px] font-bold mb-1">Our Specialties</div>
                  <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-lg border border-slate-100">
                    <div className="relative w-7 h-7 rounded overflow-hidden shrink-0">
                      <Image
                        src="/images/food/pasta.jpg"
                        alt="Pasta mini"
                        fill
                        sizes="50px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-[8px] font-bold text-slate-800">Pasta Bowl</div>
                      <div className="text-[7px] text-slate-400">Popular</div>
                    </div>
                  </div>
                </div>

                {/* Phone Bottom Home Bar */}
                <div className="py-1 bg-white flex justify-center">
                  <div className="w-12 h-1 bg-slate-300 rounded-full" />
                </div>
              </div>
            </motion.div>

            {/* FLOATING BADGES (Right Side) */}
            {/* Badge 1: Top Pill toggle */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-3 right-6 sm:-right-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg border border-slate-100 flex items-center gap-2 z-30"
            >
              <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-xs">
                ⚡
              </div>
              <span className="text-[11px] font-bold text-slate-700">Live Sync</span>
            </motion.div>

            {/* Badge 2: Table Booking */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-10 -right-2 sm:-right-6 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2.5 z-30"
            >
              <div className="w-7 h-7 rounded-lg bg-orange-50 border border-orange-200/60 flex items-center justify-center text-orange-600">
                <Calendar className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-800 leading-tight">Table Booking</div>
                <div className="text-[9px] text-emerald-600 font-medium flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-500"></span> Instant
                </div>
              </div>
            </motion.div>

            {/* Badge 3: Online Orders */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 1 }}
              className="absolute top-28 -right-4 sm:-right-8 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2.5 z-30"
            >
              <div className="w-7 h-7 rounded-lg bg-orange-50 border border-orange-200/60 flex items-center justify-center text-orange-600">
                <ShoppingBag className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-800 leading-tight">Online Orders</div>
                <div className="text-[9px] text-orange-600 font-medium">Auto-accept</div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}