"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react"

const services = [
  "Residential Cleaning",
  "Deep Cleaning",
  "Office Cleaning",
  "Move-In/Out Cleaning",
  "Airbnb Turnover",
  "Post-Construction Cleaning",
]

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["(555) 123-4567"],
    description: "Mon-Sat, 7AM - 8PM"
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@pristineedge.com", "bookings@pristineedge.com"],
    description: "We respond within 24 hours"
  },
  {
    icon: MapPin,
    title: "Service Area",
    details: ["Greater Metro Area"],
    description: "Covering 50+ neighborhoods"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Saturday", "7:00 AM - 8:00 PM"],
    description: "Sunday: Emergency only"
  },
]

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl tracking-wide text-primary-foreground mb-6">
              GET IN TOUCH
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              Ready to experience spotless cleaning? Contact us for a free quote or to schedule your first cleaning.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 lg:py-28 bg-background" id="booking">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-wide text-foreground mb-2">REQUEST A QUOTE</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we will get back to you within 24 hours.
              </p>

              {isSubmitted ? (
                <div className="p-8 bg-secondary border border-accent text-center">
                  <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground">
                    Your request has been received. We will contact you within 24 hours to discuss your cleaning needs.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="John Smith"
                        required
                        className="border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                        className="border-border"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-foreground">
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        required
                        className="border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="address" className="text-sm font-medium text-foreground">
                        Service Address *
                      </label>
                      <Input
                        id="address"
                        name="address"
                        placeholder="123 Main St, City"
                        required
                        className="border-border"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="service" className="text-sm font-medium text-foreground">
                        Service Needed *
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        className="w-full h-10 px-3 border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="date" className="text-sm font-medium text-foreground">
                        Preferred Date
                      </label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        className="border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                      Additional Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your space and any specific requirements..."
                      className="w-full px-3 py-2 border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg"
                    disabled={isLoading}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-14 text-base"
                  >
                    {isLoading ? (
                      "Submitting..."
                    ) : (
                      <>
                        Book My Cleaning <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-wide text-foreground mb-2">CONTACT INFORMATION</h2>
              <p className="text-muted-foreground mb-8">
                Reach out directly or visit us. We are here to help!
              </p>

              <div className="space-y-6 mb-12">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex gap-4 p-6 bg-secondary">
                    <div className="w-12 h-12 bg-accent/10 flex items-center justify-center shrink-0">
                      <info.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                      {info.details.map((detail) => (
                        <p key={detail} className="text-muted-foreground">{detail}</p>
                      ))}
                      <p className="text-sm text-accent mt-1">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="bg-secondary p-4">
                <h3 className="font-semibold text-foreground mb-4">Service Area Map</h3>
                <div className="aspect-[4/3] bg-muted flex items-center justify-center border border-border">
                  <div className="text-center p-8">
                    <MapPin className="h-12 w-12 text-accent mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Serving the Greater Metro Area<br />
                      <span className="text-sm">Including Downtown, Westside, Northgate, and 50+ neighborhoods</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-wide text-accent-foreground mb-2">NEED EMERGENCY CLEANING?</h2>
              <p className="text-accent-foreground/80">
                Call our emergency line for urgent cleaning needs, available 7 days a week.
              </p>
            </div>
            <a 
              href="tel:5551234567" 
              className="flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-semibold hover:bg-primary/90 transition-colors"
            >
              <Phone className="h-5 w-5" />
              (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
