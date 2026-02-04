"use client"

import { Shield, Target, Users, Lightbulb } from "lucide-react"
import Image from "next/image"

const founders = [
  {
    name: "Dr. Maria Santos",
    role: "Co-Founder & Executive Director",
    image: "/professional-headshot-1.png",
    quote: "Every Filipino should have the opportunity to contribute to our nation's digital defense.",
  },
  {
    name: "Carlos Reyes",
    role: "Co-Founder & Technical Director",
    image: "/professional-headshot-2.png",
    quote: "Cybersecurity is not just about technology, it's about empowering people to protect what matters.",
  },
  {
    name: "Angela Cruz",
    role: "Co-Founder & Director of Education",
    image: "/professional-headshot-3.png",
    quote: "The best security comes from a community that learns and grows together.",
  },
]

export function CyberAbout() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">About Us</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Bridging the Cybersecurity Gap
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Mission Statement */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-bold text-foreground">Our Mission</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                CyberPH is dedicated to closing the cybersecurity talent gap in the Philippines by nurturing 
                the next generation of security professionals. We believe that everyone deserves access to 
                quality cybersecurity education and opportunities.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Through hands-on training, competitive challenges, and community-driven initiatives, we 
                empower Filipinos to become skilled defenders of digital infrastructure and advocates for 
                a safer online world.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="glass rounded-xl p-6 transition-all duration-300">
                <Target className="h-8 w-8 text-foreground" />
                <h4 className="mt-4 font-semibold text-foreground">Skill Development</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Practical training and real-world scenarios
                </p>
              </div>
              <div className="glass rounded-xl p-6 transition-all duration-300">
                <Users className="h-8 w-8 text-foreground" />
                <h4 className="mt-4 font-semibold text-foreground">Community First</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Collaborative learning environment
                </p>
              </div>
              <div className="glass rounded-xl p-6 transition-all duration-300">
                <Shield className="h-8 w-8 text-foreground" />
                <h4 className="mt-4 font-semibold text-foreground">Ethical Hacking</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Responsible security research
                </p>
              </div>
              <div className="glass rounded-xl p-6 transition-all duration-300">
                <Lightbulb className="h-8 w-8 text-foreground" />
                <h4 className="mt-4 font-semibold text-foreground">Innovation</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Cutting-edge security solutions
                </p>
              </div>
            </div>
          </div>

          {/* Founders Section */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold text-foreground">Our Founders</h3>
            <div className="space-y-4">
              {founders.map((founder) => (
                <div key={founder.name} className="glass rounded-xl p-6 transition-all duration-300 hover:border-border/80">
                  <div className="flex items-start gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-border">
                      <Image
                        src={founder.image || "/placeholder.svg"}
                        alt={founder.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display text-lg font-bold text-foreground">{founder.name}</h4>
                      <p className="text-sm text-muted-foreground">{founder.role}</p>
                      <p className="mt-3 text-sm italic text-muted-foreground">
                        &quot;{founder.quote}&quot;
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-6 rounded-xl border border-border bg-secondary/50 p-6">
              <div>
                <span className="font-display text-2xl font-bold text-foreground">2019</span>
                <p className="text-xs text-muted-foreground">Founded</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <span className="font-display text-2xl font-bold text-foreground">17</span>
                <p className="text-xs text-muted-foreground">Regions</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <span className="font-display text-2xl font-bold text-foreground">100%</span>
                <p className="text-xs text-muted-foreground">Volunteer-Run</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
