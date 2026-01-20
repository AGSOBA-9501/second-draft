import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { Calendar, ArrowRight, User } from "lucide-react"

export const metadata = {
  title: "News | AGSOBA 9501",
  description: "Latest news and updates from AGSOBA Set 9501 - member spotlights, announcements, and alumni stories.",
}

const newsArticles = [
  {
    id: 1,
    title: "Set 9501 Donates Computer Lab to AGS",
    excerpt: "In a landmark contribution to our alma mater, Set 9501 has donated a fully equipped computer laboratory with 30 workstations to Abeokuta Grammar School. The facility was commissioned by the school principal and AGSOBA executives.",
    image: "/images/gallery/scholarship-2023.jpg",
    category: "Philanthropy",
    author: "PRO Committee",
    date: "January 10, 2026",
    featured: true
  },
  {
    id: 2,
    title: "Member Spotlight: Dr. Adebayo Ogundimu Receives Medical Excellence Award",
    excerpt: "Our very own Dr. Adebayo Ogundimu, Vice President of Set 9501, has been honored with the Nigerian Medical Association Excellence Award for his contributions to cardiovascular surgery.",
    image: "/images/gallery/dinner-2022.jpg",
    category: "Spotlight",
    author: "PRO Committee",
    date: "December 28, 2025",
    featured: true
  },
  {
    id: 3,
    title: "30th Anniversary Reunion Planning Committee Formed",
    excerpt: "A special committee has been formed to plan the upcoming 30th anniversary reunion scheduled for July 2026. The committee is chaired by Olumide Bakare and includes representatives from various locations.",
    image: "/images/gallery/reunion-2024.jpg",
    category: "Announcement",
    author: "Secretary",
    date: "December 15, 2025",
    featured: false
  },
  {
    id: 4,
    title: "Set 9501 Scholarship Recipients Excel in WAEC",
    excerpt: "Three students supported by the Set 9501 scholarship program achieved outstanding results in the 2025 WAEC examinations, with two recording straight A's in all subjects.",
    image: "/images/gallery/school-visit-2023.jpg",
    category: "Education",
    author: "Scholarship Committee",
    date: "November 30, 2025",
    featured: false
  },
  {
    id: 5,
    title: "UK/Ireland Chapter Hosts Successful Networking Event",
    excerpt: "Members based in the United Kingdom and Ireland gathered in London for a networking dinner, strengthening ties among diaspora members and discussing ways to support activities back home.",
    image: "/images/gallery/meeting-2021.jpg",
    category: "Events",
    author: "UK Chapter",
    date: "November 15, 2025",
    featured: false
  },
  {
    id: 6,
    title: "Call for Dues: 2026 Annual Dues Now Open",
    excerpt: "Members are reminded that annual dues for 2026 are now due. Please make payment to the set account or through our designated payment platforms. Contact the treasurer for details.",
    image: "/images/gallery/sports-2022.jpg",
    category: "Announcement",
    author: "Treasurer",
    date: "November 1, 2025",
    featured: false
  }
]

const featuredArticles = newsArticles.filter(article => article.featured)
const regularArticles = newsArticles.filter(article => !article.featured)

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Updates</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                News & Announcements
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Stay informed about set activities, member achievements, and important announcements.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Featured Stories</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {featuredArticles.map((article) => (
                <Card key={article.id} className="overflow-hidden group border-border hover:border-primary/50 transition-all hover:shadow-lg">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge>{article.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {article.author}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter className="px-6 pb-6 pt-0">
                    <Button variant="ghost" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                      <Link href={`/news/${article.id}`}>
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Regular Articles */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Recent Updates</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {regularArticles.map((article) => (
                <Card key={article.id} className="group border-border hover:border-primary/50 transition-all hover:shadow-lg bg-card">
                  <div className="relative aspect-video overflow-hidden rounded-t-lg">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline">{article.category}</Badge>
                      <span className="text-xs text-muted-foreground">{article.date}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter className="px-5 pb-5 pt-0">
                    <Button variant="link" className="p-0 h-auto" asChild>
                      <Link href={`/news/${article.id}`}>
                        Read More
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-12 md:py-16 bg-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-primary-foreground mb-4">
                Never Miss an Update
              </h2>
              <p className="text-primary-foreground/80 mb-6">
                Subscribe to our newsletter to receive the latest news, event announcements, 
                and member updates directly in your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-md bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <Button variant="secondary">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
