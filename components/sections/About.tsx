import { profile } from "@/data/portfolio";

const highlights = [
  { value: "6", label: "certificats GovStack Building Blocks" },
  { value: "Ouverte aux opportunités", label: "disponible en local et à distance" },
  { value: "AO", label: "disponible pour appels d'offres et missions freelance" },
];

export default function About() {
  return (
    <section id="about">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — texte */}
          <div>
            <p className="text-xs text-[#6B6860] tracking-widest uppercase mb-2">À propos</p>
            <h2
              className="font-display text-[#0E0E0E] mb-6"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}
            >
              Développeuse web 
            </h2>

            {profile.about.trim().split("\n\n").map((para, i) => (
              <p key={i} className="text-[#6B6860] leading-relaxed text-base mb-4">
                {para.trim()}
              </p>
            ))}

            <div className="mt-8 flex gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#1A472A] border border-[#c6dccb] px-4 py-2 rounded-sm hover:bg-[#E8F0EB] transition-colors"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#6B6860] border border-[#E8E6DF] px-4 py-2 rounded-sm hover:border-[#0E0E0E] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-px">
            {highlights.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-6 border-b border-[#E8E6DF] first:border-t first:border-[#E8E6DF]"
              >
                <span
                  className="font-display text-[#1A472A]"
                  style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
                >
                  {item.value}
                </span>
                <span className="text-sm text-[#6B6860] text-right max-w-[60%]">
                  {item.label}
                </span>
              </div>
            ))}

          
            <div className="mt-6 p-5 bg-[#F7F6F2] border border-[#E8E6DF] rounded-sm">
              <p className="text-xs text-[#6B6860] tracking-widest uppercase mb-1">Basée à</p>
              <p className="font-display text-lg text-[#0E0E0E]">{profile.location}</p>
              <p className="text-xs text-[#6B6860] mt-1">Disponible pour des missions locales et remote</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
