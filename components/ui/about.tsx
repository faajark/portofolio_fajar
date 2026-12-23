"use client";

import { SkillBar } from "./skill-bar";

type Skill = {
  name: string;
  level: number;
};

export function AboutSection() {
  const skills: Skill[] = [
    { name: "Php", level: 70 },
    { name: "JavaScript", level: 70 },
    { name: "Java", level: 70 },
    { name: "Kotlin", level: 70 },
    { name: "Dart", level: 75 },
    { name: "Flutter", level: 70},
    { name: "Laravel", level: 75 },
    { name: "Node.js", level: 70 },
  ];

  return (
    <section id="about" className="min-h-screen flex flex-col justify-center px-8 lg:px-16 lg:ml-24 py-24">
      <div className="max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-10">
          <span className="text-primary font-mono mr-3">01.</span>
          About Me
        </h2>

        <div className="space-y-6 text-secondary leading-relaxed">
          <p>
            Hi there! I&apos;m Fajar, a fresh graduate in Informatics Engineering 
            with a strong interest in web and mobile application development.
          </p>
          <p>
            I&apos;m a curious and adaptable person who enjoys learning new things and 
            applying new knowledge to real-world projects. Throughout my academic journey, 
            I have gained hands-on experience in developing websites and mobile applications, 
            while continuously improving my problem-solving and development skills.
          </p>
          <p>
            Here are some technologies I&apos;ve been working with recently:
          </p>
          <SkillBar skills={skills} />
          <p className="text-foreground font-medium">
            When I&apos;m not coding, you can find me exploring new ideas,
            learning new technologies, or contributing to open source projects.
          </p>
        </div>
      </div>
    </section>
  );
}