export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Stylists", href: "#stylists" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export type Service = {
  name: string;
  description: string;
  price: string;
  duration: string;
};

export const services: Service[] = [
  {
    name: "Signature Haircut",
    description:
      "Consultation, precision cut, wash, and finish tailored to your face shape and lifestyle.",
    price: "from ₹1,200",
    duration: "60 min",
  },
  {
    name: "Balayage & Highlights",
    description:
      "Hand-painted, sun-kissed dimension with a gloss treatment for luminous, lived-in color.",
    price: "from ₹3,500",
    duration: "180 min",
  },
  {
    name: "Color & Gloss",
    description:
      "Full coverage or creative color with a bespoke toner to reveal your perfect shade.",
    price: "from ₹2,000",
    duration: "120 min",
  },
  {
    name: "Blowout & Styling",
    description:
      "Salon-grade blow-dry, curls, or an updo for events, photoshoots, or a fresh confidence boost.",
    price: "from ₹900",
    duration: "45 min",
  },
  {
    name: "Keratin Smoothing",
    description:
      "Frizz-reducing treatment that leaves hair silky, manageable, and easy to style for weeks.",
    price: "from ₹4,500",
    duration: "150 min",
  },
  {
    name: "Bridal & Events",
    description:
      "On-site or in-salon bridal hair, trials, and a full bridal party beauty experience.",
    price: "from ₹3,000",
    duration: "90 min",
  },
];

export type Stylist = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export const stylists: Stylist[] = [
  {
    name: "Élodie Laurent",
    role: "Master Colorist & Founder",
    bio: "20 years crafting bespoke color. Known for seamless balayage and a quietly luxurious finish.",
    initials: "EL",
  },
  {
    name: "Marcus Vale",
    role: "Creative Director",
    bio: "Editorial precision cuts and razor-sharp shapes inspired by fashion week runways.",
    initials: "MV",
  },
  {
    name: "Sofia Reyes",
    role: "Senior Stylist",
    bio: "Texture specialist and updos for weddings, events, and the everyday glow-up.",
    initials: "SR",
  },
  {
    name: "Juno Park",
    role: "Color & Treatments",
    bio: "Keratin and gloss expert dedicated to healthy, mirror-shine, resilient hair.",
    initials: "JP",
  },
];

export const galleryImages: string[] = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=800&q=80",
];

export type Testimonial = {
  name: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Amara K.",
    quote:
      "The best cut of my life. Élodie truly listened and gave me something effortless yet elevated.",
    rating: 5,
  },
  {
    name: "Daniel R.",
    quote:
      "My balayage looks natural and grows out beautifully. The whole experience feels like a retreat.",
    rating: 5,
  },
  {
    name: "Priya S.",
    quote:
      "Sofia did my wedding hair and it stayed perfect all night. Booking again for every event.",
    rating: 5,
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Do I need to book in advance?",
    answer:
      "We recommend booking 1–2 weeks ahead, especially for color and weekend slots. Same-day appointments are sometimes available — just call us.",
  },
  {
    question: "Where are you located and is there parking?",
    answer:
      "We're in the heart of Bandra West, Mumbai, a short walk from the station. Street parking is limited, but paid lots are within a block.",
  },
  {
    question: "What brands do you use?",
    answer:
      "We use Oribe, Kerastase, and Aveda — professional, cruelty-free, and chosen for healthy, long-lasting results.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We kindly ask for 24 hours' notice. Cancellations within 24 hours may incur a 50% fee to respect our stylists' time.",
  },
];

export const contactInfo = {
  phone: "+91 98765 43210",
  email: "hello@lumiere.studio",
  address: "128 MG Road, Bandra West, Mumbai, MH",
  hours: [
    { day: "Tue – Fri", time: "10am – 8pm" },
    { day: "Saturday", time: "9am – 6pm" },
    { day: "Sunday", time: "11am – 5pm" },
    { day: "Monday", time: "Closed" },
  ],
};
