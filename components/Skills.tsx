import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="px-8 py-20 bg-gray-100">
      <h2 className="text-3xl font-bold mb-6">Skills</h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill: string, index: number) => (
          <span
            key={index}
            className="px-4 py-2 bg-white shadow rounded"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
