"use client"

import React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin, Send, CheckCircle } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "set9501@agsoba.org",
    href: "mailto:set9501@agsoba.org"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+234 801 234 5678",
    href: "tel:+2348012345678"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Abeokuta, Ogun State, Nigeria",
    href: "#"
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 48 hours",
    href: "#"
  }
]

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/agsoba9501" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com/agsoba9501" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/agsoba9501" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/agsoba9501" },
]

const executives = [
  { name: "Oluwaseun Adeyemi", role: "Set President", email: "president@agsoba9501.org" },
  { name: "Chukwuemeka Nwosu", role: "General Secretary", email: "secretary@agsoba9501.org" },
  { name: "Babatunde Fashola", role: "Treasurer", email: "treasurer@agsoba9501.org" },
  { name: "Kayode Adekunle", role: "PRO", email: "pro@agsoba9501.org" },
]

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus("submitting")
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setFormStatus("success")
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormStatus("idle")
      setFormData({ name: "", email: "", subject: "", category: "", message: "" })
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Get in Touch</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                Contact Us
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Have questions about Set 9501? Want to register as a member or suggest an event? 
                We&apos;d love to hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-3">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl">Send us a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {formStatus === "success" ? (
                      <div className="text-center py-12">
                        <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" />
                        <h3 className="font-serif text-xl font-semibold text-foreground">Message Sent!</h3>
                        <p className="text-muted-foreground mt-2">
                          Thank you for reaching out. We&apos;ll get back to you within 48 hours.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid gap-6 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                              id="name"
                              placeholder="Enter your full name"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="Enter your email"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              required
                            />
                          </div>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Select 
                              value={formData.category} 
                              onValueChange={(value) => setFormData({ ...formData, category: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="general">General Inquiry</SelectItem>
                                <SelectItem value="membership">Membership</SelectItem>
                                <SelectItem value="events">Events</SelectItem>
                                <SelectItem value="donations">Donations</SelectItem>
                                <SelectItem value="scholarship">Scholarship</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input
                              id="subject"
                              placeholder="Enter subject"
                              value={formData.subject}
                              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message</Label>
                          <Textarea
                            id="message"
                            placeholder="Enter your message"
                            rows={6}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                          />
                        </div>

                        <Button type="submit" size="lg" disabled={formStatus === "submitting"}>
                          {formStatus === "submitting" ? (
                            "Sending..."
                          ) : (
                            <>
                              Send Message
                              <Send className="ml-2 h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {contactInfo.map((info, index) => (
                      <a
                        key={index}
                        href={info.href}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <info.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{info.label}</p>
                          <p className="font-medium text-foreground">{info.value}</p>
                        </div>
                      </a>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl">Follow Us</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3">
                      {socialLinks.map((social, index) => (
                        <a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                          aria-label={social.label}
                        >
                          <social.icon className="h-5 w-5" />
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl">Executive Contacts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {executives.map((exec, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{exec.name}</p>
                          <p className="text-sm text-muted-foreground">{exec.role}</p>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <a href={`mailto:${exec.email}`}>
                            <Mail className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="font-serif text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
              <p className="mt-2 text-muted-foreground">Quick answers to common questions</p>
            </div>

            <div className="max-w-2xl mx-auto space-y-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground">How do I become a registered member?</h3>
                  <p className="mt-2 text-muted-foreground">
                    If you graduated with Set 9501 from Abeokuta Grammar School, please contact us with your details 
                    or reach out to any known member to vouch for you. Registration is free for verified members.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground">What are the annual dues?</h3>
                  <p className="mt-2 text-muted-foreground">
                    Annual dues are determined at the AGM each year. Please contact the treasurer for the current 
                    amount and payment methods.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground">How can I donate to the scholarship fund?</h3>
                  <p className="mt-2 text-muted-foreground">
                    Visit our donations page for details on how to contribute to the Set 9501 scholarship fund 
                    and other philanthropic initiatives.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
