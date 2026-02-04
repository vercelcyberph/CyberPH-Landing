"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
import { Eye } from "lucide-react"

import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Shield,
  Search,
  Download,
  Pencil,
  CheckCircle,
  XCircle,
  Clock,
  ArrowLeft,
  Users,
  UserCheck,
  UserX,
  Filter,
  LogOut,
  FileSpreadsheet,
} from "lucide-react"

type InterviewStatus = "pending" | "scheduled" | "passed" | "failed" | "skipped"
type ApplicationStatus = "new" | "round1" | "round2" | "accepted" | "rejected"

interface Applicant {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  experience: string
  affiliation: string
  interests: string
  reason: string
  appliedAt: string
  status: ApplicationStatus
  round1: InterviewStatus
  round1Date?: string
  round1Notes?: string
  round2: InterviewStatus
  round2Date?: string
  round2Notes?: string
}

// Mock data for demonstration
const mockApplicants: Applicant[] = [
  {
    id: "1",
    firstName: "Juan",
    lastName: "Dela Cruz",
    email: "juan@example.com",
    phone: "+63 912 345 6789",
    experience: "intermediate",
    affiliation: "University of the Philippines",
    interests: "pentesting",
    reason: "I want to learn more about ethical hacking and contribute to the community.",
    appliedAt: "2026-01-15",
    status: "round2",
    round1: "passed",
    round1Date: "2026-01-20",
    round1Notes: "Strong technical background, good communication skills.",
    round2: "scheduled",
    round2Date: "2026-02-10",
  },
  {
    id: "2",
    firstName: "Maria",
    lastName: "Santos",
    email: "maria@example.com",
    phone: "+63 917 123 4567",
    experience: "beginner",
    affiliation: "Ateneo de Manila University",
    interests: "ctf",
    reason: "Excited to participate in CTF competitions and learn from experienced members.",
    appliedAt: "2026-01-18",
    status: "round1",
    round1: "scheduled",
    round1Date: "2026-02-05",
    round2: "pending",
  },
  {
    id: "3",
    firstName: "Pedro",
    lastName: "Reyes",
    email: "pedro@example.com",
    phone: "+63 918 765 4321",
    experience: "advanced",
    affiliation: "Accenture Philippines",
    interests: "dfir",
    reason: "Looking to expand my network and mentor aspiring security professionals.",
    appliedAt: "2026-01-10",
    status: "accepted",
    round1: "passed",
    round1Date: "2026-01-15",
    round1Notes: "Excellent experience, already working in the field.",
    round2: "passed",
    round2Date: "2026-01-22",
    round2Notes: "Great cultural fit, approved for membership.",
  },
  {
    id: "4",
    firstName: "Ana",
    lastName: "Garcia",
    email: "ana@example.com",
    phone: "+63 919 888 7777",
    experience: "beginner",
    affiliation: "De La Salle University",
    interests: "cloud",
    reason: "Want to transition into cybersecurity from software development.",
    appliedAt: "2026-01-20",
    status: "new",
    round1: "pending",
    round2: "pending",
  },
  {
    id: "5",
    firstName: "Carlos",
    lastName: "Mendoza",
    email: "carlos@example.com",
    phone: "+63 920 111 2222",
    experience: "intermediate",
    affiliation: "Globe Telecom",
    interests: "network",
    reason: "Interested in network security and want to join the community.",
    appliedAt: "2026-01-12",
    status: "rejected",
    round1: "passed",
    round1Date: "2026-01-17",
    round1Notes: "Good technical skills.",
    round2: "failed",
    round2Date: "2026-01-25",
    round2Notes: "Did not show up for the interview.",
  },
  {
    id: "6",
    firstName: "Isabella",
    lastName: "Tan",
    email: "isabella@example.com",
    phone: "+63 921 333 4444",
    experience: "expert",
    affiliation: "Trend Micro",
    interests: "malware",
    reason: "Want to give back to the community and share my knowledge.",
    appliedAt: "2026-01-22",
    status: "round1",
    round1: "passed",
    round1Date: "2026-01-28",
    round1Notes: "Very experienced, would be a great mentor.",
    round2: "pending",
  },
  {
    id: "7",
    firstName: "Miguel",
    lastName: "Flores",
    email: "miguel@example.com",
    phone: "+63 922 555 6666",
    experience: "beginner",
    affiliation: "Polytechnic University of the Philippines",
    interests: "appsec",
    reason: "Starting my journey in cybersecurity and want to learn from the best.",
    appliedAt: "2026-01-25",
    status: "new",
    round1: "pending",
    round2: "pending",
  },
  {
    id: "8",
    firstName: "Sofia",
    lastName: "Lim",
    email: "sofia@example.com",
    phone: "+63 923 777 8888",
    experience: "intermediate",
    affiliation: "PLDT",
    interests: "research",
    reason: "Passionate about security research and open source contributions.",
    appliedAt: "2026-01-28",
    status: "new",
    round1: "pending",
    round2: "pending",
  },
]

const experienceLabels: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
}

const interestLabels: Record<string, string> = {
  ctf: "CTF Competitions",
  pentesting: "Penetration Testing",
  dfir: "Digital Forensics & IR",
  malware: "Malware Analysis",
  cloud: "Cloud Security",
  appsec: "Application Security",
  network: "Network Security",
  research: "Security Research",
}

function getStatusBadge(status: ApplicationStatus) {
  switch (status) {
    case "new":
      return <Badge variant="outline" className="bg-transparent">New</Badge>
    case "round1":
      return <Badge className="bg-white/10 text-foreground">Round 1</Badge>
    case "round2":
      return <Badge className="bg-white/20 text-foreground">Round 2</Badge>
    case "accepted":
      return <Badge className="bg-white/30 text-foreground">Accepted</Badge>
    case "rejected":
      return <Badge variant="secondary">Rejected</Badge>
    default:
      return <Badge variant="outline" className="bg-transparent">Unknown</Badge>
  }
}

function getInterviewBadge(status: InterviewStatus) {
  switch (status) {
    case "pending":
      return (
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          Pending
        </span>
      )
    case "scheduled":
      return (
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <Clock className="h-3.5 w-3.5" />
          Scheduled
        </span>
      )
    case "passed":
      return (
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <CheckCircle className="h-3.5 w-3.5" />
          Passed
        </span>
      )
    case "failed":
      return (
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <XCircle className="h-3.5 w-3.5" />
          Failed
        </span>
      )
    case "skipped":
      return (
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <span className="h-3.5 w-3.5 text-center">-</span>
          Skipped
        </span>
      )
    default:
      return <span className="text-muted-foreground">-</span>
  }
}

function EditApplicantDialog({ 
  applicant, 
  onSave 
}: { 
  applicant: Applicant
  onSave: (updated: Applicant) => void 
}) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    firstName: applicant.firstName,
    lastName: applicant.lastName,
    email: applicant.email,
    phone: applicant.phone,
    experience: applicant.experience,
    affiliation: applicant.affiliation,
    interests: applicant.interests,
    reason: applicant.reason,
  })

  const handleSave = () => {
    onSave({
      ...applicant,
      ...formData,
    })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Pencil className="h-4 w-4" />
          <span className="sr-only">Edit applicant</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Edit Applicant</DialogTitle>
          <DialogDescription>
            Update applicant information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="edit-firstName">First Name</Label>
              <Input
                id="edit-firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-lastName">Last Name</Label>
              <Input
                id="edit-lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-email">Email</Label>
            <Input
              id="edit-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-phone">Phone</Label>
            <Input
              id="edit-phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-experience">Experience Level</Label>
            <Select
              value={formData.experience}
              onValueChange={(value) => setFormData({ ...formData, experience: value })}
            >
              <SelectTrigger id="edit-experience">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
                <SelectItem value="expert">Expert</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-affiliation">Affiliation</Label>
            <Input
              id="edit-affiliation"
              value={formData.affiliation}
              onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-interests">Area of Interest</Label>
            <Select
              value={formData.interests}
              onValueChange={(value) => setFormData({ ...formData, interests: value })}
            >
              <SelectTrigger id="edit-interests">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ctf">CTF Competitions</SelectItem>
                <SelectItem value="pentesting">Penetration Testing</SelectItem>
                <SelectItem value="dfir">Digital Forensics & IR</SelectItem>
                <SelectItem value="malware">Malware Analysis</SelectItem>
                <SelectItem value="cloud">Cloud Security</SelectItem>
                <SelectItem value="appsec">Application Security</SelectItem>
                <SelectItem value="network">Network Security</SelectItem>
                <SelectItem value="research">Security Research</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-reason">Reason for Joining</Label>
            <Textarea
              id="edit-reason"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              rows={3}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" className="bg-transparent" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default function AdminManagePage() {
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants)

  const updateRound1Status = (id: string, status: InterviewStatus) => {
    setApplicants((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const updated = { ...a, round1: status }
          // Auto-update application status based on round progress
          if (status === "passed" && a.status === "new") {
            updated.status = "round1"
          }
          if (status === "failed") {
            updated.status = "rejected"
          }
          return updated
        }
        return a
      })
    )
  }

  const updateRound2Status = (id: string, status: InterviewStatus) => {
    setApplicants((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const updated = { ...a, round2: status }
          // Auto-update application status based on round progress
          if (status === "scheduled" && a.round1 === "passed") {
            updated.status = "round2"
          }
          if (status === "passed") {
            updated.status = "accepted"
          }
          if (status === "failed") {
            updated.status = "rejected"
          }
          return updated
        }
        return a
      })
    )
  }

  const updateApplicant = (updated: Applicant) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === updated.id ? updated : a))
    )
  }

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [round1Filter, setRound1Filter] = useState<string>("all")
  const [round2Filter, setRound2Filter] = useState<string>("all")

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      const matchesSearch =
        searchQuery === "" ||
        `${applicant.firstName} ${applicant.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        applicant.email.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = statusFilter === "all" || applicant.status === statusFilter
      const matchesRound1 = round1Filter === "all" || applicant.round1 === round1Filter
      const matchesRound2 = round2Filter === "all" || applicant.round2 === round2Filter

      return matchesSearch && matchesStatus && matchesRound1 && matchesRound2
    })
  }, [applicants, searchQuery, statusFilter, round1Filter, round2Filter])

  const stats = useMemo(() => {
    return {
      total: applicants.length,
      accepted: applicants.filter((a) => a.status === "accepted").length,
      rejected: applicants.filter((a) => a.status === "rejected").length,
      inProgress: applicants.filter((a) => ["new", "round1", "round2"].includes(a.status)).length,
    }
  }, [applicants])

  const getExportData = () => {
    const headers = [
      "ID",
      "First Name",
      "Last Name",
      "Email",
      "Phone",
      "Experience",
      "Affiliation",
      "Area of Interest",
      "Reason",
      "Applied At",
      "Status",
      "Round 1 Status",
      "Round 1 Date",
      "Round 1 Notes",
      "Round 2 Status",
      "Round 2 Date",
      "Round 2 Notes",
    ]

    const rows = filteredApplicants.map((a) => [
      a.id,
      a.firstName,
      a.lastName,
      a.email,
      a.phone,
      experienceLabels[a.experience],
      a.affiliation,
      interestLabels[a.interests],
      a.reason,
      a.appliedAt,
      a.status,
      a.round1,
      a.round1Date || "",
      a.round1Notes || "",
      a.round2,
      a.round2Date || "",
      a.round2Notes || "",
    ])

    return { headers, rows }
  }

  const exportToCSV = () => {
    const { headers, rows } = getExportData()
    const csvRows = rows.map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    )
    const csvContent = [headers.join(","), ...csvRows].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", `cyberph-applicants-${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const exportToGoogleSheets = async () => {
    const { headers, rows } = getExportData()
    
    // Create tab-separated values for Google Sheets clipboard paste
    const tsvContent = [
      headers.join("\t"),
      ...rows.map((row) => row.map((cell) => String(cell).replace(/\t/g, " ")).join("\t")),
    ].join("\n")

    try {
      // Try using the Clipboard API with user gesture
      await navigator.clipboard.writeText(tsvContent)
      
      // Open Google Sheets in a new tab
      const sheetsUrl = "https://docs.google.com/spreadsheets/create"
      window.open(sheetsUrl, "_blank")
      
      alert("Data copied to clipboard! A new Google Sheet will open. Press Ctrl+V (or Cmd+V) to paste the data.")
    } catch {
      // Fallback: Use execCommand for older browsers or restricted environments
      const textArea = document.createElement("textarea")
      textArea.value = tsvContent
      textArea.style.position = "fixed"
      textArea.style.left = "-999999px"
      textArea.style.top = "-999999px"
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      
      try {
        document.execCommand("copy")
        document.body.removeChild(textArea)
        
        const sheetsUrl = "https://docs.google.com/spreadsheets/create"
        window.open(sheetsUrl, "_blank")
        
        alert("Data copied to clipboard! A new Google Sheet will open. Press Ctrl+V (or Cmd+V) to paste the data.")
      } catch {
        document.body.removeChild(textArea)
        // Last fallback: download CSV with instructions
        exportToCSV()
        alert("Could not copy to clipboard. A CSV file has been downloaded. You can import it to Google Sheets via File > Import.")
      }
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground">
                <Shield className="h-5 w-5 text-background" />
              </div>
              <span className="font-display text-lg font-bold text-foreground">CyberPH</span>
            </Link>
            <span className="hidden text-muted-foreground sm:inline">/</span>
            <span className="hidden text-sm text-muted-foreground sm:inline">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Site
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Applicant Management</h1>
          <p className="mt-2 text-muted-foreground">
            Review and manage membership applications
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Users className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Applicants</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Clock className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.inProgress}</p>
                <p className="text-sm text-muted-foreground">In Progress</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <UserCheck className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.accepted}</p>
                <p className="text-sm text-muted-foreground">Accepted</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <UserX className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.rejected}</p>
                <p className="text-sm text-muted-foreground">Rejected</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="round1">Round 1</SelectItem>
                  <SelectItem value="round2">Round 2</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select value={round1Filter} onValueChange={setRound1Filter}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Round 1" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Round 1</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="passed">Passed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={round2Filter} onValueChange={setRound2Filter}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Round 2" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Round 2</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="passed">Passed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
<Button onClick={exportToCSV} variant="outline" className="gap-2 bg-transparent">
  <Download className="h-4 w-4" />
  Export CSV
  </Button>
  <Button onClick={exportToGoogleSheets} variant="outline" className="gap-2 bg-transparent">
  <FileSpreadsheet className="h-4 w-4" />
  Export to Sheets
  </Button>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Applicant</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Interest</TableHead>
                <TableHead>Applied</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Round 1</TableHead>
                <TableHead>Round 2</TableHead>
                <TableHead className="w-[80px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApplicants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                    No applicants found matching your filters.
                  </TableCell>
                </TableRow>
              ) : (
                filteredApplicants.map((applicant) => (
                  <TableRow key={applicant.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">
                          {applicant.firstName} {applicant.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground">{applicant.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {experienceLabels[applicant.experience]}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {interestLabels[applicant.interests]}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {new Date(applicant.appliedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </TableCell>
                    <TableCell>{getStatusBadge(applicant.status)}</TableCell>
                    <TableCell>
                      <Select
                        value={applicant.round1}
                        onValueChange={(value) => updateRound1Status(applicant.id, value as InterviewStatus)}
                      >
                        <SelectTrigger className="h-8 w-[120px] text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">
                            <span className="flex items-center gap-1.5">
                              <Clock className="h-3 w-3 text-muted-foreground" />
                              Pending
                            </span>
                          </SelectItem>
                          <SelectItem value="scheduled">
                            <span className="flex items-center gap-1.5">
                              <Clock className="h-3 w-3" />
                              Scheduled
                            </span>
                          </SelectItem>
                          <SelectItem value="passed">
                            <span className="flex items-center gap-1.5">
                              <CheckCircle className="h-3 w-3" />
                              Passed
                            </span>
                          </SelectItem>
                          <SelectItem value="failed">
                            <span className="flex items-center gap-1.5">
                              <XCircle className="h-3 w-3" />
                              Failed
                            </span>
                          </SelectItem>
                          <SelectItem value="skipped">
                            <span className="flex items-center gap-1.5">
                              <span className="h-3 w-3 text-center">-</span>
                              Skipped
                            </span>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={applicant.round2}
                        onValueChange={(value) => updateRound2Status(applicant.id, value as InterviewStatus)}
                      >
                        <SelectTrigger className="h-8 w-[120px] text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">
                            <span className="flex items-center gap-1.5">
                              <Clock className="h-3 w-3 text-muted-foreground" />
                              Pending
                            </span>
                          </SelectItem>
                          <SelectItem value="scheduled">
                            <span className="flex items-center gap-1.5">
                              <Clock className="h-3 w-3" />
                              Scheduled
                            </span>
                          </SelectItem>
                          <SelectItem value="passed">
                            <span className="flex items-center gap-1.5">
                              <CheckCircle className="h-3 w-3" />
                              Passed
                            </span>
                          </SelectItem>
                          <SelectItem value="failed">
                            <span className="flex items-center gap-1.5">
                              <XCircle className="h-3 w-3" />
                              Failed
                            </span>
                          </SelectItem>
                          <SelectItem value="skipped">
                            <span className="flex items-center gap-1.5">
                              <span className="h-3 w-3 text-center">-</span>
                              Skipped
                            </span>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <EditApplicantDialog applicant={applicant} onSave={updateApplicant} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer info */}
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Showing {filteredApplicants.length} of {applicants.length} applicants
        </p>
      </main>
    </div>
  )
}
