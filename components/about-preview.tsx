import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Award, Heart, Users, Target } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Brotherhood",
    description: "Fostering unity and friendly co-operation among all Old Students, irrespective of age, creed, or ethnicity."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Upholding the tradition that only the best is good enough for Abeokuta Grammar School."
  },
  {
    icon: Users,
    title: "Mentorship",
    description: "Guiding the next generation of AGS students through scholarship and volunteering programs."
  },
  {
    icon: Target,
    title: "Legacy",
    description: "Constantly reminding members of their responsibilities to their Alma Mater."
  }
]

export function AboutPreview() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">About Us</p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
              A Legacy of Excellence Since 1908
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Abeokuta Grammar School Old Boys&apos; Association (AGSOBA) is the elite alumni association 
              of all old students of the famous Abeokuta Grammar School. Established in 1921 by a group 
              of old boys, inspired by the venerable Revd Israel Oludotun Ransome-Kuti, AGSOBA has become 
              the definitive poster boy of alumni associations in Nigeria.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Set 9501 represents the graduating class of 1995, a distinguished cohort that continues to 
              uphold the values and traditions of our great institution while making significant 
              contributions to society.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button asChild>
                <Link href="/history">Explore Our History</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>

          {/* Right - Values Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
