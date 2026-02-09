import {
  IconHome,
  IconMapPin,
  IconPhone,
  IconMail,
  IconBuildingEstate,
  IconTree,
  IconUsers,
  IconClock,
  IconFileDescription,
  IconArrowRight,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    icon: IconBuildingEstate,
    title: "Property Development",
    description:
      "From land acquisition to completed homes, we manage every stage of the development process with precision and care.",
  },
  {
    icon: IconTree,
    title: "Land Sourcing",
    description:
      "Actively seeking land opportunities across the East Midlands. We handle all planning applications and due diligence.",
  },
  {
    icon: IconFileDescription,
    title: "Planning Expertise",
    description:
      "Full planning application management. We navigate the complexities so you don't have to.",
  },
  {
    icon: IconClock,
    title: "Fast Completion",
    description:
      "Streamlined processes mean quicker turnaround times. We respect your time and investment.",
  },
];

const stats = [
  { value: "East Midlands", label: "Region Focus" },
  { value: "Full Service", label: "Land to Completion" },
  { value: "Fast", label: "Turnaround" },
];

export default function MarketingDemo() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <IconHome className="h-8 w-8 text-emerald-600" />
            <span className="text-xl font-bold tracking-tight">
              Orchard Hill Homes
            </span>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
            <a href="tel:07345200977">
              <IconPhone className="mr-2 h-4 w-4" />
              Call Now
            </a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-background to-background dark:from-emerald-950/20" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM0YWRlODAiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              <IconMapPin className="mr-2 h-4 w-4" />
              Property Developer & Land Sourcer · East Midlands
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Building Quality Homes,{" "}
              <span className="text-emerald-600">Sourcing Prime Land</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              From identifying the perfect plot to handing over the keys, Orchard Hill Homes 
              delivers exceptional property development services across the East Midlands. 
              Fast completion. All planning handled.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 sm:w-auto" asChild>
                <a href="tel:07345200977">
                  <IconPhone className="mr-2 h-5 w-5" />
                  07345 200 977
                </a>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <a href="mailto:info@orchardhillhomes.co.uk">
                  <IconMail className="mr-2 h-5 w-5" />
                  Get in Touch
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-emerald-600 md:text-3xl">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            End-to-end property development and land sourcing services, 
            tailored to meet your investment goals
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.title} className="border-muted transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
                  <service.icon className="h-7 w-7 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About / CTA Section */}
      <section id="about" className="bg-emerald-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
                Currently Sourcing Land Across the East Midlands
              </h2>
              <p className="mb-6 text-lg text-emerald-100">
                Whether you're a landowner looking to sell, an investor seeking opportunities, 
                or a homebuyer interested in quality new builds, we'd love to hear from you.
              </p>
              <ul className="mb-8 space-y-3">
                <li className="flex items-center gap-3">
                  <IconUsers className="h-5 w-5 text-emerald-200" />
                  <span>Transparent partnerships with landowners</span>
                </li>
                <li className="flex items-center gap-3">
                  <IconFileDescription className="h-5 w-5 text-emerald-200" />
                  <span>All planning applications handled in-house</span>
                </li>
                <li className="flex items-center gap-3">
                  <IconClock className="h-5 w-5 text-emerald-200" />
                  <span>Fast, efficient completion timelines</span>
                </li>
              </ul>
              <Button size="lg" variant="secondary" className="bg-white text-emerald-700 hover:bg-emerald-50" asChild>
                <a href="tel:07345200977">
                  Discuss Your Land
                  <IconArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-emerald-500/50 p-8 backdrop-blur">
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <IconBuildingEstate className="mb-6 h-24 w-24 text-white/80" />
                  <p className="text-xl font-semibold">
                    Quality Homes. Prime Locations. Professional Service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Get in Touch
          </h2>
          <p className="mb-12 text-lg text-muted-foreground">
            Ready to discuss your land or property needs? Contact us today.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <Card className="border-muted">
              <CardContent className="flex flex-col items-center p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                  <IconPhone className="h-7 w-7 text-emerald-600" />
                </div>
                <h3 className="mb-2 font-semibold">Call Us</h3>
                <a
                  href="tel:07345200977"
                  className="text-lg text-emerald-600 hover:underline"
                >
                  07345 200 977
                </a>
              </CardContent>
            </Card>
            <Card className="border-muted">
              <CardContent className="flex flex-col items-center p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                  <IconMail className="h-7 w-7 text-emerald-600" />
                </div>
                <h3 className="mb-2 font-semibold">Email Us</h3>
                <a
                  href="mailto:info@orchardhillhomes.co.uk"
                  className="text-lg text-emerald-600 hover:underline"
                >
                  info@orchardhillhomes.co.uk
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <IconHome className="h-6 w-6 text-emerald-600" />
              <span className="font-semibold">Orchard Hill Homes Ltd</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <IconMapPin className="h-4 w-4" />
              Property Developer & Land Sourcer · East Midlands
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Orchard Hill Homes Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
