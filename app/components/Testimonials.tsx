const testimonials = [
  {
    quote: "P&C took over management of our 12-unit building and immediately brought order to what had been a chaotic operation. Collections improved, maintenance got handled, and we finally have real reporting.",
    name: "Portfolio Investor",
    location: "Ocean County, NJ",
    initials: "OC",
  },
  {
    quote: "As a board, we needed a management company that would actually show up. P&C handles everything — vendors, communication, collections — and our community is better for it.",
    name: "HOA Board President",
    location: "Monmouth County, NJ",
    initials: "MC",
  },
  {
    quote: "We've worked with other PM companies before. The difference with P&C is they actually communicate. We always know what's happening with our properties.",
    name: "Commercial Property Owner",
    location: "Middlesex County, NJ",
    initials: "MX",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: "#F7F8FA" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#B8963E" }}>
            What Owners Say
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0D2944" }}>
            Trusted by Investors & Property Owners Across New Jersey
          </h2>
          <div className="w-12 h-1 mx-auto" style={{ backgroundColor: "#B8963E" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 hover:shadow-lg transition-all duration-200 flex flex-col"
              style={{ borderTop: "4px solid #B8963E" }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4" fill="#B8963E" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-600 leading-relaxed text-sm flex-1 mb-6 italic">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: "#0D2944" }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "#0D2944" }}>{t.name}</div>
                  <div className="text-xs text-slate-500">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
