import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="competences" className="bg-[#1A472A]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 pb-4 border-b border-white/10">
          <p className="text-xs text-[#1A472A] tracking-widest uppercase mb-2">Stack & outils</p>
          <h2
            className="font-display text-white"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}
          >
            Compétences
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group) => (
            <div key={group.category}>
              <p className="text-xs text-[#6B6860] tracking-wider uppercase mb-4 font-medium">
                {group.category}
              </p>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#1A472A] flex-shrink-0" />
                    <span className="text-sm text-white/80">{item}</span>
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
