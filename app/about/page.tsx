import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Award, BookOpen, Heart, Target, Users, Globe, GraduationCap, Handshake } from "lucide-react"

export const metadata = {
  title: "About Us | AGSOBA 9501",
  description: "Learn about AGSOBA Set 9501 - our mission, vision, values, and the distinguished members of our set.",
}

const objectives = [
  {
    icon: Heart,
    title: "Foster Unity",
    description: "Foster unity, understanding and friendly co-operation among all Old Students of the School, irrespective of age, sex, creed, colour, religion or ethnicity."
  },
  {
    icon: GraduationCap,
    title: "Support Alma Mater",
    description: "Constantly remind Members of their responsibilities to their Alma Mater and contribute to the improvement of academic and moral standards in the School."
  },
  {
    icon: Handshake,
    title: "Deepen Old School Ties",
    description: "Encourage the deepening of the old school ties with particular regard to supporting current students and maintaining lifelong connections."
  },
  {
    icon: Globe,
    title: "Global Brotherhood",
    description: "Remind members that once an AGSOBA, always an AGSOBA and that an AGSOBA is the same anywhere in the world."
  }
]

const executives = [
  { name: "Oluwaseun Adeyemi", role: "Set President", occupation: "Barrister & Solicitor" },
  { name: "Adebayo Ogundimu", role: "Vice President", occupation: "Medical Doctor" },
  { name: "Chukwuemeka Nwosu", role: "General Secretary", occupation: "Chartered Accountant" },
  { name: "Babatunde Fashola", role: "Treasurer", occupation: "Banker" },
  { name: "Kayode Adekunle", role: "PRO", occupation: "Software Engineer" },
  { name: "Olumide Bakare", role: "Welfare Officer", occupation: "Civil Engineer" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">About Us</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                Set 9501
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80">
                United by heritage, bound by brotherhood. We are the graduating class of 1995, 
                continuing the legacy of excellence that defines Abeokuta Grammar School.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left Content */}
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Who We Are
                </h2>
                <div className="mt-6 space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    AGSOBA Set 9501 represents the graduating class of 1995/1996 academic session of 
                    Abeokuta Grammar School. Our set is part of the larger Abeokuta Grammar School 
                    Old Boys&apos; Association (AGSOBA), the oldest alumni association in Nigeria, established in 1921.
                  </p>
                  <p>
                    As members of this distinguished institution, we carry forward the values instilled in us 
                    during our formative years at AGS. Our motto, &quot;The Fear of God is the Beginning of Wisdom,&quot; 
                    continues to guide our actions and decisions in all aspects of life.
                  </p>
                  <p>
                    Set 9501 comprises over 100 members spread across Nigeria and the diaspora, including 
                    professionals in various fields such as law, medicine, engineering, banking, technology, 
                    and entrepreneurship. Together, we maintain strong bonds of friendship while contributing 
                    meaningfully to society and supporting our alma mater.
                  </p>
                </div>
              </div>

              {/* Right - Stats & Info */}
              <div className="space-y-6">
                <Card className="border-primary/20">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-primary font-serif">1995</p>
                        <p className="text-sm text-muted-foreground">Graduating Year</p>
                      </div>
                      <div className="text-center">
                        <p className="text-4xl font-bold text-primary font-serif">100+</p>
                        <p className="text-sm text-muted-foreground">Active Members</p>
                      </div>
                      <div className="text-center">
                        <p className="text-4xl font-bold text-primary font-serif">30</p>
                        <p className="text-sm text-muted-foreground">Years of Brotherhood</p>
                      </div>
                      <div className="text-center">
                        <p className="text-4xl font-bold text-primary font-serif">5+</p>
                        <p className="text-sm text-muted-foreground">Countries Represented</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-muted/50">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Our Moral Sayings</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>&quot;My character is greater than my books.&quot;</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>&quot;A good name is better than silver or gold.&quot;</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>&quot;There is no shame in soiling one&apos;s hands with honest endeavour.&quot;</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>&quot;Only the best is good enough for Abeokuta Grammar School.&quot;</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Objectives Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">Our Purpose</p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Aims & Objectives
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The foundational objectives that guide our activities and unite us as a set.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {objectives.map((item, index) => (
                <Card key={index} className="border-border hover:border-primary/50 transition-all hover:shadow-lg">
                  <CardContent className="p-6 flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-2 text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Executive Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">Leadership</p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Set Executives
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The dedicated team steering the affairs of Set 9501.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {executives.map((exec, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-serif font-bold text-xl">
                      {exec.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{exec.name}</h3>
                    <p className="text-primary font-medium">{exec.role}</p>
                    <p className="text-sm text-muted-foreground">{exec.occupation}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold text-primary-foreground sm:text-4xl">
                Join Our Brotherhood
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Are you a member of Set 9501? Register to connect with classmates and stay updated on set activities.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/members">Register Now</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
