export interface Project {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
}

const projects: Array<Project> = [
  {
    id: 1,
    name: 'Personal Portfolio',
    image: '/placeholder.png',
    shortDescription: 'A responsive portfolio site built with TanStack Start and deployed on Netlify.',
    description:
      'This portfolio showcases projects and skills using TanStack Start for server-side rendering, Tailwind CSS for styling, and Netlify for seamless deployment. It features fast page loads, type-safe routing, and a clean modern design.',
    techStack: ['TanStack Start', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    githubUrl: 'https://github.com/yourusername/portfolio',
    liveUrl: 'https://yoursite.netlify.app',
  },
  {
    id: 2,
    name: 'Open Source Dashboard',
    image: '/placeholder.png',
    shortDescription: 'A data visualization dashboard with real-time updates and interactive charts.',
    description:
      'Built to explore modern data visualization patterns, this dashboard uses React with Vite for fast builds, integrates with public APIs, and presents insights through interactive charts. Deployed as a static site on Netlify with serverless functions handling API proxying.',
    techStack: ['React', 'Vite', 'TypeScript', 'Netlify Functions'],
    githubUrl: 'https://github.com/yourusername/dashboard',
  },
  {
    id: 3,
    name: 'CLI Utility Tool',
    image: '/placeholder.png',
    shortDescription: 'A Node.js command-line tool that automates repetitive development workflows.',
    description:
      'This open-source CLI tool streamlines common dev tasks like scaffolding files, running checks, and generating reports. Published to npm, it supports plugin extensions and is fully typed with TypeScript for a great developer experience.',
    techStack: ['Node.js', 'TypeScript', 'npm'],
    githubUrl: 'https://github.com/yourusername/cli-tool',
  },
]

export default projects
