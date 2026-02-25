const steps = [
  {
    num: "01",
    title: "Consultation & Onboarding",
    description: "We learn about your properties, goals, and current situation. You'll receive a clear management proposal with no surprises.",
  },
  {
    num: "02",
    title: "Transition & Setup",
    description: "We handle the transition — coordinating with existing tenants, vendors, and systems — so there's no disruption to your operations.",
  },
  {
    num: "03",
    title: "Active Management",
    description: "P&C takes over day-to-day operations. Tenants, maintenance, compliance, and reporting — all handled with precision.",
  },
  {
    num: "04",
    title: "Reporting & Growth",
    description: "Receive monthly statements and portfolio insights. We keep you informed and positioned to grow with confidence.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28" style={{ backgroundColor: "#0D2944" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#B8963E" }}>
            Our Process
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Seamless Management from Day One
          </h2>
          <div className="w-12 h-1 mx-auto mb-6" style={{ backgroundColor: "#B8963E" }} />
          <p className="text-lg text-white/70 max-w-xl mx-auto">
            Getting started with P&C is straightforward. We take over the complexity so you can focus on growing your portfolio.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line — desktop only */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px" style={{ backgroundColor: "rgba(184,150,62,0.3)" }} />

          {steps.map((s, i) => (
            <div key={i} className="relative text-center">
              {/* Number bubble */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold border-2 relative z-10"
                style={{ backgroundColor: "#0D2944", borderColor: "#B8963E", color: "#B8963E" }}
              >
                {s.num}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
              <p className="text-sm text-white/65 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
