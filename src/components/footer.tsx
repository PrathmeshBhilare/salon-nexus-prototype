import { Scissors } from "lucide-react";
import { contactInfo, navLinks } from "@/lib/salon";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary-foreground text-primary">
              <Scissors className="size-4" />
            </span>
            <span className="font-display text-2xl font-semibold">Lumière</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            A boutique hair studio in SoHo where craft, calm, and care come
            together for hair that feels like you.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold">Visit</h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
            <li>{contactInfo.address}</li>
            <li>
              <a
                href={`tel:${contactInfo.phone.replace(/[^\d+]/g, "")}`}
                className="transition-colors hover:text-primary-foreground"
              >
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contactInfo.email}`}
                className="transition-colors hover:text-primary-foreground"
              >
                {contactInfo.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Lumière Hair Studio. All rights reserved.</p>
          <p>Designed with care in New York City.</p>
        </div>
      </div>
    </footer>
  );
}
