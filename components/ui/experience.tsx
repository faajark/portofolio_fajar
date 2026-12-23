"use client";

type ExperienceItem = {
  id: number;
  period: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
};

const experiences: ExperienceItem[] = [
  {
    id: 1,
    period: "2024",
    title: "Flappy Ninja",
    description:
      "Full-stack HTML5 game. Built with a focus on performance and compatibility.",
    tech: ["Construct 3", "Canva"],
    link: "https://github.com",
  },
  {
    id: 2,
    period: "2026",
    title: "Metro Jaya Teknologi - Company Profile",
    description:
      "A company profile website designed to provide information about the company, showcase its products and services, and make contact information easily accessible. The website consists of a user-facing page and an admin dashboard, allowing administrators to manage company information, catalog content, and contact details.",
    tech: ["Php", "Laravel", "Bootstrap", "MySQL", "JavaScript"],
    link: "https://github.com",
  },
  {
    id: 3,
    period: "2026",
    title: "Goverment agency information website",
    description:
      "A dynamic information website developed for the Housing and Settlement Agency of Bandar Lampung. The website provides public information about the agency, including its profile, available services, contact information, and office address. An admin dashboard allows authorized users to manage and update the website content.",
    tech: ["Php", "Laravel", "Bootstrap", "MySQL", "JavaScript"],
    link: "https://perbantuandisperkimlampung.site.je/",
  },
  {
    id: 4,
    period: "2026",
    title: "BersihIn - On demand Cleaning Service App",
    description:
      "A mobile application that connects customers with household cleaning service providers through an on-demand service platform. Customers can find and request nearby cleaning partners, while service providers can offer and manage their services through the application. The system uses location-based services and the Nearest Neighbor algorithm to determine the closest available partner.",
    tech: ["Flutter", "Dart", "Node.js", "REST API", "Supabase", "Firebase", "OpenStreetMap", "Figma"],
    link: "https://drive.google.com/drive/folders/1vv-6ykMBdixzLH45oS3oaiNYpN_imZKm?usp=sharing",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="min-h-screen flex flex-col justify-center px-8 lg:px-16 lg:ml-24 py-24">
      <div className="max-w-3xl w-full">
        <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-10">
          <span className="text-primary font-mono mr-3">02.</span>
          Experience Project
        </h2>

        <div className="relative space-y-8">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-border" />

          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-12">
              <span className="absolute left-0 top-1.5 h-6 w-6 rounded-full border-2 border-primary bg-background flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-primary" />
              </span>

              <p className="text-primary font-mono text-xs mb-2">{exp.period}</p>
              <a
                href={exp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl font-semibold text-foreground mb-2 group inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                {exp.title}
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-secondary group-hover:text-primary transition-colors"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
              <p className="text-secondary leading-relaxed mb-4">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs text-secondary bg-card rounded px-2.5 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}