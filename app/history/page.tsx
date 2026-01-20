import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Our History | AGSOBA 9501",
  description: "Discover the rich history of Abeokuta Grammar School and AGSOBA - from 1908 to present day.",
}

const timeline = [
  {
    year: "1908",
    title: "School Founded",
    description: "Abeokuta Grammar School was established by the Church Missionary Society (C.M.S.) at Igbein, Abeokuta. The school began with a vision to provide quality education rooted in Christian values."
  },
  {
    year: "1910",
    title: "Foundation Stone Laid",
    description: "The Foundation stone of the imposing school building was laid on 21st December, 1910 by the Governor of Southern Nigeria, Sir Walter Egerton KCMG, and the then Alake, Oba Gbadebo I, carried the first stone."
  },
  {
    year: "1921",
    title: "AGSOBA Founded",
    description: "Reverend Israel Oludotun Ransome Kuti, the first student enrolled at AGS, led the formation of Abeokuta Grammar School Old Boys' Association - now the oldest alumni association in Nigeria."
  },
  {
    year: "1933",
    title: "Silver Jubilee",
    description: "During the Silver Jubilee Anniversary of the school, Rev I. O. Ransome Kuti was elected as the first National President of AGSOBA while Dr Ayodeji Oyejola served as Vice President."
  },
  {
    year: "1989-1995",
    title: "Set 9501 at AGS",
    description: "Our set began their journey at Abeokuta Grammar School, spending formative years learning, growing, and building friendships that would last a lifetime."
  },
  {
    year: "1995",
    title: "Set 9501 Graduation",
    description: "Set 9501 graduated from Abeokuta Grammar School, carrying forward the values and traditions of our great institution into the wider world."
  },
  {
    year: "2015",
    title: "20th Anniversary Reunion",
    description: "Set 9501 celebrated 20 years since graduation with a grand reunion at Abeokuta, reconnecting classmates from around the world."
  },
  {
    year: "Present",
    title: "Continuing the Legacy",
    description: "Set 9501 continues to thrive with members spread across the globe, actively supporting the school through scholarships, mentorship, and various philanthropic initiatives."
  }
]

const notableAlumni = [
  {
    name: "Rev. Israel Oludotun Ransome-Kuti",
    achievement: "First student enrolled at AGS, founder of AGSOBA, renowned educationist and nationalist",
    era: "Class of 1908"
  },
  {
    name: "Chief Obafemi Awolowo",
    achievement: "Premier of Western Region, nationalist leader, and statesman",
    era: "Class of 1927"
  },
  {
    name: "Prof. Wole Soyinka",
    achievement: "Nobel Laureate in Literature, playwright, poet, and essayist",
    era: "Class of 1952"
  },
  {
    name: "Chief Ernest Shonekan",
    achievement: "Former Head of State of Nigeria, business executive",
    era: "Class of 1952"
  }
]

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Our Heritage</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                A Legacy Since 1908
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Journey through the rich history of Abeokuta Grammar School and the formation of 
                Nigeria&apos;s oldest alumni association.
              </p>
            </div>
          </div>
        </section>

        {/* School History Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">The Beginning</p>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Abeokuta Grammar School
                </h2>
                <div className="mt-6 space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    In December 1908, the Executive Committee of the Church Missionary Society (C.M.S.) 
                    consented to the use of the old site of the C.M.S. Institution at Igbein for the new 
                    Grammar School. Mr. Horace J. Barwick, Principal of the Abeokuta Industrial Institute, 
                    was commissioned to prepare the architectural plan.
                  </p>
                  <p>
                    The Founding Fathers were churchmen of the Anglican denomination, but they did not 
                    discriminate regarding students or personnel. The doors of the school were thrown open 
                    to students from all corners of Nigeria and along the West Coast of Africa.
                  </p>
                  <p>
                    The school motto, &quot;Iberu Oluwa ni ipile Ogbon&quot; (The Fear of the Lord is the Beginning 
                    of Wisdom), encapsulates the philosophy that character training is to be rated far above 
                    mere academic pursuit.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                  <Image
                    src="/images/gallery/school-visit-2023.jpg"
                    alt="Abeokuta Grammar School Building"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-primary p-4 rounded-xl text-primary-foreground max-w-xs">
                  <p className="font-serif text-2xl font-bold">116+</p>
                  <p className="text-sm text-primary-foreground/80">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">Timeline</p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Key Milestones
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              {timeline.map((item, index) => (
                <div key={index} className="relative pl-8 pb-12 last:pb-0">
                  {/* Timeline line */}
                  {index !== timeline.length - 1 && (
                    <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-border" />
                  )}
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-2 h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                  </div>
                  {/* Content */}
                  <div className="ml-6">
                    <span className="inline-block text-sm font-semibold text-primary mb-1">{item.year}</span>
                    <h3 className="font-serif text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AGSOBA Formation Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">Est. 1921</p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Formation of AGSOBA
              </h2>
              <div className="mt-6 space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Reverend Israel Oludotun Ransome Kuti, the first student to be enrolled at Abeokuta 
                  Grammar School, became the Principal of Ijebu Ode Grammar School in 1919. While there, 
                  he continued to mobilise the Old Students of Abeokuta Grammar School through a series 
                  of debates and lectures.
                </p>
                <p>
                  By 1921, these various lectures and debates organised by Rev Kuti paved the way for 
                  the formation of Abeokuta Grammar School Old Boys&apos; Association (AGSOBA). The Lagos 
                  branch started functioning that same year.
                </p>
                <p>
                  During the Silver Jubilee Anniversary of the school in 1933, Rev I. O. Ransome Kuti 
                  was elected as the first National President, a position he held until his death on 
                  April 6, 1955.
                </p>
                <p>
                  Today, AGSOBA has five different branches: Lagos, Abeokuta, UK/Ireland, North America, 
                  and Ibadan, along with 45 registered Clubs (associations of classmates).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Notable Alumni Section */}
        <section className="py-16 md:py-24 bg-primary">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Distinguished</p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
                Notable Alumni
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                AGS has produced leaders who have shaped Nigeria and the world.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {notableAlumni.map((alumnus, index) => (
                <Card key={index} className="bg-primary-foreground/10 border-primary-foreground/20">
                  <CardContent className="p-6">
                    <span className="inline-block text-xs font-medium text-gold mb-2">{alumnus.era}</span>
                    <h3 className="font-serif text-xl font-semibold text-primary-foreground">{alumnus.name}</h3>
                    <p className="mt-2 text-primary-foreground/80">{alumnus.achievement}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Be Part of History
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Join Set 9501 in continuing the legacy of excellence that defines Abeokuta Grammar School.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/members">Join the Directory</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/gallery">View Gallery</Link>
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
