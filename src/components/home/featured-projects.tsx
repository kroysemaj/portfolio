import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Icon, ArrowRight, ArrowUpRight, Github } from '@/components/icons'

// Sample featured projects data - will be replaced with real data/MDX
const featuredProjects = [
  {
    slug: 'project-1',
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce platform with real-time inventory, payment processing, and admin dashboard.',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Stripe'],
    featured: true,
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    slug: 'project-2',
    title: 'Task Management App',
    description:
      'Collaborative task management with real-time updates, team workspaces, and advanced filtering.',
    technologies: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
    featured: true,
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    slug: 'project-3',
    title: 'AI Content Generator',
    description:
      'AI-powered content generation tool with custom templates, SEO optimization, and export options.',
    technologies: ['Next.js', 'OpenAI', 'Tailwind', 'Vercel AI'],
    featured: true,
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
]

function ProjectCard({
  project,
}: {
  project: (typeof featuredProjects)[0]
}) {
  return (
    <Card className="group relative flex flex-col overflow-hidden transition-all hover:shadow-lg">
      {/* Image placeholder - gradient background */}
      <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-primary/20 via-primary/10 to-transparent">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-bold text-primary/20">
            {project.title.charAt(0)}
          </span>
        </div>
        {/* Hover overlay with links */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 bg-background/80 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary p-3 text-primary-foreground transition-transform hover:scale-110"
              aria-label={`Visit ${project.title} live site`}
            >
              <Icon icon={ArrowUpRight} size="md" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground p-3 text-background transition-transform hover:scale-110"
              aria-label={`View ${project.title} on GitHub`}
            >
              <Icon icon={Github} size="md" />
            </a>
          )}
        </div>
      </div>

      <CardHeader className="flex-1">
        <CardTitle className="line-clamp-1">{project.title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>

      {/* Card link overlay */}
      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${project.title} details`}
      >
        <span className="sr-only">View project</span>
      </Link>
    </Card>
  )
}

export function FeaturedProjects() {
  return (
    <Section padding="lg" background="muted">
      <Container>
        {/* Section header */}
        <div className="mb-12 flex flex-col items-center text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              A selection of my recent work and side projects.
            </p>
          </div>
          <Button asChild variant="ghost" className="mt-4 sm:mt-0">
            <Link href="/projects">
              View all projects
              <Icon icon={ArrowRight} size="sm" className="ml-2" />
            </Link>
          </Button>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
