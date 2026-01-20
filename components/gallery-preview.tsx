"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const galleryImages = [
  {
    id: 1,
    src: "/images/gallery/reunion-2024.jpg",
    alt: "AGSOBA 9501 Reunion 2024",
    year: "2024",
    caption: "Annual Reunion Gathering"
  },
  {
    id: 2,
    src: "/images/gallery/school-visit-2023.jpg",
    alt: "School Visit 2023",
    year: "2023",
    caption: "Back to School Visit"
  },
  {
    id: 3,
    src: "/images/gallery/scholarship-2023.jpg",
    alt: "Scholarship Award 2023",
    year: "2023",
    caption: "Scholarship Presentation"
  },
  {
    id: 4,
    src: "/images/gallery/dinner-2022.jpg",
    alt: "Annual Dinner 2022",
    year: "2022",
    caption: "End of Year Dinner"
  },
  {
    id: 5,
    src: "/images/gallery/sports-2022.jpg",
    alt: "Sports Day 2022",
    year: "2022",
    caption: "Inter-Set Football Match"
  },
  {
    id: 6,
    src: "/images/gallery/meeting-2021.jpg",
    alt: "General Meeting 2021",
    year: "2021",
    caption: "Virtual AGM Meeting"
  },
]

export function GalleryPreview() {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">Gallery</p>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Captured Memories
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Relive our memorable moments through the years. From reunions to community service, 
            every photo tells our story.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <Link
              key={image.id}
              href="/gallery"
              className={`group relative overflow-hidden rounded-xl bg-card ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <div className={`relative ${index === 0 ? "aspect-square md:aspect-[4/3]" : "aspect-square"}`}>
                <div className="absolute inset-0 bg-primary/20 z-10" />
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 z-30 p-4 text-primary-foreground translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                  <span className="inline-block rounded-full bg-gold/90 px-2 py-1 text-xs font-medium text-primary mb-2">
                    {image.year}
                  </span>
                  <p className="font-medium text-sm md:text-base">{image.caption}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <Link href="/gallery">
              View Full Gallery
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
