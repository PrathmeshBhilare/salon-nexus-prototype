"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal } from "@/components/reveal";
import { contactInfo, services } from "@/lib/salon";

type Errors = Partial<Record<"name" | "email" | "phone" | "service", string>>;

export function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (!form.phone.trim()) next.phone = "Please enter a phone number.";
    if (!form.service) next.service = "Please choose a service.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  return (
    <section id="book" className="bg-background py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
        <Reveal className="flex flex-col justify-center">
          <p className="text-sm font-medium uppercase tracking-extra text-gold-deep">
            Reserve your chair
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-balance sm:text-5xl">
            Book an appointment
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            Tell us a little about what you'd like. We'll confirm your time by
            email within a few hours.
          </p>

          <div className="mt-8 space-y-4 text-sm">
            <a
              href={`tel:${contactInfo.phone.replace(/[^\d+]/g, "")}`}
              className="flex items-center gap-3 text-foreground/80 transition-colors hover:text-primary"
            >
              <Phone className="size-4 text-gold-deep" />
              {contactInfo.phone}
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-3 text-foreground/80 transition-colors hover:text-primary"
            >
              <Mail className="size-4 text-gold-deep" />
              {contactInfo.email}
            </a>
            <p className="flex items-center gap-3 text-foreground/80">
              <MapPin className="size-4 text-gold-deep" />
              {contactInfo.address}
            </p>
            <div className="flex items-start gap-3 text-foreground/80">
              <Clock className="mt-0.5 size-4 text-gold-deep" />
              <div>
                {contactInfo.hours.map((h) => (
                  <p key={h.day} className="flex justify-between gap-6">
                    <span className="text-muted-foreground">{h.day}</span>
                    <span>{h.time}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="size-14 text-gold-deep" />
                <h3 className="mt-5 font-display text-2xl font-semibold">
                  Thank you, {form.name.split(" ")[0]}!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Your request for{" "}
                  <span className="font-medium text-foreground">
                    {services.find((s) => s.name === form.service)?.name ?? form.service}
                  </span>{" "}
                  is in. We'll email you at{" "}
                  <span className="font-medium text-foreground">
                    {form.email}
                  </span>{" "}
                  to confirm your time.
                </p>
                <Button
                  variant="outline"
                  className="mt-7 rounded-full"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      service: "",
                      date: "",
                      message: "",
                    });
                  }}
                >
                  Book another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      placeholder="(212) 555-0100"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && (
                      <p className="text-xs text-destructive">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Service</Label>
                    <Select
                      value={form.service}
                      onValueChange={(v) => update("service", v)}
                    >
                      <SelectTrigger
                        className={errors.service ? "border-destructive" : ""}
                        aria-invalid={!!errors.service}
                      >
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((s) => (
                          <SelectItem key={s.name} value={s.name}>
                            {s.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.service && (
                      <p className="text-xs text-destructive">
                        {errors.service}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred date</Label>
                    <div className="relative">
                      <CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="date"
                        type="date"
                        className="pl-9"
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Notes (optional)</Label>
                  <Textarea
                    id="message"
                    placeholder="Hair history, inspiration, or anything we should know."
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-full bg-gold text-primary hover:bg-gold/90"
                >
                  Request appointment
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  We'll confirm availability by email — no payment required now.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
