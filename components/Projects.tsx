import { projects } from "@/data/projects";
import { Project } from "@/types/project";

export default function Projects() {
  return (
    <section id="projects" className="px-8 py-20">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project: Project, index: number) => (
          <div key={index} className="border p-6 rounded shadow">
            <h3 className="text-xl font-semibold">
              {project.title}
            </h3>

            <p className="mt-2">
              {project.description}
            </p>

            <div className="flex gap-2 mt-4 flex-wrap">
              {project.tech.map((tech: string, i: number) => (
                <span
                  key={i}
                  className="text-sm bg-gray-200 px-2 py-1 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
