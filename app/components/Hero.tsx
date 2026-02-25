"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center" style={{ backgroundColor: "#0D2944", paddingTop: "112px" }}>
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="New Jersey properties managed by P&C"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(13,41,68,0.92) 0%, rgba(13,41,68,0.75) 50%, rgba(13,41,68,0.5) 100%)" }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          {/* Label */}
          <p className="text-xs font-semibold uppercase tracking-widest mb-4 animate-fade-in-up" style={{ color: "#B8963E" }}>
            Full-Service Property Management
          </p>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up delay-100">
            New Jersey's Property Management Partner
          </h1>

          {/* Gold accent line */}
          <div className="w-16 h-1 mb-6 animate-fade-in-up delay-200" style={{ backgroundColor: "#B8963E" }} />

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 animate-fade-in-up delay-300">
            Full-service management for residential, commercial, and HOA properties — from a single rental to an entire portfolio.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg shadow-lg transition-all duration-200"
              style={{ backgroundColor: "#B8963E", color: "#fff" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#D4AF6A")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#B8963E")}
            >
              Request a Consultation
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg border border-white/30 text-white hover:bg-white/10 transition-all duration-200"
            >
              See Our Services ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
