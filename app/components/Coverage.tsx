import Image from "next/image";

export default function Coverage() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: "#0D2944" }}>
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/nj-coverage.jpg"
          alt="P&C Property Management covers all of New Jersey"
          fill
          className="object-cover opacity-25"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#B8963E" }}>
          Where We Operate
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Serving Property Owners Across New Jersey
        </h2>
        <div className="w-12 h-1 mx-auto mb-6" style={{ backgroundColor: "#B8963E" }} />
        <p className="text-lg text-white/75 max-w-2xl mx-auto mb-12">
          P&C manages residential, commercial, and HOA properties throughout the state — with the local knowledge and statewide reach to serve any portfolio.
        </p>

        {/* County tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            "Ocean County", "Monmouth County", "Middlesex County", "Mercer County",
            "Burlington County", "Camden County", "Essex County", "Union County",
            "Bergen County", "Hudson County", "Morris County", "Somerset County",
          ].map((county) => (
            <span
              key={county}
              className="px-4 py-2 rounded-full text-sm font-medium border text-white/80"
              style={{ borderColor: "rgba(184,150,62,0.4)", backgroundColor: "rgba(184,150,62,0.1)" }}
            >
              {county}
            </span>
          ))}
        </div>

        <p className="text-white/60 text-sm max-w-xl mx-auto">
          From the Jersey Shore to the New York Metro area and everywhere in between, P&C delivers consistent, professional management across all of New Jersey.
        </p>
      </div>
    </section>
  );
}
