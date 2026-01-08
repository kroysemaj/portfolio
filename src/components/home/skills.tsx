import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'

// Skills organized by category
const skillCategories = [
  {
    name: 'Frontend',
    skills: [
      { name: 'React', level: 'expert' },
      { name: 'Next.js', level: 'expert' },
      { name: 'TypeScript', level: 'expert' },
      { name: 'Tailwind CSS', level: 'expert' },
      { name: 'HTML/CSS', level: 'expert' },
      { name: 'JavaScript', level: 'expert' },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', level: 'advanced' },
      { name: 'Python', level: 'intermediate' },
      { name: 'PostgreSQL', level: 'advanced' },
      { name: 'REST APIs', level: 'expert' },
      { name: 'GraphQL', level: 'intermediate' },
      { name: 'Prisma', level: 'advanced' },
    ],
  },
  {
    name: 'Tools & Platforms',
    skills: [
      { name: 'Git', level: 'expert' },
      { name: 'Docker', level: 'intermediate' },
      { name: 'Vercel', level: 'advanced' },
      { name: 'AWS', level: 'intermediate' },
      { name: 'CI/CD', level: 'advanced' },
      { name: 'Linux', level: 'intermediate' },
    ],
  },
]

// All skills for the animated bar
const allSkills = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Python',
  'Tailwind CSS', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs', 'Git',
  'Docker', 'AWS', 'Vercel', 'Prisma', 'Redux', 'Testing', 'CI/CD', 'Figma',
]

function SkillPill({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/5">
      {name}
    </span>
  )
}

function SkillCategory({
  category,
}: {
  category: (typeof skillCategories)[0]
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <SkillPill key={skill.name} name={skill.name} />
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <Section padding="lg">
      <Container>
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Skills & Technologies
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            The tools and technologies I use to bring ideas to life.
          </p>
        </div>

        {/* Animated skills marquee */}
        <div className="relative mb-12 overflow-hidden">
          <div className="absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-background to-transparent" />
          <div className="absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-background to-transparent" />
          <div className="flex animate-marquee gap-4">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="inline-flex shrink-0 items-center rounded-full bg-muted px-4 py-2 text-sm font-medium text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Skill categories grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {skillCategories.map((category) => (
            <SkillCategory key={category.name} category={category} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
