const stats = [
  { value: "5.0★", label: "Google Rating" },
  { value: "A–Z", label: "Full-Service Management" },
  { value: "Statewide", label: "NJ Coverage Area" },
  { value: "Residential · Commercial · HOA", label: "Every Property Class" },
];

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-xl md:text-2xl font-bold mb-1" style={{ color: "#0D2944" }}>
                {s.value}
              </div>
              <div className="text-xs md:text-sm font-medium text-slate-500 uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
