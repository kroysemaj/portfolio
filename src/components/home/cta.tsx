import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Icon, Mail, ArrowRight } from '@/components/icons'

export function CTA() {
  return (
    <Section padding="xl">
      <Container size="md">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Background pattern */}
          <div className="absolute inset-0 -z-10 opacity-10">
            <svg
              className="h-full w-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="grid"
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 32V0h32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-primary-foreground/80">
            Have a project in mind? I&apos;m currently available for freelance
            work and exciting opportunities.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="h-12 px-8"
            >
              <Link href="/contact">
                <Icon icon={Mail} size="sm" className="mr-2" />
                Get in Touch
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-12 px-8 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link href="/cv">
                View My CV
                <Icon icon={ArrowRight} size="sm" className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
