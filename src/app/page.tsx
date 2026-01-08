import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Icon, Github, Mail, ArrowRight } from '@/components/icons'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" className="flex flex-col items-center text-center">
        <Container size="lg">
          <Badge variant="secondary" className="mb-4">
            Available for work
          </Badge>
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            James York
          </h1>
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
            Full-stack developer building modern web applications with React, TypeScript, and Next.js.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg">
              View Projects
              <Icon icon={ArrowRight} size="sm" className="ml-2" />
            </Button>
            <Button variant="outline" size="lg">
              <Icon icon={Github} size="sm" className="mr-2" />
              GitHub
            </Button>
          </div>
        </Container>
      </Section>

      {/* Featured Projects */}
      <Section padding="lg" background="muted">
        <Container>
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Project {i}</CardTitle>
                    <Badge>React</Badge>
                  </div>
                  <CardDescription>
                    A brief description of this amazing project and what it does.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">TypeScript</Badge>
                    <Badge variant="outline">Next.js</Badge>
                    <Badge variant="outline">Tailwind</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Contact Section */}
      <Section padding="lg">
        <Container size="md" className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground mb-8">
            Have a project in mind? Let&apos;s talk about it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="your@email.com"
              className="flex-1"
            />
            <Button>
              <Icon icon={Mail} size="sm" className="mr-2" />
              Contact
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  )
}
