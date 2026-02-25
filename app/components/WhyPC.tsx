import Image from "next/image";

const differentiators = [
  {
    title: "Full-Service, No Gaps",
    description: "From tenant placement to financial reporting, we manage every aspect of your property under one roof. No patchwork of vendors. No dropped balls.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "Statewide Reach",
    description: "We operate across all of New Jersey — giving portfolio investors and HOAs consistent, high-quality management no matter where their properties are located.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Every Property Class",
    description: "Residential, commercial, HOA — we understand the distinct demands of each property type and bring the right expertise to each.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Responsive & Accountable",
    description: "Owners and boards get clear communication, prompt responses, and transparent reporting. You'll always know exactly what's happening with your property.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

export default function WhyPC() {
  return (
    <section id="why-pc" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — image */}
          <div className="relative rounded-xl overflow-hidden h-80 md:h-[500px] shadow-xl">
            <Image
              src="/images/office.jpg"
              alt="P&C Property Management office"
              fill
              className="object-cover"
            />
            {/* Gold accent overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5" style={{ backgroundColor: "#B8963E" }} />
          </div>

          {/* Right — content */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#B8963E" }}>
              Why Choose P&C
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0D2944" }}>
              Professional Management. Institutional Standards.
            </h2>
            <div className="w-12 h-1 mb-6" style={{ backgroundColor: "#B8963E" }} />
            <p className="text-slate-600 leading-relaxed mb-10">
              Property owners across New Jersey trust P&C because we operate with the discipline and accountability that serious investors demand.
            </p>

            <div className="space-y-6">
              {differentiators.map((d) => (
                <div key={d.title} className="flex gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "rgba(13,41,68,0.08)", color: "#0D2944" }}
                  >
                    {d.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1" style={{ color: "#0D2944" }}>{d.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{d.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
