import { SmoothScroll } from "@/components/smooth-scroll"
import { CyberNavbar } from "@/components/cyber-navbar"
import { CyberHero } from "@/components/cyber-hero"
import { CyberAbout } from "@/components/cyber-about"
import { CyberInitiatives } from "@/components/cyber-initiatives"
import { CyberEvents } from "@/components/cyber-events"
import { CyberTeam } from "@/components/cyber-team"
import { CyberMembership } from "@/components/cyber-membership"
import { CyberFooter } from "@/components/cyber-footer"

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background">
        <CyberNavbar />
        <CyberHero />
        <CyberAbout />
        <CyberInitiatives />
        <CyberEvents />
        <CyberTeam />
        <CyberMembership />
        <CyberFooter />
      </main>
    </SmoothScroll>
  )
}
