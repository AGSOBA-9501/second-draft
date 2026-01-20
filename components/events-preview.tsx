import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react"

const upcomingEvents = [
  {
    id: 1,
    title: "Annual General Meeting 2026",
    date: "March 15, 2026",
    time: "10:00 AM WAT",
    location: "Lagos, Nigeria",
    type: "Meeting",
    description: "Join us for our annual general meeting where we discuss set activities, elect new executives, and plan for the coming year."
  },
  {
    id: 2,
    title: "30th Year Anniversary Reunion",
    date: "July 20, 2026",
    time: "12:00 PM WAT",
    location: "Abeokuta Grammar School",
    type: "Reunion",
    description: "Celebrate 30 years since our graduation with a grand reunion at our alma mater. Special activities planned!"
  },
  {
    id: 3,
    title: "Scholarship Award Ceremony",
    date: "September 5, 2026",
    time: "2:00 PM WAT",
    location: "Abeokuta, Ogun State",
    type: "Charity",
    description: "Presentation of scholarships to outstanding students of Abeokuta Grammar School from Set 9501."
  }
]

export function EventsPreview() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">Events</p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Upcoming Events
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Stay connected with set activities. Don&apos;t miss out on reunions, meetings, and community service opportunities.
            </p>
          </div>
          <Button variant="outline" asChild className="self-start md:self-auto bg-transparent">
            <Link href="/events">
              View All Events
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Events Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {upcomingEvents.map((event) => (
            <Card key={event.id} className="group overflow-hidden border-border hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <Badge variant={event.type === "Reunion" ? "default" : event.type === "Meeting" ? "secondary" : "outline"}>
                    {event.type}
                  </Badge>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary font-serif">
                      {event.date.split(" ")[1].replace(",", "")}
                    </p>
                    <p className="text-sm text-muted-foreground">{event.date.split(" ")[0]}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
                <div className="space-y-2">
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
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="ghost" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                  <Link href={`/events`}>
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
