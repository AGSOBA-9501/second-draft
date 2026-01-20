import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowRight, Search, Users } from "lucide-react"

const featuredMembers = [
  {
    id: 1,
    name: "Oluwaseun Adeyemi",
    role: "Set President",
    occupation: "Barrister & Solicitor",
    location: "Lagos, Nigeria",
    image: "/images/members/member-1.jpg"
  },
  {
    id: 2,
    name: "Adebayo Ogundimu",
    role: "Vice President",
    occupation: "Medical Doctor",
    location: "Abeokuta, Nigeria",
    image: "/images/members/member-2.jpg"
  },
  {
    id: 3,
    name: "Chukwuemeka Nwosu",
    role: "General Secretary",
    occupation: "Chartered Accountant",
    location: "Abuja, Nigeria",
    image: "/images/members/member-3.jpg"
  },
  {
    id: 4,
    name: "Babatunde Fashola",
    role: "Treasurer",
    occupation: "Banker",
    location: "Lagos, Nigeria",
    image: "/images/members/member-4.jpg"
  },
  {
    id: 5,
    name: "Kayode Adekunle",
    role: "PRO",
    occupation: "Software Engineer",
    location: "London, UK",
    image: "/images/members/member-5.jpg"
  },
  {
    id: 6,
    name: "Olumide Bakare",
    role: "Welfare Officer",
    occupation: "Civil Engineer",
    location: "Houston, USA",
    image: "/images/members/member-6.jpg"
  }
]

export function MembersPreview() {
  return (
    <section className="py-16 md:py-24 bg-primary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Our Members</p>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl md:text-5xl">
            Meet Set 9501
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Distinguished professionals making impact across Nigeria and the world. 
            Connect with classmates and build lasting relationships.
          </p>
        </div>

        {/* Members Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-12">
          {featuredMembers.map((member) => (
            <div 
              key={member.id} 
              className="group flex items-center gap-4 rounded-xl bg-primary-foreground/10 p-4 backdrop-blur transition-all hover:bg-primary-foreground/20"
            >
              <Avatar className="h-16 w-16 border-2 border-gold">
                <AvatarImage src={member.image || "/placeholder.svg"} alt={member.name} />
                <AvatarFallback className="bg-gold text-primary font-serif font-bold text-lg">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif font-semibold text-primary-foreground truncate">
                  {member.name}
                </h3>
                <p className="text-sm text-gold font-medium">{member.role}</p>
                <p className="text-sm text-primary-foreground/70 truncate">{member.occupation}</p>
                <p className="text-xs text-primary-foreground/60">{member.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats & CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 rounded-2xl bg-primary-foreground/10 p-6 md:p-8 backdrop-blur">
          <div className="flex items-center gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-primary">
              <Users className="h-8 w-8" />
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-foreground">100+</p>
              <p className="text-primary-foreground/70">Registered Members</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/members">
                <Search className="mr-2 h-4 w-4" />
                Search Directory
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link href="/members">
                Register as Member
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
