import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#F7F6F2] border-t border-[#E8E6DF]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-xl">
          <p className="text-xs text-[#6B6860] tracking-widest uppercase mb-2">Contact</p>
          <h2
            className="font-display text-[#0E0E0E] mb-4"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}
          >
            Travaillons ensemble
          </h2>
          <p className="text-[#6B6860] leading-relaxed mb-10">
            Vous avez un projet web, une mission de transformation digitale ou une collaboration en tête ? Je suis disponible pour des missions freelance et des appels d'offres.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-3 px-7 py-4 bg-[#0E0E0E] text-white text-sm font-medium rounded-sm hover:bg-[#1A472A] transition-colors"
          >
            <span>{profile.email}</span>
            <span aria-hidden="true">→</span>
          </a>

          <div className="mt-12 pt-8 border-t border-[#E8E6DF] flex items-center justify-between flex-wrap gap-4">
            <p className="text-xs text-[#6B6860]">
              © {new Date().getFullYear()} Amy Issa Diouf — Dakar, Sénégal
            </p>
            <div className="flex gap-6">
              <a
                href={profile.github}
                className="text-xs text-[#6B6860] hover:text-[#0E0E0E] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                className="text-xs text-[#6B6860] hover:text-[#0E0E0E] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
