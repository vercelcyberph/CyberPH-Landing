"use client"

import Link from "next/link"
import { Shield, Github, Linkedin, Twitter, Mail } from "lucide-react"

const footerLinks = {
  organization: [
    { label: "About Us", href: "#about" },
    { label: "Our Team", href: "#team" },
    { label: "Partners", href: "#team" },
    { label: "Contact", href: "mailto:hello@cyberph.org" },
  ],
  programs: [
    { label: "CTF Competitions", href: "#initiatives" },
    { label: "Workshops", href: "#initiatives" },
    { label: "Research", href: "#initiatives" },
    { label: "Events", href: "#events" },
  ],
  resources: [
    { label: "Learning Path", href: "#" },
    { label: "Blog", href: "#" },
    { label: "CTF Write-ups", href: "#" },
    { label: "Open Source", href: "#" },
  ],
  community: [
    { label: "Join Us", href: "#membership" },
    { label: "Volunteer", href: "#membership" },
    { label: "Discord", href: "#" },
    { label: "Newsletter", href: "#" },
  ],
}

const socialLinks = [
  { icon: Github, href: "https://github.com/cyberph", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/company/cyberph", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/cyberph", label: "Twitter" },
  { icon: Mail, href: "mailto:hello@cyberph.org", label: "Email" },
]

export function CyberFooter() {
  return (
    <footer className="relative border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-display text-2xl font-bold text-foreground">CyberPH</span>
            </Link>
            <p className="mt-4 max-w-xs text-muted-foreground">
              Empowering the next generation of cyber defenders in the Philippines through education, 
              community, and innovation.
            </p>
            
            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/50 text-muted-foreground transition-all hover:border-primary hover:text-primary"
                >
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-4">
            <div>
              <h4 className="font-semibold text-foreground">Organization</h4>
              <ul className="mt-4 space-y-3">
                {footerLinks.organization.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Programs</h4>
              <ul className="mt-4 space-y-3">
                {footerLinks.programs.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Resources</h4>
              <ul className="mt-4 space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Community</h4>
              <ul className="mt-4 space-y-3">
                {footerLinks.community.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CyberPH. All rights reserved.
          </p>
          
          {/* Secure by CyberPH Badge */}
          <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Secure by CyberPH</span>
          </div>
          
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
