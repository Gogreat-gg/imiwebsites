import { Link, createFileRoute } from '@tanstack/react-router'
import projects from '../../data/projects'

export const Route = createFileRoute('/projects/$projectId')({
  component: ProjectDetail,
  loader: async ({ params }) => {
    const project = projects.find((p) => p.id === +params.projectId)
    if (!project) {
      throw new Error('Project not found')
    }
    return project
  },
})

function ProjectDetail() {
  const project = Route.useLoaderData()

  return (
    <div className="flex flex-col md:flex-row gap-8 p-5">
      <div className="w-full md:w-[55%]">
        <img
          src={project.image}
          alt={project.name}
          className="w-full rounded-2xl object-cover"
        />
      </div>

      <div className="w-full md:w-[45%] p-8">
        <Link to="/" className="inline-block mb-4">
          &larr; Back to all projects
        </Link>
        <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
        <p className="mb-6 leading-relaxed">{project.description}</p>

        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide mb-2">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium px-2.5 py-1 rounded-full border bg-gray-50"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 rounded-lg border font-medium hover:bg-gray-50"
          >
            View on GitHub
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-lg border font-medium hover:bg-gray-50"
            >
              Live Site
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
