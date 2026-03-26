import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Home, 
  Sparkles, 
  Building2, 
  Truck, 
  BedDouble, 
  HardHat,
  Check,
  ArrowRight
} from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Services | PristineEdge Cleaning",
  description: "Comprehensive cleaning services including residential, deep cleaning, office cleaning, move-in/out, Airbnb turnover, and post-construction cleaning.",
}

const services = [
  {
    id: "residential",
    icon: Home,
    title: "Residential Cleaning",
    description: "Keep your home fresh and inviting with our regular residential cleaning service. Our experienced team handles all the routine cleaning tasks so you can enjoy a spotless living space without lifting a finger.",
    features: [
      "Dusting all surfaces and furniture",
      "Vacuuming carpets and mopping floors",
      "Kitchen cleaning including counters and appliances",
      "Bathroom sanitation and disinfection",
      "Bedroom tidying and bed making",
      "Trash removal and recycling"
    ],
    benefits: [
      "Flexible weekly, bi-weekly, or monthly schedules",
      "Consistent team assigned to your home",
      "Customizable cleaning checklist"
    ]
  },
  {
    id: "deep",
    icon: Sparkles,
    title: "Deep Cleaning",
    description: "When regular cleaning is not enough, our deep cleaning service tackles the dirt and grime that builds up over time. Perfect for seasonal cleaning, special occasions, or preparing your home for guests.",
    features: [
      "Detailed baseboard and crown molding cleaning",
      "Inside and behind appliances",
      "Grout and tile scrubbing",
      "Window sill and track cleaning",
      "Light fixture and ceiling fan dusting",
      "Cabinet interior cleaning"
    ],
    benefits: [
      "Thorough top-to-bottom cleaning",
      "Extends time between regular cleanings",
      "Eliminates hidden allergens and bacteria"
    ]
  },
  {
    id: "office",
    icon: Building2,
    title: "Office Cleaning",
    description: "Create a professional, healthy work environment with our commercial cleaning services. We work around your business hours to minimize disruption while maximizing cleanliness.",
    features: [
      "Workstation and desk sanitization",
      "Common area and break room cleaning",
      "Restroom deep cleaning and restocking",
      "Floor care including carpet and hard surfaces",
      "Trash and recycling management",
      "Window and glass cleaning"
    ],
    benefits: [
      "After-hours cleaning available",
      "Reduces sick days and improves productivity",
      "Professional appearance for clients and employees"
    ]
  },
  {
    id: "moveinout",
    icon: Truck,
    title: "Move-In / Move-Out Cleaning",
    description: "Starting fresh in a new place or leaving your old home spotless? Our move-in/out cleaning ensures every corner is pristine, helping tenants get their deposits back and landlords prepare for new occupants.",
    features: [
      "Complete appliance interior cleaning",
      "Cabinet and closet wipe-down",
      "Thorough bathroom sanitization",
      "Window and blind cleaning",
      "Baseboard and trim detailing",
      "Carpet deep cleaning available"
    ],
    benefits: [
      "Helps secure full security deposit return",
      "Move-in ready homes for new occupants",
      "Satisfies landlord inspection requirements"
    ]
  },
  {
    id: "airbnb",
    icon: BedDouble,
    title: "Airbnb Turnover Cleaning",
    description: "Keep your short-term rental running smoothly with our fast, reliable turnover cleaning. We understand the importance of quick turnarounds and consistent quality for maintaining your property ratings.",
    features: [
      "Complete linen change and bed making",
      "Kitchen reset and appliance cleaning",
      "Bathroom deep clean and restocking",
      "Surface sanitization throughout",
      "Trash removal and supply check",
      "Welcome setup for guests"
    ],
    benefits: [
      "Same-day turnaround available",
      "Checklist verified cleaning",
      "Helps maintain 5-star reviews"
    ]
  },
  {
    id: "construction",
    icon: HardHat,
    title: "Post-Construction Cleaning",
    description: "Renovation complete but covered in dust? Our post-construction cleaning removes all traces of construction debris, leaving your newly renovated space ready to enjoy.",
    features: [
      "Construction dust and debris removal",
      "Paint splatter and adhesive cleaning",
      "Air vent and duct cleaning",
      "Window and glass polishing",
      "Fixture and hardware cleaning",
      "Final detail and touch-up cleaning"
    ],
    benefits: [
      "Multi-phase cleaning available",
      "Proper disposal of construction waste",
      "Brings out the beauty of your renovation"
    ]
  },
]

export default function ServicesPage() {
  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl tracking-wide text-primary-foreground mb-6">
              OUR SERVICES
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              From routine home maintenance to specialized cleaning solutions, we offer comprehensive services designed to meet your unique needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div 
                key={service.id} 
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 bg-accent/10 flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">{service.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                      <Link href="/contact#booking">
                        Book Cleaning <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="font-semibold">
                      <Link href="/contact">
                        Get Quote
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className={`bg-secondary p-8 lg:p-10 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="mb-8">
                    <h3 className="font-semibold text-foreground mb-4">What&apos;s Included:</h3>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-foreground mb-4">Benefits:</h3>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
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
              NOT SURE WHICH SERVICE YOU NEED?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Contact us for a free consultation. We will help you choose the right cleaning solution for your space.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
                <Link href="/contact#booking">Book Cleaning Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-semibold px-8 h-14 text-base">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-semibold px-8 h-14 text-base">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
