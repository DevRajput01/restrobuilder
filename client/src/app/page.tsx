import Hero from "@/components/Hero";
import HeroVideo from "@/components/HeroVideo";
import Pricing from "@/components/Pricing";
import Faq, { TestimonialSection } from "@/components/Faq";
import Features from "@/components/Feature";
import StepsSection from "@/components/StepsSection";
import Templates from "@/components/Templates";
import ContactPage from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-white font-sans selection:bg-orange-100 selection:text-orange-900">
        <main>
          {/* 1. Hero Section with New Modern 2-Column Design */}
          <Hero />

          {/* 2. Video Showcase Just After Hero Section */}
          <HeroVideo />

          {/* 3. Features Section */}
          <Features />

          {/* 4. Steps / How It Works */}
          <StepsSection />

          {/* 5. Templates Showcase */}
          <Templates />

          {/* 6. Pricing Section */}
          <Pricing />

          {/* 7. Testimonials */}
          <TestimonialSection />

          {/* 8. FAQ Section */}
          <section id="faq" className="max-w-4xl mx-auto py-24 px-6">
            <p className="text-orange-600 font-bold uppercase tracking-widest text-xs mb-3 text-center">
              FAQ
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <Faq />
          </section>

          {/* 9. Contact Section */}
          <ContactPage />

          {/* 10. Final Call to Action */}
          <section className="py-20 px-6 text-center bg-gradient-to-b from-white via-orange-50/40 to-orange-50 border-t border-orange-100 relative overflow-hidden">
            <div className="max-w-4xl mx-auto relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/70 border border-orange-200 text-orange-600 text-xs sm:text-sm font-semibold mb-4 shadow-2xs">
                <span>🚀 Launch Today</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                Ready to grow your restaurant <span className="text-orange-600">online?</span>
              </h2>
              <p className="text-slate-600 text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
                Join restaurant owners who built and launched their menu and website in less than 5 minutes.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-5 py-3.5 rounded-full bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 shadow-xs text-sm"
                />
                <Link
                  href="/signup"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-orange-600 text-white font-bold text-sm hover:bg-orange-700 hover:shadow-lg hover:shadow-orange-500/25 transition-all shadow-md shadow-orange-500/20 shrink-0 flex items-center justify-center gap-2 active:scale-95"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Free 14-day trial · No credit card required · Setup in 5 minutes
              </p>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </>
  );
}