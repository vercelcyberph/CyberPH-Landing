"use client"

import Image from "next/image"
import { Github, Linkedin, Users, Code, BookOpen, Megaphone, Palette, Server } from "lucide-react"
import Link from "next/link"

const teams = [
  {
    name: "CTF & Competitions",
    icon: Code,
    description: "Designs and runs CTF challenges, manages competition infrastructure, and trains participants.",
    members: 12,
    lead: "Miguel Torres",
    leadImage: "/professional-headshot-4.png",
  },
  {
    name: "Education & Training",
    icon: BookOpen,
    description: "Develops curriculum, conducts workshops, and creates educational content for the community.",
    members: 15,
    lead: "Sofia Mendoza",
    leadImage: "/professional-headshot-5.png",
  },
  {
    name: "Community & Outreach",
    icon: Megaphone,
    description: "Manages social media, organizes events, and builds partnerships with universities and companies.",
    members: 10,
    lead: "Paolo Garcia",
    leadImage: "/professional-headshot-1.png",
  },
  {
    name: "Research & Development",
    icon: Server,
    description: "Conducts security research, develops open-source tools, and publishes white papers.",
    members: 8,
    lead: "Liza Fernandez",
    leadImage: "/professional-headshot-2.png",
  },
  {
    name: "Design & Media",
    icon: Palette,
    description: "Creates visual content, manages branding, and produces video tutorials and documentation.",
    members: 6,
    lead: "Marco Villanueva",
    leadImage: "/professional-headshot-3.png",
  },
  {
    name: "Operations",
    icon: Users,
    description: "Handles logistics, volunteer coordination, and ensures smooth execution of all programs.",
    members: 8,
    lead: "Nina Santos",
    leadImage: "/professional-headshot-4.png",
  },
]

const partners = [
  { name: "DICT", description: "Department of Information and Communications Technology" },
  { name: "DOST", description: "Department of Science and Technology" },
  { name: "TechHub PH", description: "Technology Startup Accelerator" },
  { name: "CyberSec PH", description: "Cybersecurity Industry Association" },
  { name: "Ateneo", description: "Ateneo de Manila University" },
  { name: "UP Diliman", description: "University of the Philippines" },
  { name: "DLSU", description: "De La Salle University" },
  { name: "UST", description: "University of Santo Tomas" },
]

export function CyberTeam() {
  return (
    <section id="team" className="relative py-24 sm:py-32">
      <div className="circuit-grid absolute inset-0 opacity-50" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Our People</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Teams & Partners
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Meet the dedicated teams and partners who make CyberPH possible
          </p>
        </div>

        {/* Teams Grid */}
        <div className="mb-20">
          <h3 className="mb-8 text-center font-display text-xl font-semibold text-foreground">
            Our Teams
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teams.map((team) => (
              <div key={team.name} className="glass group rounded-xl p-6 transition-all duration-300 hover:border-border/80">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary ring-1 ring-border">
                    <team.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <span className="text-sm text-muted-foreground">{team.members} members</span>
                </div>
                
                <h4 className="mt-4 font-display text-lg font-bold text-foreground">{team.name}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{team.description}</p>
                
                <div className="mt-4 flex items-center gap-3 border-t border-border/50 pt-4">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border">
                    <Image
                      src={team.leadImage || "/placeholder.svg"}
                      alt={team.lead}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{team.lead}</p>
                    <p className="text-xs text-muted-foreground">Team Lead</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partners & Sponsors - Bigger Cards */}
        <div>
          <h3 className="mb-8 text-center font-display text-xl font-semibold text-foreground">
            Our Partners & Sponsors
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="glass group flex flex-col items-center justify-center rounded-xl p-8 text-center transition-all duration-300 hover:border-border/80"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary ring-1 ring-border">
                  <span className="font-display text-lg font-bold text-foreground">
                    {partner.name.charAt(0)}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-foreground">{partner.name}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{partner.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Interested in partnering with CyberPH?{" "}
            <Link href="#membership" className="text-foreground underline hover:text-foreground/80">
              Get in touch
            </Link>
          </p>
        </div>

        {/* Volunteer Stats */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          <div className="glass rounded-xl p-6 text-center">
            <span className="font-display text-4xl font-bold text-foreground">50+</span>
            <p className="mt-2 text-muted-foreground">Active Volunteers</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <span className="font-display text-4xl font-bold text-foreground">10,000+</span>
            <p className="mt-2 text-muted-foreground">Volunteer Hours</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <span className="font-display text-4xl font-bold text-foreground">6</span>
            <p className="mt-2 text-muted-foreground">Specialized Teams</p>
          </div>
        </div>
      </div>
    </section>
  )
}
