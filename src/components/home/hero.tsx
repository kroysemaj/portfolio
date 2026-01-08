import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Icon, ArrowRight, Github, Linkedin } from '@/components/icons'

export function Hero() {
  return (
    <Section padding="none" className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(0,0,0,0))]" />

      <Container size="lg" className="py-20 sm:py-28 lg:py-36">
        <div className="flex flex-col items-center text-center">
          {/* Status badge */}
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-1.5 text-sm font-medium"
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Available for new opportunities
          </Badge>

          {/* Main headline */}
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-primary">James York</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl lg:text-2xl">
            Full-stack developer crafting modern web experiences with{' '}
            <span className="font-medium text-foreground">React</span>,{' '}
            <span className="font-medium text-foreground">TypeScript</span>, and{' '}
            <span className="font-medium text-foreground">Next.js</span>.
          </p>

          {/* Description */}
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            I build performant, accessible, and beautifully designed applications
            that solve real problems and deliver exceptional user experiences.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="h-12 px-8">
              <Link href="/projects">
                View My Work
                <Icon icon={ArrowRight} size="sm" className="ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8">
              <Link href="/cv">
                Download CV
              </Link>
            </Button>
          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="GitHub"
            >
              <Icon icon={Github} size="lg" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Icon icon={Linkedin} size="lg" />
            </a>
          </div>
        </div>
      </Container>
    </Section>
  )
}
