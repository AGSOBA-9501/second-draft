"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Calendar, BookOpen } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-sm text-primary-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold"></span>
            </span>
            Established Since 1908
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance">
            Abeokuta Grammar School
            <span className="block text-gold mt-2">Old Boys Association</span>
          </h1>
          
          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
            Set 9501 - United by heritage, bound by brotherhood. 
            <span className="block mt-2 italic font-serif">{'"The Fear of God is the Beginning of Wisdom"'}</span>
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto">
              <Link href="/members">
                Explore Members Directory
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link href="/about">
                Learn Our History
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
            <div className="rounded-xl bg-primary-foreground/10 p-4 md:p-6">
              <Users className="mx-auto mb-2 h-6 w-6 text-gold" />
              <p className="text-2xl font-bold text-primary-foreground md:text-3xl">100+</p>
              <p className="text-sm text-primary-foreground/70">Active Members</p>
            </div>
            <div className="rounded-xl bg-primary-foreground/10 p-4 md:p-6">
              <Calendar className="mx-auto mb-2 h-6 w-6 text-gold" />
              <p className="text-2xl font-bold text-primary-foreground md:text-3xl">1995</p>
              <p className="text-sm text-primary-foreground/70">Graduating Set</p>
            </div>
            <div className="rounded-xl bg-primary-foreground/10 p-4 md:p-6">
              <BookOpen className="mx-auto mb-2 h-6 w-6 text-gold" />
              <p className="text-2xl font-bold text-primary-foreground md:text-3xl">116+</p>
              <p className="text-sm text-primary-foreground/70">Years of Legacy</p>
            </div>
            <div className="rounded-xl bg-primary-foreground/10 p-4 md:p-6">
              <div className="mx-auto mb-2 flex h-6 w-6 items-center justify-center">
                <span className="text-xl text-gold">🌍</span>
              </div>
              <p className="text-2xl font-bold text-primary-foreground md:text-3xl">Global</p>
              <p className="text-sm text-primary-foreground/70">Presence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
