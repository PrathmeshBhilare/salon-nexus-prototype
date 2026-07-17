import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/55 to-primary/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-primary-foreground">
          <p className="animate-fade-up flex items-center gap-2 text-xs font-medium uppercase tracking-extra text-primary-foreground/80">
            <Sparkles className="size-4" />
            SoHo · New York City
          </p>
          <h1
            className="animate-fade-up font-display text-5xl font-medium leading-[1.05] text-balance sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            Hair that moves like light.
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-lg text-base leading-relaxed text-primary-foreground/85 sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            A boutique salon for cuts, balayage, and color crafted to feel
            effortless. Step in, slow down, and leave glowing.
          </p>
          <div
            className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "360ms" }}
          >
            <Button
              asChild
              size="lg"
              className="rounded-full bg-gold text-primary hover:bg-gold/90"
            >
              <a href="#book">
                Book your visit
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href="#services">View services</a>
            </Button>
          </div>

          <div
            className="animate-fade-up mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-primary-foreground/80"
            style={{ animationDelay: "480ms" }}
          >
            <div>
              <p className="font-display text-2xl font-semibold text-primary-foreground">
                4.9★
              </p>
              <p className="text-xs uppercase tracking-wide">
                680+ reviews
              </p>
            </div>
            <div className="h-10 w-px bg-primary-foreground/25" />
            <div>
              <p className="font-display text-2xl font-semibold text-primary-foreground">
                15 yrs
              </p>
              <p className="text-xs uppercase tracking-wide">of craft</p>
            </div>
            <div className="h-10 w-px bg-primary-foreground/25" />
            <div>
              <p className="font-display text-2xl font-semibold text-primary-foreground">
                Eco
              </p>
              <p className="text-xs uppercase tracking-wide">clean brands</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-primary-foreground/70 sm:flex">
        <span className="text-[10px] uppercase tracking-extra">Scroll</span>
        <span className="h-10 w-px animate-pulse bg-primary-foreground/50" />
      </div>
    </section>
  );
}
