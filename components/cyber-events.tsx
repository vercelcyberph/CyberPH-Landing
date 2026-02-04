"use client"

import { useState } from "react"
import Image from "next/image"
import { Calendar, MapPin, Users, ExternalLink, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

const events = [
  {
    title: "CyberPH CTF 2026 - National Championship",
    type: "Competition",
    status: "upcoming",
    date: "March 15-16, 2026",
    location: "Manila + Online",
    attendees: "500+ expected",
    description: "Our flagship annual CTF competition bringing together the best security talent from across the Philippines.",
    registrationOpen: true,
    image: "/events/ctf-championship.jpg",
  },
  {
    title: "Web Application Security Bootcamp",
    type: "Workshop",
    status: "upcoming",
    date: "February 22-23, 2026",
    location: "Online (Zoom)",
    attendees: "100 slots",
    description: "Two-day intensive bootcamp covering OWASP Top 10, secure coding practices, and hands-on exploitation techniques.",
    registrationOpen: true,
    image: "/events/web-security.jpg",
  },
  {
    title: "Threat Intelligence Webinar Series",
    type: "Webinar",
    status: "upcoming",
    date: "February 8, 2026",
    location: "Online (YouTube Live)",
    attendees: "Open to all",
    description: "Monthly webinar series featuring industry experts discussing the latest threats and defense strategies.",
    registrationOpen: true,
    image: "/events/threat-intel.jpg",
  },
  {
    title: "University Campus Tour - Visayas",
    type: "Outreach",
    status: "upcoming",
    date: "March 1-5, 2026",
    location: "Cebu, Iloilo, Bacolod",
    attendees: "1000+ students",
    description: "Educational roadshow visiting universities to introduce cybersecurity careers and CyberPH programs.",
    registrationOpen: false,
    image: "/events/campus-tour.jpg",
  },
  {
    title: "Red Team vs Blue Team Exercise",
    type: "Exercise",
    status: "upcoming",
    date: "April 10-12, 2026",
    location: "BGC, Taguig",
    attendees: "50 participants",
    description: "Immersive attack and defense simulation where teams compete in a realistic enterprise environment.",
    registrationOpen: true,
    image: "/events/red-blue-team.jpg",
  },
  {
    title: "CyberPH CTF 2025 Finals",
    type: "Competition",
    status: "past",
    date: "November 18-19, 2025",
    location: "Makati City",
    attendees: "450 participants",
    description: "The 2025 national championship saw record participation with teams competing across multiple categories.",
    registrationOpen: false,
    image: "/events/ctf-2025.jpg",
  },
  {
    title: "Cloud Security Masterclass",
    type: "Workshop",
    status: "past",
    date: "October 14, 2025",
    location: "Online (Zoom)",
    attendees: "120 attended",
    description: "Comprehensive workshop on AWS, Azure, and GCP security best practices led by cloud security architects.",
    registrationOpen: false,
    image: "/events/cloud-security.jpg",
  },
  {
    title: "Incident Response Simulation",
    type: "Exercise",
    status: "past",
    date: "September 5-6, 2025",
    location: "Ortigas, Pasig",
    attendees: "60 participants",
    description: "Live incident response exercise simulating a major breach scenario with real-time threat hunting.",
    registrationOpen: false,
    image: "/events/incident-response.jpg",
  },
]

type FilterType = "all" | "upcoming" | "past"

export function CyberEvents() {
  const [filter, setFilter] = useState<FilterType>("all")

  const filteredEvents = events.filter((event) => {
    if (filter === "all") return true
    return event.status === filter
  })

  return (
    <section id="events" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Calendar</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Events & Activities
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Join our events and take the next step in your cybersecurity journey
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-10 flex items-center justify-center gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
            className={filter !== "all" ? "bg-transparent" : ""}
          >
            All Events
          </Button>
          <Button
            variant={filter === "upcoming" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("upcoming")}
            className={filter !== "upcoming" ? "bg-transparent" : ""}
          >
            Upcoming
          </Button>
          <Button
            variant={filter === "past" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("past")}
            className={filter !== "past" ? "bg-transparent" : ""}
          >
            Past Events
          </Button>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {filteredEvents.map((event) => (
              <CarouselItem key={event.title} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="glass group relative h-full overflow-hidden rounded-2xl transition-all duration-300 hover:border-border/80">
                  {/* Event Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                    
                    {/* Badges overlaid on image */}
                    <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="border-white/20 bg-background/60 text-foreground backdrop-blur-sm">
                        {event.type}
                      </Badge>
                      {event.status === "upcoming" && event.registrationOpen && (
                        <Badge className="bg-white/90 text-background hover:bg-white">
                          Open
                        </Badge>
                      )}
                      {event.status === "past" && (
                        <Badge variant="outline" className="border-white/20 bg-background/60 text-muted-foreground backdrop-blur-sm">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Completed
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-foreground line-clamp-2">
                      {event.title}
                    </h3>
                    
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{event.description}</p>

                    <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-foreground/50" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-foreground/50" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="h-4 w-4 text-foreground/50" />
                        {event.attendees}
                      </div>
                    </div>

                    <div className="mt-5">
                      {event.status === "upcoming" ? (
                        event.registrationOpen ? (
                          <Button className="w-full" size="sm">
                            Register Now
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </Button>
                        ) : (
                          <Button variant="outline" className="w-full bg-transparent" size="sm" disabled>
                            Coming Soon
                          </Button>
                        )
                      ) : (
                        <Button variant="outline" className="w-full bg-transparent" size="sm">
                          View Recap
                        </Button>
                      )}
                    </div>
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

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="bg-transparent">
            View Full Calendar
          </Button>
        </div>
      </div>
    </section>
  )
}
