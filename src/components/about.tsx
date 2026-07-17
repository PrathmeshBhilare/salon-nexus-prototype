import { Reveal } from "@/components/reveal";
import { Leaf, Scissors, Heart } from "lucide-react";

const values = [
  {
    icon: Scissors,
    title: "Precision craft",
    text: "Every cut and color is built around your features, texture, and the way you live.",
  },
  {
    icon: Leaf,
    title: "Clean & conscious",
    text: "We use Oribe, Kérastase, and Aveda — professional, cruelty-free, and kind to hair.",
  },
  {
    icon: Heart,
    title: "Calm experience",
    text: "A quiet, considered space where the appointment feels like a small retreat.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"
                alt="Stylist working on a client"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl bg-card p-5 shadow-xl sm:block lg:-right-6">
              <p className="font-display text-3xl font-semibold text-gold-deep">
                15+
              </p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Years in Mumbai
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-sm font-medium uppercase tracking-extra text-gold-deep">
            Our studio
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-balance sm:text-5xl">
            A modern salon with a quiet, luxurious soul.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Lumière began with a simple belief: great hair should feel like you,
            only more alive. Our team blends editorial technique with a warm,
            unhurried approach — so you leave with movement, shine, and
            confidence that lasts.
          </p>

          <div className="mt-8 space-y-5">
            {values.map((v) => (
              <div key={v.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <v.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {v.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
