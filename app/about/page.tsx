import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Target, 
  Heart, 
  Eye,
  Users,
  Award,
  Clock,
  Sparkles
} from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | PristineEdge Cleaning",
  description: "Learn about PristineEdge Cleaning - our mission, values, and dedicated team committed to delivering exceptional cleaning services.",
}

const values = [
  {
    icon: Award,
    title: "Professionalism",
    description: "We maintain the highest standards in everything we do, from our communication to our cleaning quality."
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "Count on us to show up on time, every time, and deliver consistent results you can depend on."
  },
  {
    icon: Eye,
    title: "Attention to Detail",
    description: "No corner goes unchecked. We take pride in the small details that make a big difference."
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description: "Your happiness is our priority. We are not satisfied until you are completely delighted."
  },
]

const team = [
  {
    name: "Maria Santos",
    role: "Founder & CEO",
    bio: "With over 15 years in the cleaning industry, Maria founded PristineEdge to deliver premium cleaning services with a personal touch."
  },
  {
    name: "David Chen",
    role: "Operations Manager",
    bio: "David ensures every cleaning job runs smoothly, managing our team of professionals and maintaining quality standards."
  },
  {
    name: "Sarah Johnson",
    role: "Customer Relations",
    bio: "Sarah is your first point of contact, dedicated to understanding your needs and ensuring exceptional service."
  },
  {
    name: "Michael Rivera",
    role: "Lead Supervisor",
    bio: "Michael leads our cleaning teams in the field, training staff and ensuring every home meets our high standards."
  },
]

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "5,000+", label: "Happy Customers" },
  { value: "50+", label: "Team Members" },
  { value: "99%", label: "Satisfaction Rate" },
]

export default function AboutPage() {
  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl tracking-wide text-primary-foreground mb-6">
              ABOUT PRISTINEEDGE
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              More than just a cleaning company. We are your partners in creating clean, healthy, and welcoming spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent font-semibold mb-3 tracking-wide uppercase text-sm">Our Story</p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-6">
                BUILDING TRUST, ONE CLEAN AT A TIME
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  PristineEdge Cleaning was founded in 2015 with a simple mission: to provide exceptional cleaning services that truly make a difference in people&apos;s lives.
                </p>
                <p>
                  What started as a small team of dedicated cleaners has grown into a full-service cleaning company serving hundreds of homes and businesses across the greater metro area.
                </p>
                <p>
                  Our growth has been driven by one thing: our unwavering commitment to quality. We believe that a clean space is not just about appearance; it is about creating healthy environments where families thrive and businesses succeed.
                </p>
              </div>
            </div>
            <div className="bg-secondary p-10 lg:p-12">
              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-4xl lg:text-5xl font-bold text-accent mb-2">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col">
                <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver high-quality cleaning services with honesty, precision, and reliability. We strive to exceed expectations on every job, creating clean and healthy environments that enhance our clients&apos; quality of life.
                </p>
              </div>
              <div className="flex flex-col">
                <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mb-6">
                  <Sparkles className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted and respected cleaning service in our community, known for our exceptional quality, environmental responsibility, and the genuine care we show for every client and their space.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold mb-3 tracking-wide uppercase text-sm">Our Values</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">
              WHAT WE STAND FOR
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do, from how we treat our clients to how we clean their spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center p-6 border border-border hover:border-accent transition-colors">
                <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold mb-3 tracking-wide uppercase text-sm">Our Team</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-foreground mb-4">
              MEET THE PEOPLE BEHIND PRISTINEEDGE
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our leadership team brings decades of combined experience in the cleaning industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-background p-8 border border-border">
                <div className="w-20 h-20 bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <Users className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground text-center mb-1">{member.name}</h3>
                <p className="text-accent text-sm text-center mb-4">{member.role}</p>
                <p className="text-sm text-muted-foreground text-center leading-relaxed">{member.bio}</p>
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
              JOIN THE PRISTINEEDGE FAMILY
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Experience the difference that comes from working with a team that truly cares about your space.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 h-14 text-base">
                <Link href="/contact#booking">Book Cleaning Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 h-14 text-base">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 h-14 text-base">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
