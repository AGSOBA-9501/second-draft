import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { Calendar, Clock, MapPin, Users, ArrowRight, ExternalLink } from "lucide-react"

export const metadata = {
  title: "Events | AGSOBA 9501",
  description: "Upcoming and past events for AGSOBA Set 9501 - reunions, meetings, and community activities.",
}

const upcomingEvents = [
  {
    id: 1,
    title: "Annual General Meeting 2026",
    date: "March 15, 2026",
    time: "10:00 AM WAT",
    location: "Eko Hotels, Lagos, Nigeria",
    type: "Meeting",
    description: "Join us for our annual general meeting where we discuss set activities, elect new executives, review financial reports, and plan for the coming year. All members are encouraged to attend.",
    rsvpLink: "#",
    attendees: 45
  },
  {
    id: 2,
    title: "30th Year Anniversary Reunion",
    date: "July 20, 2026",
    time: "12:00 PM WAT",
    location: "Abeokuta Grammar School, Abeokuta",
    type: "Reunion",
    description: "Celebrate 30 years since our graduation with a grand reunion at our alma mater! Special activities include school tour, awards ceremony, dinner gala, and networking sessions. Bring your family!",
    rsvpLink: "#",
    attendees: 78
  },
  {
    id: 3,
    title: "Scholarship Award Ceremony",
    date: "September 5, 2026",
    time: "2:00 PM WAT",
    location: "AGS Assembly Hall, Abeokuta",
    type: "Charity",
    description: "Annual presentation of scholarships to outstanding students of Abeokuta Grammar School sponsored by Set 9501. Join us to encourage the next generation of AGS scholars.",
    rsvpLink: "#",
    attendees: 32
  },
  {
    id: 4,
    title: "End of Year Dinner",
    date: "December 18, 2026",
    time: "7:00 PM WAT",
    location: "Oriental Hotel, Lagos",
    type: "Social",
    description: "Our annual end-of-year celebration dinner. A night of fellowship, entertainment, and recognizing members who have made outstanding contributions throughout the year.",
    rsvpLink: "#",
    attendees: 56
  }
]

const pastEvents = [
  {
    id: 5,
    title: "Career Mentorship Day 2025",
    date: "October 12, 2025",
    location: "AGS Campus, Abeokuta",
    type: "Mentorship",
    description: "Set members spent a day mentoring current AGS students, sharing career advice and professional experiences."
  },
  {
    id: 6,
    title: "Inter-Set Football Tournament",
    date: "August 5, 2025",
    location: "Teslim Balogun Stadium, Lagos",
    type: "Sports",
    description: "Set 9501 participated in the annual AGSOBA inter-set football tournament, finishing as semi-finalists."
  },
  {
    id: 7,
    title: "Quarterly Meeting Q2 2025",
    date: "June 15, 2025",
    location: "Ibadan, Nigeria",
    type: "Meeting",
    description: "Second quarter meeting held in Ibadan, reviewing set activities and planning for the anniversary reunion."
  },
  {
    id: 8,
    title: "Easter Get-Together 2025",
    date: "April 21, 2025",
    location: "Lagos, Nigeria",
    type: "Social",
    description: "Informal gathering of set members and their families to celebrate the Easter holiday together."
  }
]

const getTypeColor = (type: string) => {
  switch (type) {
    case "Reunion":
      return "default"
    case "Meeting":
      return "secondary"
    case "Charity":
      return "outline"
    case "Social":
      return "default"
    case "Sports":
      return "secondary"
    case "Mentorship":
      return "outline"
    default:
      return "secondary"
  }
}

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Calendar</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                Events
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Stay connected with Set 9501 activities. From reunions to community service, 
                there&apos;s always something happening.
              </p>
            </div>
          </div>
        </section>

        {/* Events Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="upcoming" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
                <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
                <TabsTrigger value="past">Past Events</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming">
                <div className="grid gap-6 lg:grid-cols-2">
                  {upcomingEvents.map((event) => (
                    <Card key={event.id} className="overflow-hidden border-border hover:border-primary/50 transition-all hover:shadow-lg">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between gap-4">
                          <Badge variant={getTypeColor(event.type)}>
                            {event.type}
                          </Badge>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-primary font-serif">
                              {event.date.split(" ")[1].replace(",", "")}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {event.date.split(" ")[0]} {event.date.split(" ")[2]}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <h3 className="font-serif text-xl font-semibold text-foreground">
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {event.description}
                        </p>
                        <div className="space-y-2 pt-2 border-t border-border">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 text-primary" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span>{event.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="h-4 w-4 text-primary" />
                            <span>{event.attendees} members attending</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="pt-0 flex gap-2">
                        <Button className="flex-1" asChild>
                          <Link href={event.rsvpLink}>
                            RSVP Now
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="outline" size="icon" asChild>
                          <Link href="#" aria-label="Add to calendar">
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="past">
                <div className="space-y-4">
                  {pastEvents.map((event) => (
                    <Card key={event.id} className="border-border">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          <div className="flex items-center gap-4 md:w-48 shrink-0">
                            <Badge variant={getTypeColor(event.type)}>
                              {event.type}
                            </Badge>
                            <span className="text-sm text-muted-foreground">{event.date}</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-serif text-lg font-semibold text-foreground">
                              {event.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {event.description}
                            </p>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                              <MapPin className="h-3 w-3" />
                              <span>{event.location}</span>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" asChild>
                            <Link href="/gallery">
                              View Photos
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Suggest Event Section */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Have an Event Idea?
              </h2>
              <p className="text-muted-foreground mb-6">
                We welcome suggestions for set activities. If you have an idea for an event or 
                would like to host one, please reach out to the executives.
              </p>
              <Button asChild>
                <Link href="/contact">
                  Suggest an Event
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
