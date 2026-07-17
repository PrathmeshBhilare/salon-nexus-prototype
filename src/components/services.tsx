import { Reveal } from "@/components/reveal";
import { services } from "@/lib/salon";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="bg-muted/50 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-extra text-gold-deep">
            What we do
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-balance sm:text-5xl">
            Services & pricing
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Transparent starting prices. Final quotes are shared during your
            complimentary consultation.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.name} delay={i * 80}>
              <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">
                    {service.name}
                  </h3>
                  <span className="shrink-0 font-display text-lg font-semibold text-gold-deep">
                    {service.price}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                    <Clock className="size-3.5" />
                    {service.duration}
                  </span>
                  <Button
                    asChild
                    variant="link"
                    size="sm"
                    className="h-auto p-0 text-gold-deep"
                  >
                    <a href="#book">Book this</a>
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
