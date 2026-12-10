import {
  AtSign,
  Camera,
  Globe,
  Mail,
  MapPin,
  Phone,
  Play,
  TrainFront,
  type LucideIcon,
} from "lucide-react"
import {
  contactInfo,
  paymentMethods,
  quickLinks,
  socialLinks,
  supportLinks,
} from "@/data/homeData"
import type { IFooterColumn, ISocialLink } from "@/types/home"
import Link from "next/link"

const socialIcons: Record<ISocialLink["icon"], LucideIcon> = {
  facebook: Globe,
  twitter: AtSign,
  instagram: Camera,
  youtube: Play,
}

const columns: IFooterColumn[] = [
  { title: "Quick Links", links: quickLinks },
  { title: "Support", links: supportLinks },
]

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-green-950 text-green-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/#home" className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-green-800 text-white">
              <TrainFront className="size-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-bold text-white">
                Bangladesh Railway
              </span>
              <span className="block text-[10px] text-green-300">
                Government of the People&apos;s Republic of Bangladesh
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-green-200">
            Bangladesh Railway connects the nation with safe, affordable and
            comfortable journeys across 65 districts.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.icon]
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex size-9 items-center justify-center rounded-full bg-green-900 text-green-100 transition-colors hover:bg-green-800 hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </Link>
              )
            })}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
              {column.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-green-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-green-200">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {contactInfo.phone}
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <Link
                href={`mailto:${contactInfo.email}`}
                className="hover:text-white"
              >
                {contactInfo.email}
              </Link>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {contactInfo.address}
            </li>
          </ul>

          <p className="mt-5 text-xs font-semibold tracking-wide text-green-300 uppercase">
            We Accept
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-md border border-green-800 bg-green-900/60 px-2 py-1 text-[11px] font-medium text-green-100"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-green-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-green-300 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Bangladesh Railway. All Rights Reserved.</p>
          <p>Designed for Digital Bangladesh</p>
        </div>
      </div>
    </footer>
  )
}
