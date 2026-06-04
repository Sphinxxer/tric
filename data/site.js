import {
  BadgeCheck,
  CalendarClock,
  Camera,
  Car,
  CheckCircle2,
  Clock,
  Droplets,
  Dumbbell,
  HeartPulse,
  LifeBuoy,
  MapPin,
  MessageCircle,
  ParkingCircle,
  ShieldCheck,
  ShowerHead,
  Star,
  Target,
  Trophy,
  Users,
  Waves,
} from "lucide-react";

export const academy = {
  name: "TRIC Sports Academy",
  location: "Tirupur",
  phone: "+91 98765 43210",
  whatsapp:
    "https://wa.me/919876543210?text=Hi%20TRIC%20Sports%20Academy%2C%20I%20would%20like%20to%20enquire%20about%20swimming%20programs.",
  email: "hello@tricsportsacademy.com",
  address: "TRIC Sports Academy, Tirupur, Tamil Nadu",
  directionsUrl: "https://maps.google.com/?q=TRIC%20Sports%20Academy%20Tirupur",
  timings: "5:30 AM – 7:00 PM",
  days: "Tuesday – Sunday",
  hourlyAccess: "Available based on pool schedule",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/facilities", label: "Facilities" },
  { href: "/about", label: "About" },
  { href: "/apply", label: "Apply" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  {
    icon: Trophy,
    value: "10+ Years",
    label: "Coaching Experience",
    detail: "A decade of helping swimmers learn, practice, and improve.",
  },
  {
    icon: Users,
    value: "15,000+",
    label: "Students Coached",
    detail: "Experience across beginners, students, regular learners, and fitness swimmers.",
  },
  {
    icon: Waves,
    value: "25m",
    label: "Professional Pool",
    detail: "A 25-metre pool for lessons, laps, and regular practice.",
  },
  {
    icon: Clock,
    value: "5:30 AM – 7 PM",
    label: "Tuesday – Sunday",
    detail: "Open Tuesday – Sunday from 5:30 AM to 7:00 PM.",
  },
];

export const whyTric = [
  {
    icon: ShieldCheck,
    title: "Coach-Led Sessions",
    description:
      "Training and practice happen with guidance, supervision, and a focus on steady improvement.",
  },
  {
    icon: Droplets,
    title: "Clean Pool Environment",
    description:
      "A maintained water filtration system supports a cleaner swimming experience.",
  },
  {
    icon: Users,
    title: "Parent-Friendly Setup",
    description:
      "Seating areas make it easier for parents to wait comfortably during classes.",
  },
  {
    icon: LifeBuoy,
    title: "Safety-Conscious Facility",
    description:
      "Supervision and safety equipment help create a responsible swimming environment.",
  },
];

export const programs = [
  {
    id: "summer",
    icon: CalendarClock,
    title: "Summer Swimming Classes",
    type: "3-month summer program",
    description:
      "For students joining the 3-month summer program to learn the basics and build water confidence.",
    bestFor: [
      "Students and beginners",
      "Water confidence",
      "Basic swimming skills",
      "Summer activity",
    ],
    microcopy: "Best for students joining the 3-month summer swimming program.",
    cta: "Apply for Summer Class",
    href: "/apply/summer",
  },
  {
    id: "membership",
    icon: Dumbbell,
    title: "Membership Classes",
    type: "Monthly / regular training",
    description:
      "For regular swimmers who want consistent coaching, practice, and progress.",
    bestFor: [
      "Regular learners and fitness swimmers",
      "Monthly practice",
      "Skill improvement",
      "Training routine",
    ],
    microcopy: "Best for regular swimmers and monthly training.",
    cta: "Apply for Membership",
    href: "/apply/membership",
  },
  {
    id: "hourly",
    icon: Clock,
    title: "Hourly Pool Access",
    type: "Hourly access",
    description:
      "For casual swimming, trial visits, fitness swimming, or practice based on availability.",
    bestFor: [
      "Short visits and casual practice",
      "Fitness swimming",
      "Short pool sessions",
      "Independent practice",
    ],
    microcopy: "Best for casual practice, trial visits, or fitness swimming.",
    cta: "Enquire for Hourly Access",
    href: "/apply/hourly",
  },
];

export const learningLevels = [
  {
    step: "01",
    title: "Water Comfort",
    description: "Helping beginners feel comfortable and relaxed in the pool.",
  },
  {
    step: "02",
    title: "Floating & Breathing",
    description:
      "Building balance, breath control, and basic movement in water.",
  },
  {
    step: "03",
    title: "Basic Stroke Learning",
    description:
      "Introducing guided swimming movements and early stroke technique.",
  },
  {
    step: "04",
    title: "Skill Improvement",
    description:
      "Improving confidence, stamina, and control through regular practice.",
  },
  {
    step: "05",
    title: "Consistent Practice",
    description:
      "Supporting regular swimmers who want progress, fitness, and routine.",
  },
];

export const facilities = [
  {
    icon: Waves,
    title: "25m International-Standard Pool",
    description:
      "A professional pool length suitable for structured training and regular practice.",
  },
  {
    icon: Droplets,
    title: "Water Filtration",
    description:
      "A maintained filtration system supports a cleaner swimming environment.",
  },
  {
    icon: ShieldCheck,
    title: "Coach Supervision",
    description:
      "Sessions are guided and supervised for better learning and safer practice.",
  },
  {
    icon: BadgeCheck,
    title: "Changing Rooms",
    description: "Dedicated changing spaces for a more comfortable visit.",
  },
  {
    icon: ShowerHead,
    title: "Showers",
    description:
      "Shower facilities are available for swimmers before and after sessions.",
  },
  {
    icon: Car,
    title: "Parent Seating Area",
    description: "A waiting space for parents during student sessions.",
  },
  {
    icon: LifeBuoy,
    title: "Safety Equipment",
    description:
      "Safety equipment is available to support responsible pool use.",
  },
  {
    icon: ParkingCircle,
    title: "Parking",
    description: "Parking support is available for visitors and families.",
  },
];

export const audienceCards = [
  {
    title: "For Students",
    description:
      "Summer classes and beginner-friendly sessions help students start with the right foundation.",
  },
  {
    title: "For Regular Members",
    description:
      "Monthly swimmers get a dependable environment for practice, fitness, and skill improvement.",
  },
  {
    title: "For Parents",
    description:
      "Parent seating, clear timings, and organized batches make visits easier to manage.",
  },
];

export const aboutValues = [
  {
    title: "Better Learning",
    description:
      "A clear approach to helping swimmers progress from comfort to consistency.",
  },
  {
    title: "Better Facility Standards",
    description:
      "A clean, organized pool environment with useful amenities for swimmers and parents.",
  },
  {
    title: "Better Enrolment",
    description:
      "Separate online applications make joining easier and reduce paperwork.",
  },
];

export const applyReasons = [
  "Summer class records include student details and photo.",
  "Membership records focus on regular training and contact details.",
  "Hourly enquiries stay short and easy to submit.",
];

export const galleryImages = [
  {
    src: "/images/gallery-pool-1.jpg",
    label: "Pool wide shot",
    alt: "TRIC pool image placeholder",
  },
  {
    src: "/images/gallery-training-1.jpg",
    label: "Training image",
    alt: "TRIC training image placeholder",
  },
  {
    src: "/images/gallery-facility-1.jpg",
    label: "Facility image",
    alt: "TRIC facility image placeholder",
  },
  {
    src: "/images/gallery-parent-area.jpg",
    label: "Parent seating area",
    alt: "TRIC parent seating image placeholder",
  },
  {
    src: "/images/gallery-pool-2.jpg",
    label: "25m pool",
    alt: "TRIC pool lane image placeholder",
  },
  {
    src: "/images/gallery-safety.jpg",
    label: "Poolside support",
    alt: "TRIC poolside support image placeholder",
  },
];

export const testimonials = [
  {
    quote: "TRIC has helped our child become more confident in water.",
    author: "Parent review placeholder",
  },
  {
    quote: "The facility feels organized and easy for parents to follow.",
    author: "Member review placeholder",
  },
  {
    quote: "A dependable place for regular swimming practice.",
    author: "Swimmer review placeholder",
  },
];

export const faqs = [
  {
    question: "What are the pool timings?",
    answer:
      "TRIC is open from 5:30 AM to 7:00 PM, Tuesday – Sunday.",
  },
  {
    question: "Is hourly pool access available?",
    answer:
      "Yes. Hourly pool access is available based on pool schedule and availability.",
  },
  {
    question: "Are summer classes and membership classes the same?",
    answer:
      "No. Summer classes are a separate 3-month program, while membership classes are for regular monthly swimmers.",
  },
  {
    question: "Do summer class students need to upload a photo?",
    answer:
      "Yes. The summer application form includes a student photo upload for academy records.",
  },
  {
    question: "Is there coach supervision?",
    answer:
      "Yes. TRIC provides coach supervision for training and practice sessions.",
  },
  {
    question: "Is there a seating area for parents?",
    answer: "Yes. TRIC has a seating area for parents during student sessions.",
  },
];

export const applicationChoices = [
  {
    id: "summer",
    icon: Camera,
    title: "Summer Class Application",
    description:
      "For students joining the 3-month summer swimming program. This form includes student photo upload for academy records.",
    cta: "Start Summer Application",
    href: "/apply/summer",
  },
  {
    id: "membership",
    icon: CheckCircle2,
    title: "Membership Application",
    description:
      "For regular monthly swimmers and learners who want continued coaching, practice, or progress.",
    cta: "Start Membership Application",
    href: "/apply/membership",
  },
  {
    id: "hourly",
    icon: MessageCircle,
    title: "Hourly Access Enquiry",
    description:
      "For swimmers who want pool access for practice, casual swimming, trial visits, or fitness swimming based on availability.",
    cta: "Send Hourly Enquiry",
    href: "/apply/hourly",
  },
];

export const safetyPoints = [
  "Coach supervision",
  "Parent seating",
  "Safety equipment",
  "Clean pool systems",
  "Separate digital applications",
];

export const timingRows = [
  { day: "Tuesday – Sunday", time: "5:30 AM – 7:00 PM" },
];

export const heroImage = "/images/tric-pool-drone-shot.webp";
export const parentImage = "/images/parent-seating-or-training.jpg";
export const aboutImage = "/images/about-pool.jpg";

export const contactCards = [
  {
    icon: Clock,
    title: "Pool Timings",
    value: "Tuesday – Sunday",
    detail: "5:30 AM – 7:00 PM",
  },
  {
    icon: Target,
    title: "Hourly Access",
    value: "Available based on pool schedule",
    detail: "Contact TRIC before planning your visit",
  },
  {
    icon: MapPin,
    title: "Location",
    value: academy.location,
    detail: academy.address,
  },
  {
    icon: HeartPulse,
    title: "Contact",
    value: academy.phone,
    detail: "WhatsApp available",
  },
];

export const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "YouTube", href: "#" },
];

export const StarIcon = Star;
