"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Lock, Terminal } from "lucide-react"
import Link from "next/link"

export function CyberHero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Animated circuit grid background */}
      <div className="circuit-grid absolute inset-0" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Floating cyber elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
          <Shield className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">Non-Profit Cybersecurity Organization</span>
        </div>

        <h1 className="mt-8 max-w-4xl text-balance text-center font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Empowering the Next Generation of{" "}
          <span className="text-primary">Cyber Defenders</span>{" "}
          in the Philippines
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-center text-lg text-muted-foreground sm:text-xl">
          Building a resilient cybersecurity community through education, competitions, and collaborative research. 
          Together, we secure the digital future.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button size="lg" asChild className="cyber-glow group">
            <Link href="#membership">
              Join the Movement
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#initiatives">
              Explore Initiatives
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid w-full max-w-3xl grid-cols-3 gap-8 border-t border-border/50 pt-10">
          <div className="flex flex-col items-center">
            <span className="font-display text-3xl font-bold text-primary sm:text-4xl">500+</span>
            <span className="mt-1 text-sm text-muted-foreground">Members</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display text-3xl font-bold text-primary sm:text-4xl">50+</span>
            <span className="mt-1 text-sm text-muted-foreground">Events Hosted</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display text-3xl font-bold text-primary sm:text-4xl">20+</span>
            <span className="mt-1 text-sm text-muted-foreground">Partner Orgs</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground">Scroll to explore</span>
            <div className="h-10 w-6 rounded-full border border-border p-1">
              <div className="h-2 w-1 animate-bounce rounded-full bg-primary mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
