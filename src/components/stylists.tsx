import { Reveal } from "@/components/reveal";
import { stylists } from "@/lib/salon";

export function Stylists() {
  return (
    <section id="stylists" className="bg-background py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-extra text-gold-deep">
            The team
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-balance sm:text-5xl">
            Meet your stylists
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            A small, senior team — each with a craft worth booking for.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stylists.map((stylist, i) => (
            <Reveal key={stylist.name} delay={i * 100}>
              <div className="group flex h-full flex-col items-center rounded-2xl border border-border bg-card p-7 text-center transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-gold/30 to-accent text-2xl font-semibold text-gold-deep">
                  {stylist.initials}
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">
                  {stylist.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold-deep">
                  {stylist.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {stylist.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
