import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check, HelpCircle } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Pricing | PristineEdge Cleaning",
  description: "Transparent pricing for all our cleaning services. Get affordable residential, deep cleaning, office, and move-in/out cleaning services.",
}

const pricingPlans = [
  {
    name: "Standard Cleaning",
    description: "Perfect for regular home maintenance",
    startingPrice: 90,
    unit: "per visit",
    features: [
      "Dusting all surfaces",
      "Vacuuming & mopping",
      "Kitchen cleaning",
      "Bathroom sanitization",
      "Trash removal",
      "Bed making"
    ],
    popular: false
  },
  {
    name: "Deep Cleaning",
    description: "Thorough top-to-bottom cleaning",
    startingPrice: 150,
    unit: "per visit",
    features: [
      "All standard cleaning tasks",
      "Inside appliances",
      "Baseboard cleaning",
      "Grout scrubbing",
      "Window sill cleaning",
      "Cabinet interiors"
    ],
    popular: true
  },
  {
    name: "Office Cleaning",
    description: "Keep your workspace pristine",
    startingPrice: 120,
    unit: "per visit",
    features: [
      "Desk sanitization",
      "Common area cleaning",
      "Restroom deep clean",
      "Floor care",
      "Trash management",
      "After-hours available"
    ],
    popular: false
  },
  {
    name: "Move-Out Cleaning",
    description: "Leave your space spotless",
    startingPrice: 180,
    unit: "per visit",
    features: [
      "Complete appliance cleaning",
      "Cabinet wipe-down",
      "Bathroom deep clean",
      "Window cleaning",
      "Baseboard detailing",
      "Deposit guarantee*"
    ],
    popular: false
  },
]

const additionalServices = [
  { service: "Airbnb Turnover", price: "From $80" },
  { service: "Post-Construction", price: "Custom Quote" },
  { service: "Carpet Cleaning", price: "From $50/room" },
  { service: "Window Cleaning", price: "From $5/window" },
  { service: "Laundry Service", price: "From $25/load" },
  { service: "Oven Deep Clean", price: "$35" },
]

const faqs = [
  {
    question: "How do you determine the final price?",
    answer: "Final pricing depends on the size of your space, level of cleaning required, and any additional services. We provide free estimates before any work begins."
  },
  {
    question: "Do you offer discounts for recurring services?",
    answer: "Yes! We offer 10% off for weekly cleanings, 5% off for bi-weekly cleanings, and special rates for monthly maintenance plans."
  },
  {
    question: "What forms of payment do you accept?",
    answer: "We accept all major credit cards, debit cards, cash, and digital payments including Venmo and Zelle."
  },
  {
    question: "Is there a satisfaction guarantee?",
    answer: "Absolutely! If you are not completely satisfied with our cleaning, we will return within 24 hours to address any concerns at no additional charge."
  },
]

export default function PricingPage() {
  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl tracking-wide text-primary-foreground mb-6">
              SIMPLE, TRANSPARENT PRICING
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              No hidden fees, no surprises. Just honest pricing for exceptional cleaning services.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.name} 
                className={`relative flex flex-col p-8 border ${
                  plan.popular 
                    ? "border-accent bg-accent/5" 
                    : "border-border bg-card"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-accent text-accent-foreground text-xs font-semibold px-4 py-1">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm text-muted-foreground">From</span>
                    <span className="text-4xl font-bold text-foreground">${plan.startingPrice}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.unit}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  asChild 
                  className={`w-full font-semibold ${
                    plan.popular 
                      ? "bg-accent hover:bg-accent/90 text-accent-foreground" 
                      : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  <Link href="/contact#booking">Book Cleaning</Link>
                </Button>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            * Prices are starting rates. Final quote based on home size and condition.
          </p>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">ADDITIONAL SERVICES</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Customize your cleaning with these add-on services.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-background border border-border">
              {additionalServices.map((item, index) => (
                <div 
                  key={item.service}
                  className={`flex justify-between items-center p-4 ${
                    index !== additionalServices.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="font-medium text-foreground">{item.service}</span>
                  <span className="text-accent font-semibold">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">FREQUENTLY ASKED QUESTIONS</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Have questions about our pricing? We have answers.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-6 border border-border">
                <div className="flex gap-4">
                  <HelpCircle className="h-6 w-6 text-accent shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-primary-foreground mb-4">
              READY TO GET STARTED?
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Contact us today for a free, no-obligation quote tailored to your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
                <Link href="/contact#booking">Book Cleaning Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 h-14 text-base">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
