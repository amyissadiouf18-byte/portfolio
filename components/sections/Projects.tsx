import { projects, type ProjectStatus } from "@/data/portfolio";


  const statusStyles: Record<ProjectStatus, { label: string; className: string }> = {
  stage: {
    label: "Stage",
    className: "bg-amber-50 text-amber-700 border border-amber-200",
  },
  perso: {
    label: "Projet personnel",
    className: "bg-[#E8F0EB] text-[#1A472A] border border-[#c6dccb]",
  },
  test: {
    label: "Projet personnel",
    className: "bg-[#F7F6F2] text-[#6B6860] border border-[#E8E6DF]",
  },
  pro: {
    label: "Projet professionnel",
    className: "bg-[#EAF2FF] text-[#2457A6] border border-[#C5D8F5]",
  },
};

export default function Projects() {
  return (
    <section id="projets">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 pb-4 border-b border-[#E8E6DF]">
          <div>
            <p className="text-xs text-[#6B6860] tracking-widest uppercase mb-2">Réalisations</p>
            <h2 className="font-display text-[#0E0E0E]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
              Projets
            </h2>
          </div>
          <span className="text-sm text-[#6B6860] hidden md:block">
            {projects.length} projets
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => {
            const status = statusStyles[project.status];
            return (
              <article
                key={project.id}
                className="group flex flex-col bg-white border border-[#E8E6DF] rounded-sm p-6 hover:border-[#1A472A] hover:shadow-sm transition-all duration-200"
              >
                {/* Badge */}
                <span className={`self-start text-xs px-2.5 py-1 rounded-full font-medium mb-4 ${status.className}`}>
                  {status.label}
                </span>

                {/* Name */}
                <h3 className="font-display text-xl text-[#0E0E0E] mb-3 group-hover:text-[#1A472A] transition-colors">
                  {project.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#6B6860] leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 bg-[#F7F6F2] text-[#6B6860] border border-[#E8E6DF] rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 text-sm">
                  {project.github && (
                    <a
                      href={project.github}
                      className="text-[#1A472A] hover:underline underline-offset-4"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub →
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      className="text-[#6B6860] hover:text-[#0E0E0E] hover:underline underline-offset-4"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Démo →
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
