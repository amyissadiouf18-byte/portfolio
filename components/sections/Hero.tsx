import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-16">
      <div className="max-w-5xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="text-sm text-[#1A472A] font-medium tracking-widest uppercase mb-6">
            {profile.location}
          </p>

          {/* Headline */}
          <h1
            className="font-display text-[#0E0E0E] mb-6 leading-[1.05]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", letterSpacing: "-0.02em" }}
          >
            {profile.name}
          </h1>

          {/* Title ligne séparée */}
          <p
            className="text-[#6B6860] font-light mb-8"
            style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)" }}
          >
            {profile.title}
          </p>

          {/* Tagline */}
          <p
            className="text-[#0E0E0E] max-w-xl leading-relaxed mb-12"
            style={{ fontSize: "clamp(1rem, 2vw, 1.125rem)" }}
          >
            {profile.tagline}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#projets"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A472A] text-white text-sm font-medium rounded-sm hover:bg-[#0E0E0E] transition-colors"
            >
              Voir mes projets
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#E8E6DF] text-[#0E0E0E] text-sm font-medium rounded-sm hover:border-[#0E0E0E] transition-colors"
            >
              Me contacter
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="mt-24 flex items-center gap-3">
            <div className="w-8 h-px bg-[#E8E6DF]" />
            <span className="text-xs text-[#6B6860] tracking-widest uppercase">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}
