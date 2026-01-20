"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X, Filter } from "lucide-react"

// Gallery data organized by year
const galleryData = [
  {
    id: 1,
    src: "/images/gallery/reunion-2024.jpg",
    alt: "AGSOBA 9501 Reunion 2024",
    year: "2024",
    caption: "Annual Reunion Gathering",
    description: "Set 9501 members came together for our annual reunion at a grand hotel in Lagos, celebrating friendship and brotherhood."
  },
  {
    id: 2,
    src: "/images/gallery/school-visit-2023.jpg",
    alt: "School Visit 2023",
    year: "2023",
    caption: "Back to School Visit",
    description: "Members visited our alma mater, Abeokuta Grammar School, to reconnect with our roots and support current students."
  },
  {
    id: 3,
    src: "/images/gallery/scholarship-2023.jpg",
    alt: "Scholarship Award 2023",
    year: "2023",
    caption: "Scholarship Presentation",
    description: "Set 9501 awarded scholarships to outstanding students of Abeokuta Grammar School as part of our giving back initiative."
  },
  {
    id: 4,
    src: "/images/gallery/dinner-2022.jpg",
    alt: "Annual Dinner 2022",
    year: "2022",
    caption: "End of Year Dinner",
    description: "Our annual end-of-year dinner where members and their spouses came together to celebrate the festive season."
  },
  {
    id: 5,
    src: "/images/gallery/sports-2022.jpg",
    alt: "Sports Day 2022",
    year: "2022",
    caption: "Inter-Set Football Match",
    description: "Set 9501 participated in the inter-set football tournament organized by AGSOBA Lagos branch."
  },
  {
    id: 6,
    src: "/images/gallery/meeting-2021.jpg",
    alt: "General Meeting 2021",
    year: "2021",
    caption: "Virtual AGM Meeting",
    description: "Our Annual General Meeting held virtually during the pandemic, with members joining from across the globe."
  },
  {
    id: 7,
    src: "/images/gallery/reunion-2024.jpg",
    alt: "Family Day 2020",
    year: "2020",
    caption: "Family Fun Day",
    description: "Set 9501 family day event where members brought their families together for a day of fun and bonding."
  },
  {
    id: 8,
    src: "/images/gallery/scholarship-2023.jpg",
    alt: "Book Donation 2019",
    year: "2019",
    caption: "Library Book Donation",
    description: "Set 9501 donated educational materials and books to the school library to support learning."
  },
  {
    id: 9,
    src: "/images/gallery/dinner-2022.jpg",
    alt: "Silver Jubilee 2020",
    year: "2020",
    caption: "25th Anniversary Celebration",
    description: "Celebrating 25 years since our graduation with a grand celebration at Abeokuta."
  },
  {
    id: 10,
    src: "/images/gallery/school-visit-2023.jpg",
    alt: "Renovation Project 2018",
    year: "2018",
    caption: "Classroom Renovation",
    description: "Set 9501 sponsored the renovation of classrooms at Abeokuta Grammar School."
  },
  {
    id: 11,
    src: "/images/gallery/sports-2022.jpg",
    alt: "Golf Tournament 2019",
    year: "2019",
    caption: "Charity Golf Day",
    description: "Annual charity golf tournament to raise funds for the set's scholarship program."
  },
  {
    id: 12,
    src: "/images/gallery/meeting-2021.jpg",
    alt: "Executive Meeting 2021",
    year: "2021",
    caption: "Executive Committee Meeting",
    description: "Set executives meeting to plan activities for the year ahead."
  }
]

const years = ["All", ...Array.from(new Set(galleryData.map(img => img.year))).sort((a, b) => Number(b) - Number(a))]

export default function GalleryPage() {
  const [selectedYear, setSelectedYear] = useState("All")
  const [selectedImage, setSelectedImage] = useState<typeof galleryData[0] | null>(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const filteredImages = selectedYear === "All" 
    ? galleryData 
    : galleryData.filter(img => img.year === selectedYear)

  const openLightbox = (image: typeof galleryData[0]) => {
    setSelectedImage(image)
    setLightboxOpen(true)
  }

  const navigateImage = (direction: "prev" | "next") => {
    if (!selectedImage) return
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
    let newIndex: number
    if (direction === "prev") {
      newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1
    } else {
      newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1
    }
    setSelectedImage(filteredImages[newIndex])
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Memories</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                Photo Gallery
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Relive our memorable moments through the years. Every photo tells a story of 
                friendship, achievement, and brotherhood.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Filter */}
        <section className="py-8 border-b border-border sticky top-16 md:top-20 bg-background z-40">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
                <Filter className="h-4 w-4" />
                <span>Filter by Year:</span>
              </div>
              <div className="flex gap-2">
                {years.map((year) => (
                  <Button
                    key={year}
                    variant={selectedYear === year ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedYear(year)}
                    className="shrink-0"
                  >
                    {year}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {/* Results count */}
            <p className="text-sm text-muted-foreground mb-6">
              Showing {filteredImages.length} {filteredImages.length === 1 ? "photo" : "photos"}
              {selectedYear !== "All" && ` from ${selectedYear}`}
            </p>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredImages.map((image) => (
                <button
                  key={image.id}
                  onClick={() => openLightbox(image)}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-left text-primary-foreground translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                    <span className="inline-block rounded-full bg-gold/90 px-2 py-1 text-xs font-medium text-primary mb-2">
                      {image.year}
                    </span>
                    <p className="font-medium text-sm line-clamp-2">{image.caption}</p>
                  </div>
                </button>
              ))}
            </div>

            {filteredImages.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground">No photos found for this year.</p>
              </div>
            )}
          </div>
        </section>

        {/* Hashtag Section */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
              Share Your Memories
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-6">
              Have photos from set events? Share them on social media using our official hashtag 
              and they may be featured in our gallery.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-lg">
              #AGSOBA9501
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl p-0 bg-black/95 border-none">
          <DialogTitle className="sr-only">
            {selectedImage?.caption || "Gallery Image"}
          </DialogTitle>
          {selectedImage && (
            <div className="relative">
              {/* Close button */}
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Navigation buttons */}
              <button
                onClick={() => navigateImage("prev")}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={() => navigateImage("next")}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Image */}
              <div className="relative aspect-[4/3] md:aspect-[16/10]">
                <Image
                  src={selectedImage.src || "/placeholder.svg"}
                  alt={selectedImage.alt}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Caption */}
              <div className="p-4 bg-black text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-block rounded-full bg-gold px-2 py-1 text-xs font-medium text-primary">
                    {selectedImage.year}
                  </span>
                  <h3 className="font-serif text-lg font-semibold">{selectedImage.caption}</h3>
                </div>
                <p className="text-white/70 text-sm">{selectedImage.description}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
