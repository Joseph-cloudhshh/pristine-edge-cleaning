import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star, Quote, User } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Testimonials | PristineEdge Cleaning",
  description: "Read what our satisfied customers have to say about PristineEdge Cleaning services. Real reviews from real clients.",
}

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "Downtown",
    service: "Residential Cleaning",
    rating: 5,
    date: "March 2026",
    text: "Absolutely amazing service. My house has never looked this clean! The team was professional, punctual, and incredibly thorough. They paid attention to every detail, even areas I forgot to mention. I have already booked them for weekly cleanings."
  },
  {
    name: "James Rodriguez",
    location: "Westside",
    service: "Deep Cleaning",
    rating: 5,
    date: "February 2026",
    text: "The cleaners were professional, fast, and extremely detailed. I have been using PristineEdge for 6 months now and could not be happier with the consistent quality. They transformed my home before a family gathering, and everyone commented on how spotless everything looked."
  },
  {
    name: "Emily Chen",
    location: "Northgate",
    service: "Post-Construction",
    rating: 5,
    date: "February 2026",
    text: "Best cleaning service in the area. They transformed my post-renovation home into a livable space in just one day! The amount of dust and debris from the construction seemed impossible to tackle, but their team handled it with ease. Highly recommended!"
  },
  {
    name: "Michael Thompson",
    location: "Riverside",
    service: "Office Cleaning",
    rating: 5,
    date: "January 2026",
    text: "Our office has never been cleaner. The PristineEdge team comes after hours and does an incredible job every time. Our employees have noticed the difference, and several have mentioned feeling healthier since we switched to this service."
  },
  {
    name: "Lisa Anderson",
    location: "Lakeside",
    service: "Move-Out Cleaning",
    rating: 5,
    date: "January 2026",
    text: "I was worried about getting my security deposit back, but after PristineEdge cleaned my apartment, my landlord was impressed! They cleaned areas I did not even know needed attention. Got my full deposit back, thank you!"
  },
  {
    name: "David Park",
    location: "Midtown",
    service: "Airbnb Cleaning",
    rating: 5,
    date: "December 2025",
    text: "As an Airbnb host, quick turnovers are essential. PristineEdge has been a game-changer for my rental business. They are reliable, fast, and thorough. My guests consistently comment on how clean the space is. Five stars every time!"
  },
  {
    name: "Jennifer Williams",
    location: "Oak Park",
    service: "Residential Cleaning",
    rating: 5,
    date: "December 2025",
    text: "I have tried several cleaning services over the years, and PristineEdge is by far the best. The team is always on time, friendly, and does exceptional work. My home feels like a sanctuary after their visits. Worth every penny!"
  },
  {
    name: "Robert Kim",
    location: "Sunrise Hills",
    service: "Deep Cleaning",
    rating: 5,
    date: "November 2025",
    text: "Scheduled a deep cleaning before the holidays and was blown away by the results. They cleaned behind appliances, inside cabinets, and places I had neglected for years. My home feels brand new. The team was courteous and efficient."
  },
  {
    name: "Amanda Foster",
    location: "Greenview",
    service: "Residential Cleaning",
    rating: 5,
    date: "November 2025",
    text: "With three kids and two dogs, keeping my house clean felt impossible. PristineEdge changed that. Their bi-weekly service keeps our home manageable and gives me back precious family time. The team is always accommodating and thorough."
  },
  {
    name: "Thomas Wright",
    location: "Harbor District",
    service: "Office Cleaning",
    rating: 5,
    date: "October 2025",
    text: "We run a medical practice, so cleanliness is not optional. PristineEdge understands our needs and exceeds our expectations every time. Their attention to sanitization protocols gives us and our patients peace of mind."
  },
  {
    name: "Christina Lee",
    location: "Valley View",
    service: "Move-In Cleaning",
    rating: 5,
    date: "October 2025",
    text: "Moving into our new home was stressful enough without worrying about cleaning. PristineEdge made our new house feel truly ours with their thorough move-in cleaning service. Every room was sparkling when we arrived with our furniture."
  },
  {
    name: "Mark Johnson",
    location: "Cedar Grove",
    service: "Post-Construction",
    rating: 5,
    date: "September 2025",
    text: "After a major kitchen renovation, I called PristineEdge for help. They sent a team of four who worked tirelessly to remove all the construction dust and debris. By the end of the day, my kitchen looked magazine-worthy. Incredible work!"
  },
]

const stats = [
  { value: "500+", label: "5-Star Reviews" },
  { value: "99%", label: "Would Recommend" },
  { value: "4.9", label: "Average Rating" },
]

export default function TestimonialsPage() {
  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl tracking-wide text-primary-foreground mb-6">
              WHAT OUR CLIENTS SAY
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-12">
              Do not just take our word for it. Read real reviews from real customers who have experienced the PristineEdge difference.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-4xl lg:text-5xl font-bold text-accent mb-2">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="flex flex-col p-8 border border-border bg-card hover:border-accent transition-colors"
              >
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-accent/30 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-muted-foreground leading-relaxed flex-grow mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <div className="w-12 h-12 bg-accent/10 flex items-center justify-center">
                    <User className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>

                {/* Service & Date */}
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-border">
                  <span className="text-xs text-accent font-medium">{testimonial.service}</span>
                  <span className="text-xs text-muted-foreground">{testimonial.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">
              READY TO EXPERIENCE THE DIFFERENCE?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Join thousands of satisfied customers who trust PristineEdge for their cleaning needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
                <Link href="/contact#booking">Book Cleaning Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-semibold px-8 h-14 text-base">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-semibold px-8 h-14 text-base">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
