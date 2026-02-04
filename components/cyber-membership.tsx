"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { CheckCircle2, ArrowRight, UserPlus, Loader2, Shield } from "lucide-react"
import Link from "next/link"

const benefits = [
  "Access to exclusive training materials and resources",
  "Participation in member-only CTF challenges",
  "Networking opportunities with industry professionals",
  "Mentorship from experienced cybersecurity practitioners",
  "Early access to events and priority registration",
  "Certificate of membership and volunteer recognition",
]

const faqs = [
  {
    question: "Who can join CyberPH?",
    answer:
      "CyberPH is open to anyone interested in cybersecurity, regardless of experience level. We welcome students, professionals, career changers, and enthusiasts. Our programs are designed to accommodate beginners while also challenging experienced practitioners.",
  },
  {
    question: "Is there a membership fee?",
    answer:
      "No, CyberPH membership is completely free. As a non-profit organization, we believe in removing barriers to cybersecurity education. Some advanced workshops or certification programs may have nominal fees to cover materials and instructor costs.",
  },
  {
    question: "What commitment is required?",
    answer:
      "There is no minimum time commitment required for general membership. However, if you join as an active volunteer or chapter leader, we ask for at least 5-10 hours per month to support our programs and community initiatives.",
  },
  {
    question: "How do I participate in CTF competitions?",
    answer:
      "Once you become a member, you'll receive notifications about upcoming CTF events. Registration is typically first-come-first-served, with some competitions having team formation periods. We also offer beginner-friendly CTFs to help newcomers get started.",
  },
  {
    question: "Can organizations partner with CyberPH?",
    answer:
      "Absolutely! We actively seek partnerships with companies, universities, and government agencies. Partners can sponsor events, provide training resources, offer internships, or collaborate on research initiatives. Contact us to discuss partnership opportunities.",
  },
  {
    question: "Are there opportunities for career advancement?",
    answer:
      "Yes! Many of our members have secured cybersecurity positions through connections made at CyberPH events. We regularly share job postings from our partner organizations and provide career guidance through our mentorship program.",
  },
]

function MembershipForm({ onSuccess }: { onSuccess: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            name="firstName"
            placeholder="Juan"
            required
            className="bg-secondary/50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            name="lastName"
            placeholder="Dela Cruz"
            required
            className="bg-secondary/50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="juan@example.com"
          required
          className="bg-secondary/50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+63 912 345 6789"
          className="bg-secondary/50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="experience">Experience Level</Label>
        <Select name="experience" required>
          <SelectTrigger className="w-full bg-secondary/50">
            <SelectValue placeholder="Select your experience level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="beginner">Beginner - New to cybersecurity</SelectItem>
            <SelectItem value="intermediate">Intermediate - Some experience</SelectItem>
            <SelectItem value="advanced">Advanced - Professional experience</SelectItem>
            <SelectItem value="expert">Expert - Industry veteran</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="affiliation">Current Affiliation</Label>
        <Input
          id="affiliation"
          name="affiliation"
          placeholder="Company, University, or Organization"
          className="bg-secondary/50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="interests">Areas of Interest</Label>
        <Select name="interests" required>
          <SelectTrigger className="w-full bg-secondary/50">
            <SelectValue placeholder="Select your primary interest" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ctf">CTF Competitions</SelectItem>
            <SelectItem value="pentesting">Penetration Testing</SelectItem>
            <SelectItem value="dfir">Digital Forensics & Incident Response</SelectItem>
            <SelectItem value="malware">Malware Analysis</SelectItem>
            <SelectItem value="cloud">Cloud Security</SelectItem>
            <SelectItem value="appsec">Application Security</SelectItem>
            <SelectItem value="network">Network Security</SelectItem>
            <SelectItem value="research">Security Research</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="reason">Why do you want to join CyberPH?</Label>
        <Textarea
          id="reason"
          name="reason"
          placeholder="Tell us about your goals and what you hope to achieve as a member..."
          rows={3}
          required
          className="bg-secondary/50 resize-none"
        />
      </div>

      <div className="pt-2">
        <Button 
          type="submit" 
          size="lg" 
          className="w-full group" 
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Application
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </Button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Applications are reviewed within 48 hours
      </p>
    </form>
  )
}

export function CyberMembership() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSuccess = () => {
    setIsSubmitted(true)
  }

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (!open) {
      // Reset form state when dialog closes
      setTimeout(() => setIsSubmitted(false), 300)
    }
  }

  return (
    <section id="membership" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Get Involved</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Membership & FAQ
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Apply for Membership Card */}
          <div className="glass cyber-glow rounded-2xl p-8 lg:p-10">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary ring-1 ring-border">
                <UserPlus className="h-7 w-7 text-foreground" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground">Join CyberPH</h3>
                <p className="text-muted-foreground">Become a member today</p>
              </div>
            </div>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              Join a community of passionate cybersecurity enthusiasts, learn from industry experts, 
              and contribute to building a more secure digital Philippines.
            </p>

            {/* Benefits list */}
            <div className="mt-8">
              <h4 className="font-semibold text-foreground">Member Benefits</h4>
              <ul className="mt-4 space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Apply Button that opens Modal */}
            <Dialog open={isOpen} onOpenChange={handleOpenChange}>
              <DialogTrigger asChild>
                <Button size="lg" className="mt-8 w-full group">
                  Apply for Membership
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                {isSubmitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                      <CheckCircle2 className="h-8 w-8 text-foreground" />
                    </div>
                    <h4 className="mt-4 font-display text-xl font-bold text-foreground">Application Submitted!</h4>
                    <p className="mt-2 text-muted-foreground">
                      Thank you for applying to CyberPH. We will review your application and get back to you within 48 hours.
                    </p>
                    <Button 
                      variant="outline" 
                      className="mt-6 bg-transparent"
                      onClick={() => setIsOpen(false)}
                    >
                      Close
                    </Button>
                  </div>
                ) : (
                  <>
                    <DialogHeader>
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-secondary ring-1 ring-border">
                        <Shield className="h-6 w-6 text-foreground" />
                      </div>
                      <DialogTitle className="text-center font-display text-xl">
                        Apply for Membership
                      </DialogTitle>
                      <DialogDescription className="text-center">
                        Fill out the form below to join the CyberPH community.
                      </DialogDescription>
                    </DialogHeader>
                    <MembershipForm onSuccess={handleSuccess} />
                  </>
                )}
              </DialogContent>
            </Dialog>
          </div>

          {/* FAQ Accordion */}
          <div>
            <h3 className="mb-6 font-display text-xl font-bold text-foreground">
              Frequently Asked Questions
            </h3>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass rounded-xl border-0 px-6"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:text-muted-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <p className="mt-8 text-muted-foreground">
              Have more questions?{" "}
              <Link href="mailto:hello@cyberph.org" className="text-foreground hover:underline">
                Contact us directly
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
