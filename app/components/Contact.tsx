"use client";
import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "",
    message: "",
    honeypot: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.honeypot) return; // Bot trap
    setState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          propertyType: form.propertyType,
          message: form.message,
        }),
      });
      if (res.ok) {
        setState("success");
        setForm({ name: "", email: "", phone: "", propertyType: "", message: "", honeypot: "" });
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#B8963E" }}>
              Get Started
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0D2944" }}>
              Ready to Work with a Property Management Company You Can Trust?
            </h2>
            <div className="w-12 h-1 mx-auto mb-6" style={{ backgroundColor: "#B8963E" }} />
            <p className="text-slate-600 text-lg">
              Tell us about your property or portfolio. We'll put together a proposal tailored to your needs — no pressure, no obligation.
            </p>
          </div>

          {/* Form card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-2xl p-8 md:p-10">
            {state === "success" ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "rgba(22,163,74,0.1)" }}>
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "#0D2944" }}>Message Received</h3>
                <p className="text-slate-600">Thank you — we'll be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot */}
                <input type="text" name="honeypot" value={form.honeypot} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "#0D2944" }}>
                      Full Name <span style={{ color: "#B8963E" }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-base outline-none transition-all duration-200 focus:border-[#B8963E] focus:ring-2 focus:ring-[#B8963E]/20"
                      style={{ fontSize: "16px" }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "#0D2944" }}>
                      Email Address <span style={{ color: "#B8963E" }}>*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-base outline-none transition-all duration-200 focus:border-[#B8963E] focus:ring-2 focus:ring-[#B8963E]/20"
                      style={{ fontSize: "16px" }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "#0D2944" }}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-base outline-none transition-all duration-200 focus:border-[#B8963E] focus:ring-2 focus:ring-[#B8963E]/20"
                      style={{ fontSize: "16px" }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "#0D2944" }}>
                      Property Type
                    </label>
                    <select
                      name="propertyType"
                      value={form.propertyType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-base outline-none transition-all duration-200 focus:border-[#B8963E] focus:ring-2 focus:ring-[#B8963E]/20 bg-white"
                      style={{ fontSize: "16px" }}
                    >
                      <option value="">Select type</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="HOA">HOA</option>
                      <option value="Mixed Portfolio">Mixed Portfolio</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: "#0D2944" }}>
                    Tell us about your property
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Brief description of your property or portfolio..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-base outline-none transition-all duration-200 focus:border-[#B8963E] focus:ring-2 focus:ring-[#B8963E]/20 resize-none"
                    style={{ fontSize: "16px" }}
                  />
                </div>

                {state === "error" && (
                  <p className="text-red-600 text-sm text-center">
                    Something went wrong. Please call us directly at{" "}
                    <a href="tel:7322925677" className="font-semibold underline">(732) 292-5677</a>.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="w-full py-4 text-base font-semibold rounded-lg text-white transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
                  style={{ backgroundColor: state === "loading" ? "#B8963E" : "#B8963E" }}
                  onMouseEnter={e => { if (state !== "loading") e.currentTarget.style.backgroundColor = "#D4AF6A"; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#B8963E"; }}
                >
                  {state === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Request a Free Consultation"
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Direct contact */}
          <div className="mt-8 text-center text-slate-500 text-sm">
            Prefer to call?{" "}
            <a href="tel:7322925677" className="font-semibold hover:underline" style={{ color: "#0D2944" }}>
              (732) 292-5677
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
