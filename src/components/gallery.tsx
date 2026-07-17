"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { galleryImages } from "@/lib/salon";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="bg-muted/50 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-extra text-gold-deep">
            Portfolio
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-balance sm:text-5xl">
            Recent looks
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            A glimpse of the cuts, color, and finishes leaving our chairs.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {galleryImages.map((src, i) => (
            <Reveal
              key={src}
              delay={(i % 3) * 100}
              className={cn(i === 0 && "col-span-2 md:col-span-2 row-span-2")}
            >
              <button
                type="button"
                onClick={() => setActive(src)}
                className="group relative block w-full overflow-hidden rounded-2xl"
                aria-label="View image"
              >
                <img
                  src={src}
                  alt="Salon hair style"
                  loading="lazy"
                  className={cn(
                    "w-full object-cover transition-transform duration-500 group-hover:scale-105",
                    i === 0 ? "aspect-square" : "aspect-[4/5]"
                  )}
                />
                <span className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/20" />
                <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/85 text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="size-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-3xl border-0 bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">Gallery image</DialogTitle>
          {active && (
            <img
              src={active}
              alt="Salon hair style"
              className="mx-auto max-h-[85vh] w-auto rounded-2xl object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
