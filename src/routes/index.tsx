import { Link, createFileRoute } from '@tanstack/react-router'
import projects from '@/data/projects'

export const Route = createFileRoute('/')({
  component: ProjectShowcase,
})

function ProjectShowcase() {
  return (
    <div className="p-5">
      <div className="max-w-3xl mx-auto text-center mb-20">
        <h1 className="text-4xl font-bold mb-4">My Projects</h1>
        <p className="text-lg text-gray-600">
          A collection of open-source work, experiments, and side projects. Browse
          below or visit my GitHub for the full history.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={`flex flex-col md:flex-row items-stretch gap-8 mb-32 ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}
          >
            <div className="w-full md:w-[60%]">
              <Link
                to="/projects/$projectId"
                params={{ projectId: project.id.toString() }}
                className="block"
              >
                <div className="w-full aspect-[4/3]">
                  <div className="w-full h-full overflow-hidden rounded-2xl">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Link>
            </div>

            <div className="w-full md:w-[50%] md:my-12">
              <div className="rounded-2xl p-8 border">
                <h2 className="text-2xl font-bold mb-3">{project.name}</h2>
                <p className="mb-4 leading-relaxed">{project.shortDescription}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 rounded-full border bg-gray-50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50"
                  >
                    GitHub
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50"
                    >
                      Live Site
                    </a>
                  )}
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: project.id.toString() }}
                    className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50"
                  >
                    Details →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
