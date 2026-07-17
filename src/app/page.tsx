import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Stylists } from "@/components/stylists";
import { Gallery } from "@/components/gallery";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { Booking } from "@/components/booking";
import { Footer } from "@/components/footer";
import { contactInfo } from "@/lib/salon";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="font-body">
      <Header />
      <Hero />
      <About />
      <Services />
      <Stylists />
      <Gallery />
      <Testimonials />
      <Faq />
      <Booking />

      <section id="contact" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="flex items-center gap-4">
            <MapPin className="size-6 shrink-0 text-gold" />
            <div>
              <p className="text-xs uppercase tracking-wide text-primary-foreground/60">
                Visit
              </p>
              <p className="text-sm">{contactInfo.address}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="size-6 shrink-0 text-gold" />
            <div>
              <p className="text-xs uppercase tracking-wide text-primary-foreground/60">
                Call
              </p>
              <a
                href={`tel:${contactInfo.phone.replace(/[^\d+]/g, "")}`}
                className="text-sm transition-opacity hover:opacity-80"
              >
                {contactInfo.phone}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Mail className="size-6 shrink-0 text-gold" />
            <div>
              <p className="text-xs uppercase tracking-wide text-primary-foreground/60">
                Email
              </p>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-sm transition-opacity hover:opacity-80"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/15">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 px-4 py-12 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <div>
              <p className="font-display text-3xl font-semibold">
                Ready for your glow-up?
              </p>
              <p className="text-sm text-primary-foreground/70">
                Appointments fill fast — secure your spot today.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-gold text-primary hover:bg-gold/90"
            >
              <a href="#book">
                Book now
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
