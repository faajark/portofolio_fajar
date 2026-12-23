"use client";

interface SkillBarProps {
  skills: Array<{ name: string; level: number }>;
}

export function SkillBar({ skills }: SkillBarProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {skills.map((skill) => (
        <div key={skill.name} className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>{skill.name}</span>
            <span className="text-muted-foreground">{skill.level}%</span>
          </div>
          <div className="h-2 rounded-full bg-border overflow-hidden">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${skill.level}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}