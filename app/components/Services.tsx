import Image from "next/image";

const featured = [
  {
    title: "Residential Management",
    description: "From single-family homes to multi-unit apartment buildings, we handle every aspect of day-to-day operations with precision and professionalism.",
    bullets: ["Tenant placement & screening", "Lease execution and renewals", "Rent collection & delinquency management", "Routine inspections and property care"],
    image: "/images/residential.jpg",
  },
  {
    title: "Commercial Management",
    description: "We manage commercial properties across New Jersey — providing investors and owners with hands-on oversight and institutional-quality reporting.",
    bullets: ["Commercial lease administration", "Vendor and contractor coordination", "CAM reconciliation support", "Tenant relations and retention"],
    image: "/images/commercial.jpg",
  },
  {
    title: "HOA Management",
    description: "P&C provides homeowners associations with the structure, communication, and accountability they need to run smoothly and maintain property values.",
    bullets: ["Board meeting coordination", "Common area maintenance oversight", "Dues collection and delinquency follow-up", "Vendor bidding and contract management"],
    image: "/images/hoa.jpg",
  },
];

const additional = [
  {
    title: "Tenant Screening & Placement",
    description: "We find and vet qualified tenants through a thorough screening process — minimizing vacancies and protecting your investment from day one.",
    bullets: ["Credit and background checks", "Employment and income verification", "Reference checks", "Move-in coordination"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Maintenance & Repairs",
    description: "Our network of trusted vendors and contractors handles all maintenance requests — from routine upkeep to emergency repairs — quickly and cost-effectively.",
    bullets: ["24/7 emergency response", "Preventive maintenance scheduling", "Licensed vendor network", "Owner-approved repairs"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Financial Reporting & Compliance",
    description: "Owners receive clear, detailed financial reporting on every property — giving you full visibility without the administrative burden.",
    bullets: ["Monthly owner statements", "Income and expense tracking", "Year-end reporting for taxes", "Rent roll and portfolio summaries"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28" style={{ backgroundColor: "#F7F8FA" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#B8963E" }}>
            What We Manage
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0D2944" }}>
            Every Property. Every Need. One Company.
          </h2>
          <div className="w-12 h-1 mx-auto mb-6" style={{ backgroundColor: "#B8963E" }} />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            P&C handles every dimension of property management so you don't have to. Whether you own one rental or a multi-property portfolio, we treat it with the same standard of care.
          </p>
        </div>

        {/* Featured 3 — with images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featured.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="relative h-48">
                <Image src={s.image} alt={s.title} fill className="object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,41,68,0.6), transparent)" }} />
              </div>
              <div className="p-6" style={{ borderTop: "4px solid #B8963E" }}>
                <h3 className="text-lg font-bold mb-2" style={{ color: "#0D2944" }}>{s.title}</h3>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">{s.description}</p>
                <ul className="space-y-1.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#B8963E" }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Additional 3 — icon cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {additional.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              style={{ borderTop: "4px solid #B8963E" }}
            >
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: "rgba(13,41,68,0.08)", color: "#0D2944" }}>
                {s.icon}
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: "#0D2944" }}>{s.title}</h3>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">{s.description}</p>
              <ul className="space-y-1.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#B8963E" }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
