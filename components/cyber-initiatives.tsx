"use client"

import { Flag, GraduationCap, FlaskConical, ArrowRight, Shield, Code, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import Link from "next/link"

const initiatives = [
  {
    icon: Flag,
    title: "CTF Competitions",
    description:
      "Capture The Flag competitions that challenge participants with real-world security scenarios. From web exploitation to reverse engineering, test your skills against the best.",
    features: ["Monthly online CTFs", "Annual national championship", "Beginner-friendly categories", "Cash prizes and scholarships"],
    href: "#events",
  },
  {
    icon: GraduationCap,
    title: "Workshops & Bootcamps",
    description:
      "Intensive hands-on training sessions led by industry professionals. Learn practical skills from penetration testing to incident response.",
    features: ["Weekend bootcamps", "Corporate training programs", "University partnerships", "Certification prep courses"],
    href: "#events",
  },
  {
    icon: FlaskConical,
    title: "Community Research",
    description:
      "Collaborative security research initiatives tackling emerging threats. Contribute to open-source tools and publish findings with the community.",
    features: ["Threat intelligence sharing", "Vulnerability research", "Open-source security tools", "Published white papers"],
    href: "#membership",
  },
  {
    icon: Shield,
    title: "Defense Training",
    description:
      "Learn to protect systems and networks from cyber attacks. Understand threat detection, incident response, and security operations center practices.",
    features: ["SOC analyst training", "Incident response drills", "Threat hunting workshops", "Blue team exercises"],
    href: "#events",
  },
  {
    icon: Code,
    title: "Secure Development",
    description:
      "Master secure coding practices and application security. Build software that resists attacks from the ground up.",
    features: ["Secure code review", "DevSecOps practices", "SAST/DAST tools", "Secure SDLC training"],
    href: "#events",
  },
  {
    icon: BookOpen,
    title: "Mentorship Program",
    description:
      "Connect with experienced security professionals who guide your career journey. One-on-one mentoring for aspiring cybersecurity practitioners.",
    features: ["Career guidance", "Technical mentoring", "Portfolio review", "Job placement support"],
    href: "#membership",
  },
]

export function CyberInitiatives() {
  return (
    <section id="initiatives" className="relative py-24 sm:py-32">
      <div className="circuit-grid absolute inset-0 opacity-50" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">What We Do</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Our Programs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Comprehensive initiatives to develop cybersecurity talent in the Philippines
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {initiatives.map((initiative) => (
              <CarouselItem key={initiative.title} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="glass group relative h-full overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:border-border/80">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  
                  <div className="relative flex h-full flex-col">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary ring-1 ring-border">
                      <initiative.icon className="h-7 w-7 text-foreground" />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                      {initiative.title}
                    </h3>

                    <p className="mt-4 flex-grow text-muted-foreground">
                      {initiative.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {initiative.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                          <div className="h-1.5 w-1.5 rounded-full bg-foreground/50" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button variant="ghost" asChild className="mt-8 w-fit p-0 text-foreground hover:text-foreground/80 hover:bg-transparent">
                      <Link href={initiative.href} className="flex items-center gap-2">
                        Learn more
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex items-center justify-center gap-4">
            <CarouselPrevious className="static translate-y-0 border-border bg-secondary hover:bg-secondary/80" />
            <CarouselNext className="static translate-y-0 border-border bg-secondary hover:bg-secondary/80" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
