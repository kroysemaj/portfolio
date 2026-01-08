import { Card, CardContent } from '@/components/ui/card'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Icon, Github, Code, GitBranch, Star } from '@/components/icons'

// Stats - these would ideally be fetched from GitHub API
const stats = [
  {
    label: 'GitHub Repositories',
    value: '50+',
    icon: Github,
    description: 'Public projects',
  },
  {
    label: 'Contributions',
    value: '1,200+',
    icon: GitBranch,
    description: 'Last year',
  },
  {
    label: 'Stars Earned',
    value: '500+',
    icon: Star,
    description: 'Across projects',
  },
  {
    label: 'Lines of Code',
    value: '100K+',
    icon: Code,
    description: 'And counting',
  },
]

function StatCard({
  stat,
}: {
  stat: (typeof stats)[0]
}) {
  return (
    <Card className="text-center">
      <CardContent className="pt-6">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Icon icon={stat.icon} size="lg" className="text-primary" />
        </div>
        <div className="text-3xl font-bold text-foreground">{stat.value}</div>
        <div className="mt-1 text-sm font-medium text-foreground">
          {stat.label}
        </div>
        <div className="text-xs text-muted-foreground">{stat.description}</div>
      </CardContent>
    </Card>
  )
}

export function SocialProof() {
  return (
    <Section padding="lg" background="muted">
      <Container>
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            By the Numbers
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            A snapshot of my development journey and contributions.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        {/* Optional: Testimonial placeholder */}
        <div className="mt-12 rounded-xl border border-border bg-card p-8 text-center">
          <blockquote className="text-lg italic text-muted-foreground">
            &ldquo;James is an exceptional developer who consistently delivers
            high-quality work. His attention to detail and problem-solving
            skills are outstanding.&rdquo;
          </blockquote>
          <div className="mt-4">
            <div className="font-semibold text-foreground">
              — Testimonial Placeholder
            </div>
            <div className="text-sm text-muted-foreground">
              Position, Company
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
