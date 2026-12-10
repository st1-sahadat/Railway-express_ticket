import type {
  IContactInfo,
  IFeature,
  ILink,
  IRoute,
  ISocialLink,
  IStat,
  IStep,
  ITrain,
} from "@/types/home"

export const stations = [
  "Dhaka",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Cox's Bazar",
  "Rangpur",
  "Panchagarh",
  "Lalmonirhat",
] as const

export const trainClasses = [
  "Shovon",
  "Shovon Chair",
  "Snigdha (AC)",
  "AC Seat",
  "AC Berth",
] as const

export const navLinks: ILink[] = [
  { label: "Home", href: "/#home" },
  { label: "Book Ticket", href: "/#book" },
  { label: "Train Schedule", href: "/#schedule" },
  { label: "My Bookings", href: "/#bookings" },
]

export const topBarLinks: ILink[] = [
  { label: "Train Schedule", href: "/#schedule" },
  { label: "Contact", href: "/#contact" },
]

export const stats: IStat[] = [
  { value: "300+", label: "Trains Every Day" },
  { value: "65+", label: "Districts Connected" },
  { value: "1M+", label: "Happy Passengers" },
  { value: "24/7", label: "Customer Support" },
]

export const features: IFeature[] = [
  {
    title: "Easy Booking",
    description: "Book tickets in just a few clicks...",
    icon: "ticket",
  },
  {
    title: "Live Train Schedule",
    description:
      "Get real-time updates on departures, arrivals and delays, 24/7.",
    icon: "clock",
  },
  {
    title: "Secure & Reliable",
    description: "100% secure payments and reliable service, SSL encryption.",
    icon: "shield",
  },
]

export const routes: IRoute[] = [
  {
    id: "dhaka-chattogram",
    from: "Dhaka",
    to: "Chattogram",
    trains: "Subarna / Sonar Bangla",
    duration: "5h 15m",
    priceFrom: 405,
    tag: "Most Popular",
  },
  {
    id: "dhaka-sylhet",
    from: "Dhaka",
    to: "Sylhet",
    trains: "Parabat / Jayantika",
    duration: "6h 10m",
    priceFrom: 375,
  },
  {
    id: "dhaka-rajshahi",
    from: "Dhaka",
    to: "Rajshahi",
    trains: "Padma / Silk City",
    duration: "5h 40m",
    priceFrom: 450,
  },
  {
    id: "dhaka-khulna",
    from: "Dhaka",
    to: "Khulna",
    trains: "Sundarban / Sagardari",
    duration: "6h 45m",
    priceFrom: 505,
  },
  {
    id: "dhaka-coxs-bazar",
    from: "Dhaka",
    to: "Cox's Bazar",
    trains: "Parjotak Express",
    duration: "8h 30m",
    priceFrom: 695,
    tag: "Scenic Route",
  },
  {
    id: "chattogram-sylhet",
    from: "Chattogram",
    to: "Sylhet",
    trains: "Pahartali / Udayan",
    duration: "7h 15m",
    priceFrom: 450,
  },
]

export const trains: ITrain[] = [
  {
    no: "700",
    name: "Suborno Express",
    depart: "07:00 AM",
    arrive: "01:30 PM",
    duration: "6h 30m",
    className: "Shovon Chair",
    fare: 345,
    status: "on-time",
  },
  {
    no: "702",
    name: "Sonar Bangla Express",
    depart: "07:30 AM",
    arrive: "02:00 PM",
    duration: "6h 30m",
    className: "Shovon Chair",
    fare: 345,
    status: "on-time",
  },
  {
    no: "722",
    name: "Chattala Express",
    depart: "08:45 AM",
    arrive: "03:20 PM",
    duration: "6h 35m",
    className: "Snigdha (AC)",
    fare: 595,
    status: "delayed",
    delayText: "Delayed 20min",
  },
]

export const steps: IStep[] = [
  {
    title: "Search Train",
    description:
      "Choose your route, travel date and class to find the right train.",
  },
  {
    title: "Choose Your Seat",
    description: "Pick your preferred seat and confirm your booking details.",
  },
  {
    title: "Pay & Get E-Ticket",
    description:
      "Pay securely with bKash, Nagad, Rocket or card and receive your e-ticket instantly.",
  },
]

export const quickLinks: ILink[] = [
  { label: "Home", href: "/#home" },
  { label: "Book Ticket", href: "/#book" },
  { label: "Train Schedule", href: "/#schedule" },
  { label: "Fare List", href: "/#fares" },
  { label: "Station List", href: "/#stations" },
  { label: "FAQs", href: "/#faqs" },
]

export const supportLinks: ILink[] = [
  { label: "Help Center", href: "/#help" },
  { label: "Contact Us", href: "/#contact" },
  { label: "Terms & Conditions", href: "/#terms" },
  { label: "Privacy Policy", href: "/#privacy" },
  { label: "Refund Policy", href: "/#refund" },
]

export const contactInfo: IContactInfo = {
  phone: "16300 (24/7 Helpline)",
  email: "info@railway.gov.bd",
  address: "Railbhaban, Dhaka 1000",
}

export const socialLinks: ISocialLink[] = [
  { label: "Facebook", href: "#facebook", icon: "facebook" },
  { label: "Twitter", href: "#twitter", icon: "twitter" },
  { label: "Instagram", href: "#instagram", icon: "instagram" },
  { label: "YouTube", href: "#youtube", icon: "youtube" },
]

export const paymentMethods = [
  "bKash",
  "Nagad",
  "Rocket",
  "SSLCommerz",
  "Visa",
  "Mastercard",
  "PayPal",
  "COD",
]
