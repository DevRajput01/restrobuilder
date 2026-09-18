"use client";

import { motion } from "framer-motion";
import { Zap, Smartphone, CheckCircle } from "lucide-react";

export default function HeroVideo() {
  return (
    <section id="demo" className="py-20 lg:py-24 bg-gradient-to-b from-white via-orange-50/30 to-white relative overflow-hidden border-t border-slate-100">
      {/* Background Accent Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] rounded-full bg-gradient-to-r from-orange-200/30 via-amber-100/25 to-orange-100/20 blur-3xl -z-10"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Section Header */}


        {/* Video Showcase Browser Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Outer Ambient Glow */}
          <div className="absolute -inset-3 sm:-inset-5 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-orange-600/20 rounded-3xl blur-2xl -z-10 opacity-70" />

          {/* Browser Container Frame */}
          <div className="rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xl shadow-slate-950/10 overflow-hidden bg-white">

            {/* Browser Header Top Bar */}
            <div className="bg-slate-100/90 border-b border-slate-200/90 px-4 py-3 flex items-center justify-between gap-4">
              {/* macOS Window Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]" />
              </div>

              {/* URL Bar */}
              <div className="flex-1 max-w-sm sm:max-w-md mx-auto flex items-center justify-center gap-2 px-4 py-1 rounded-full bg-white border border-slate-200/80 text-[11px] text-slate-500 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-slate-600 truncate">https://thegrandfeast.restrobuilder.com</span>
              </div>

              {/* Right Live Tag */}
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Live Demo</span>
              </div>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video w-full overflow-hidden bg-white">
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster="/background/heroImage1.jpg"
              >
                <source src="/video/video1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

          </div>

          {/* Quick Features Row Below Video */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-100 shadow-xs flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Setup in Minutes</h4>
                <p className="text-xs text-slate-500 mt-0.5">Simply fill in your restaurant details and your website is ready.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-100 shadow-xs flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">100% Mobile Ready</h4>
                <p className="text-xs text-slate-500 mt-0.5">Optimized for smartphones where 85% of restaurant customers browse.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-100 shadow-xs flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Live Sync & Orders</h4>
                <p className="text-xs text-slate-500 mt-0.5">Update prices, dishes, and booking slots instantly with one click.</p>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
