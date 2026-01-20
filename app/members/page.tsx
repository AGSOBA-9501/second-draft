"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, MapPin, Briefcase, Mail, Phone, Upload, Users, Filter, Grid, List } from "lucide-react"
import { useSearchParams, Suspense } from "next/navigation"
import Loading from "./loading"

// Sample member data - In production, this would come from an Excel sheet/database
const membersData = [
  {
    id: 1,
    name: "Oluwaseun Adeyemi",
    role: "Set President",
    occupation: "Barrister & Solicitor",
    company: "Adeyemi & Associates",
    location: "Lagos, Nigeria",
    country: "Nigeria",
    email: "seun.adeyemi@email.com",
    phone: "+234 801 234 5678",
    image: "/images/members/member-1.jpg",
    isExecutive: true
  },
  {
    id: 2,
    name: "Adebayo Ogundimu",
    role: "Vice President",
    occupation: "Medical Doctor",
    company: "Lagos State University Teaching Hospital",
    location: "Lagos, Nigeria",
    country: "Nigeria",
    email: "bayo.ogundimu@email.com",
    phone: "+234 802 345 6789",
    image: "/images/members/member-2.jpg",
    isExecutive: true
  },
  {
    id: 3,
    name: "Chukwuemeka Nwosu",
    role: "General Secretary",
    occupation: "Chartered Accountant",
    company: "PwC Nigeria",
    location: "Abuja, Nigeria",
    country: "Nigeria",
    email: "emeka.nwosu@email.com",
    phone: "+234 803 456 7890",
    image: "/images/members/member-3.jpg",
    isExecutive: true
  },
  {
    id: 4,
    name: "Babatunde Fashola",
    role: "Treasurer",
    occupation: "Investment Banker",
    company: "Access Bank Plc",
    location: "Lagos, Nigeria",
    country: "Nigeria",
    email: "tunde.fashola@email.com",
    phone: "+234 804 567 8901",
    image: "/images/members/member-4.jpg",
    isExecutive: true
  },
  {
    id: 5,
    name: "Kayode Adekunle",
    role: "PRO",
    occupation: "Software Engineer",
    company: "Meta",
    location: "London, United Kingdom",
    country: "United Kingdom",
    email: "kayode.adekunle@email.com",
    phone: "+44 7911 123456",
    image: "/images/members/member-5.jpg",
    isExecutive: true
  },
  {
    id: 6,
    name: "Olumide Bakare",
    role: "Welfare Officer",
    occupation: "Civil Engineer",
    company: "Shell Petroleum",
    location: "Houston, USA",
    country: "USA",
    email: "lumide.bakare@email.com",
    phone: "+1 713 555 0123",
    image: "/images/members/member-6.jpg",
    isExecutive: true
  },
  {
    id: 7,
    name: "Adesina Oladipo",
    role: "Member",
    occupation: "Entrepreneur",
    company: "Oladipo Ventures",
    location: "Abeokuta, Nigeria",
    country: "Nigeria",
    email: "adesina.oladipo@email.com",
    phone: "+234 805 678 9012",
    image: "",
    isExecutive: false
  },
  {
    id: 8,
    name: "Femi Awolaja",
    role: "Member",
    occupation: "Architect",
    company: "FGA Architects",
    location: "Lagos, Nigeria",
    country: "Nigeria",
    email: "femi.awolaja@email.com",
    phone: "+234 806 789 0123",
    image: "",
    isExecutive: false
  },
  {
    id: 9,
    name: "Gbenga Oyelaran",
    role: "Member",
    occupation: "University Professor",
    company: "University of Lagos",
    location: "Lagos, Nigeria",
    country: "Nigeria",
    email: "gbenga.oyelaran@email.com",
    phone: "+234 807 890 1234",
    image: "",
    isExecutive: false
  },
  {
    id: 10,
    name: "Hassan Suleiman",
    role: "Member",
    occupation: "Oil & Gas Executive",
    company: "NNPC",
    location: "Abuja, Nigeria",
    country: "Nigeria",
    email: "hassan.suleiman@email.com",
    phone: "+234 808 901 2345",
    image: "",
    isExecutive: false
  },
  {
    id: 11,
    name: "Ibrahim Afolabi",
    role: "Member",
    occupation: "Pilot",
    company: "Air Peace",
    location: "Lagos, Nigeria",
    country: "Nigeria",
    email: "ibrahim.afolabi@email.com",
    phone: "+234 809 012 3456",
    image: "",
    isExecutive: false
  },
  {
    id: 12,
    name: "James Okonkwo",
    role: "Member",
    occupation: "Real Estate Developer",
    company: "Okonkwo Properties",
    location: "Port Harcourt, Nigeria",
    country: "Nigeria",
    email: "james.okonkwo@email.com",
    phone: "+234 810 123 4567",
    image: "",
    isExecutive: false
  },
  {
    id: 13,
    name: "Kunle Odusanya",
    role: "Member",
    occupation: "Data Scientist",
    company: "Google",
    location: "San Francisco, USA",
    country: "USA",
    email: "kunle.odusanya@email.com",
    phone: "+1 415 555 0124",
    image: "",
    isExecutive: false
  },
  {
    id: 14,
    name: "Lanre Adeniyi",
    role: "Member",
    occupation: "Journalist",
    company: "The Guardian Nigeria",
    location: "Lagos, Nigeria",
    country: "Nigeria",
    email: "lanre.adeniyi@email.com",
    phone: "+234 811 234 5678",
    image: "",
    isExecutive: false
  },
  {
    id: 15,
    name: "Michael Obi",
    role: "Member",
    occupation: "Surgeon",
    company: "National Hospital Abuja",
    location: "Abuja, Nigeria",
    country: "Nigeria",
    email: "michael.obi@email.com",
    phone: "+234 812 345 6789",
    image: "",
    isExecutive: false
  },
  {
    id: 16,
    name: "Nnamdi Eze",
    role: "Member",
    occupation: "Pharmacist",
    company: "HealthPlus Pharmacy",
    location: "Enugu, Nigeria",
    country: "Nigeria",
    email: "nnamdi.eze@email.com",
    phone: "+234 813 456 7890",
    image: "",
    isExecutive: false
  }
]

const countries = ["All", ...Array.from(new Set(membersData.map(m => m.country)))]
const occupations = ["All", ...Array.from(new Set(membersData.map(m => m.occupation)))]

export default function MembersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCountry, setSelectedCountry] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showExecutivesOnly, setShowExecutivesOnly] = useState(false)

  const filteredMembers = useMemo(() => {
    return membersData.filter(member => {
      const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.occupation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.company.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCountry = selectedCountry === "All" || member.country === selectedCountry
      const matchesExecutive = !showExecutivesOnly || member.isExecutive
      return matchesSearch && matchesCountry && matchesExecutive
    })
  }, [searchQuery, selectedCountry, showExecutivesOnly])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Directory</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                Members Directory
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Connect with fellow Set 9501 members. Search by name, occupation, or location 
                to find classmates and build relationships.
              </p>
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="py-8 border-b border-border sticky top-16 md:top-20 bg-background z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by name, occupation, or company..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-2">
                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                  <SelectTrigger className="w-[160px]">
                    <MapPin className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  variant={showExecutivesOnly ? "default" : "outline"}
                  size="icon"
                  onClick={() => setShowExecutivesOnly(!showExecutivesOnly)}
                  title="Show executives only"
                >
                  <Users className="h-4 w-4" />
                </Button>

                <div className="hidden sm:flex border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Members List */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {/* Results count */}
            <p className="text-sm text-muted-foreground mb-6">
              Showing {filteredMembers.length} of {membersData.length} members
              {showExecutivesOnly && " (Executives only)"}
            </p>

            {viewMode === "grid" ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredMembers.map((member) => (
                  <Card key={member.id} className="group hover:border-primary/50 transition-all hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex flex-col items-center text-center">
                        <Avatar className="h-20 w-20 mb-4 border-2 border-border group-hover:border-primary transition-colors">
                          <AvatarImage src={member.image || "/placeholder.svg"} alt={member.name} />
                          <AvatarFallback className="bg-primary text-primary-foreground font-serif text-xl">
                            {member.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="font-serif font-semibold text-foreground">{member.name}</h3>
                        {member.isExecutive && (
                          <Badge variant="secondary" className="mt-1">{member.role}</Badge>
                        )}
                        <p className="text-sm text-primary font-medium mt-2">{member.occupation}</p>
                        <p className="text-xs text-muted-foreground">{member.company}</p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{member.location}</span>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button size="sm" variant="outline" asChild>
                            <a href={`mailto:${member.email}`}>
                              <Mail className="h-3 w-3" />
                            </a>
                          </Button>
                          <Button size="sm" variant="outline" asChild>
                            <a href={`tel:${member.phone}`}>
                              <Phone className="h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredMembers.map((member) => (
                  <Card key={member.id} className="hover:border-primary/50 transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12 border border-border">
                          <AvatarImage src={member.image || "/placeholder.svg"} alt={member.name} />
                          <AvatarFallback className="bg-primary text-primary-foreground font-serif">
                            {member.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-serif font-semibold text-foreground truncate">{member.name}</h3>
                            {member.isExecutive && (
                              <Badge variant="secondary" className="shrink-0">{member.role}</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Briefcase className="h-3 w-3" />
                              {member.occupation}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {member.location}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <Button size="sm" variant="outline" asChild>
                            <a href={`mailto:${member.email}`}>
                              <Mail className="h-4 w-4" />
                            </a>
                          </Button>
                          <Button size="sm" variant="outline" asChild>
                            <a href={`tel:${member.phone}`}>
                              <Phone className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {filteredMembers.length === 0 && (
              <div className="text-center py-16">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No members found matching your criteria.</p>
                <Button variant="link" onClick={() => {
                  setSearchQuery("")
                  setSelectedCountry("All")
                  setShowExecutivesOnly(false)
                }}>
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Admin Section - For uploading Excel */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Update Members List
              </h2>
              <p className="text-muted-foreground mb-6">
                Are you an administrator? Upload an Excel file to update the members directory. 
                The file should contain columns for name, occupation, location, email, and phone.
              </p>
              <div className="border-2 border-dashed border-border rounded-xl p-8 bg-background">
                <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                <p className="text-sm text-muted-foreground mb-4">
                  Drag and drop your Excel file here, or click to browse
                </p>
                <Button variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Excel File
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                  Supported formats: .xlsx, .xls, .csv
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Not Listed CTA */}
        <section className="py-12 md:py-16 bg-primary">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-2xl font-bold text-primary-foreground mb-4">
                Not Listed in the Directory?
              </h2>
              <p className="text-primary-foreground/80 mb-6">
                If you are a member of Set 9501 and your name is not in the directory, 
                please contact us to get registered.
              </p>
              <Button size="lg" variant="secondary">
                <Mail className="h-4 w-4 mr-2" />
                Contact for Registration
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export function Loading() {
  return null
}
