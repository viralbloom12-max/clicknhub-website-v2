import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { assets } from "@/content/assets";
import { company } from "@/content/company";
import { footerNav } from "@/content/navigation";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink pt-16 text-white/70">
      <div className="glow left-1/4 top-0 h-64 w-64 bg-brand-blue/20" />
      <div className="container-x relative z-10">
        <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Image
              src={assets.logo.full}
              alt={assets.logo.alt}
              width={160}
              height={40}
              className="h-9 w-auto"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              A global digital solutions and technology agency helping businesses
              grow through web development, AI, automation and digital innovation.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Linkedin, href: company.socials.linkedin, label: "LinkedIn" },
                { icon: Instagram, href: company.socials.instagram, label: "Instagram" },
                { icon: Facebook, href: company.socials.facebook, label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full border border-white/10 p-2.5 text-white/70 transition-colors hover:border-brand-blue/50 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="space-y-2.5 text-sm">
              {footerNav.company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-brand-blue">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {footerNav.services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-brand-blue">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                <a href={`mailto:${company.email}`} className="hover:text-brand-blue">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                <div>
                  <a href={`tel:${company.phones.mainRaw}`} className="block hover:text-brand-blue">
                    {company.phones.main}
                  </a>
                  <a href={`tel:${company.phones.supportRaw}`} className="block hover:text-brand-blue">
                    {company.phones.support} (Support)
                  </a>
                </div>
              </li>
              {company.offices.map((office) => (
                <li key={office.label} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                  <div>
                    <span className="block font-medium text-white/80">{office.label}</span>
                    <span className="block text-white/55">{office.lines.join(", ")}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-4">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
