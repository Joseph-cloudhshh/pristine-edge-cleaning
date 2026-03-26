import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { 
  Home, 
  Sparkles, 
  Building2, 
  Truck, 
  BedDouble, 
  HardHat,
  Shield,
  Leaf,
  Award,
  Calendar,
  DollarSign,
  BadgeCheck,
  ArrowRight,
  Star,
  ClipboardList,
  CalendarCheck,
  SprayCan,
  PartyPopper
} from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Residential Cleaning",
    description: "Regular home cleaning to keep your living spaces fresh and spotless.",
    href: "/services#residential"
  },
  {
    icon: Sparkles,
    title: "Deep Cleaning",
    description: "Intensive cleaning for those hard-to-reach areas and stubborn grime.",
    href: "/services#deep"
  },
  {
    icon: Building2,
    title: "Office Cleaning",
    description: "Professional cleaning services for businesses of all sizes.",
    href: "/services#office"
  },
  {
    icon: Truck,
    title: "Move-In/Out Cleaning",
    description: "Thorough cleaning for tenants, landlords, and property managers.",
    href: "/services#moveinout"
  },
  {
    icon: BedDouble,
    title: "Airbnb Cleaning",
    description: "Fast turnover cleaning for short-term rental properties.",
    href: "/services#airbnb"
  },
  {
    icon: HardHat,
    title: "Post-Construction",
    description: "Debris removal and detailed cleaning after renovation projects.",
    href: "/services#construction"
  },
]

const benefits = [
  { icon: BadgeCheck, title: "Trusted Professionals", description: "Background-checked and trained cleaning experts" },
  { icon: Leaf, title: "Eco-Friendly Products", description: "Safe for your family and the environment" },
  { icon: Award, title: "100% Satisfaction", description: "We guarantee spotless results every time" },
  { icon: Calendar, title: "Flexible Scheduling", description: "Book at times that work for you" },
  { icon: DollarSign, title: "Affordable Rates", description: "Competitive pricing with no hidden fees" },
  { icon: Shield, title: "Fully Insured", description: "Complete peace of mind for your property" },
]

const steps = [
  { 
    number: "01", 
    icon: ClipboardList,
    title: "Request a Quote", 
    description: "Tell us about your space and cleaning needs for a free estimate." 
  },
  { 
    number: "02", 
    icon: CalendarCheck,
    title: "Schedule Cleaning", 
    description: "Pick a date and time that works best for your schedule." 
  },
  { 
    number: "03", 
    icon: SprayCan,
    title: "We Clean Your Space", 
    description: "Our professional team arrives and delivers exceptional results." 
  },
  { 
    number: "04", 
    icon: PartyPopper,
    title: "Enjoy a Spotless Home", 
    description: "Relax and enjoy your freshly cleaned, pristine space." 
  },
]

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "Downtown",
    rating: 5,
    text: "Absolutely amazing service. My house has never looked this clean! The team was professional, punctual, and incredibly thorough."
  },
  {
    name: "James Rodriguez",
    location: "Westside",
    rating: 5,
    text: "The cleaners were professional, fast, and extremely detailed. I have been using PristineEdge for 6 months and could not be happier."
  },
  {
    name: "Emily Chen",
    location: "Northgate",
    rating: 5,
    text: "Best cleaning service in the area. They transformed my post-renovation home into a livable space in just one day!"
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Promo Banner */}
      <div className="bg-accent text-accent-foreground text-center py-3 px-4 mt-20">
        <p className="text-sm font-medium">
          New Customer Special: Get 10% OFF your first cleaning! Use code: PRISTINE10
        </p>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-cleaning.jpg"
            alt="Professional cleaning service"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl lg:text-7xl tracking-wide text-primary-foreground leading-tight mb-6">
              PROFESSIONAL CLEANING DONE RIGHT
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Reliable residential and commercial cleaning services you can trust. Spotless results every time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 h-14 text-base">
                <Link href="/contact#booking">Book Cleaning</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold mb-3 tracking-wide uppercase text-sm">Our Services</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">
              CLEANING SOLUTIONS FOR EVERY NEED
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From regular home maintenance to specialized deep cleaning, we offer comprehensive services tailored to your requirements.
            </p>
          </div>

          <div className="text-center mb-12">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
              <Link href="/contact#booking">Book Your Cleaning Today</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link 
                key={service.title} 
                href={service.href}
                className="group p-8 bg-card border border-border hover:border-accent hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                  <service.icon className="h-7 w-7 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <span className="inline-flex items-center text-accent font-medium text-sm group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="h-4 w-4 ml-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold mb-3 tracking-wide uppercase text-sm">Why Choose Us</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">
              THE PRISTINEEDGE DIFFERENCE
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We go above and beyond to deliver exceptional cleaning services that exceed your expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-4">
                <div className="w-12 h-12 bg-accent/10 flex items-center justify-center shrink-0">
                  <benefit.icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
              <Link href="/contact#booking">Book Cleaning Now</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold mb-3 tracking-wide uppercase text-sm">How It Works</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">
              SIMPLE STEPS TO A CLEANER SPACE
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Getting your space professionally cleaned has never been easier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary mx-auto flex items-center justify-center mb-6">
                    <step.icon className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <span className="text-5xl font-bold text-accent/20">{step.number}</span>
                  <h3 className="text-lg font-semibold text-foreground mt-2 mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] border-t-2 border-dashed border-border" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
              <Link href="/contact#booking">Book Your Cleaning</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold mb-3 tracking-wide uppercase text-sm">Testimonials</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-primary-foreground mb-4">
              WHAT OUR CLIENTS SAY
            </h2>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              Do not just take our word for it. Here is what our satisfied customers have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-primary-foreground/5 p-8 border border-primary-foreground/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-primary-foreground/90 mb-6 leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-primary-foreground">{testimonial.name}</p>
                  <p className="text-sm text-primary-foreground/60">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8">
              <Link href="/testimonials">Read More Reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">
              READY FOR A SPOTLESS HOME?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Let us handle the cleaning so you can focus on what matters most. Book your cleaning today and experience the PristineEdge difference.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
                <Link href="/contact#booking">Book Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-semibold px-8 h-14 text-base">
                <Link href="/contact">Get Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
