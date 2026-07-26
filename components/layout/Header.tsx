"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { assets } from "@/content/assets";
import { mainNav, serviceLinks } from "@/content/navigation";
import { useConsultation } from "@/context/ConsultationProvider";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "./MobileNav";

/**
 * Sticky header. Transparent over the hero on load, becomes a dark glass bar
 * with blur and a subtle border after scrolling.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open } = useConsultation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "glass-strong border-b border-white/10 py-3"
            : "border-b border-transparent py-5",
        )}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Link href="/" className="relative z-10 flex items-center" aria-label="ClicknHub home">
            <Image
              src={assets.logo.full}
              alt={assets.logo.alt}
              width={150}
              height={38}
              priority
              className="h-8 w-auto md:h-9"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {mainNav.map((item) =>
              item.children ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                    <ChevronDown className="size-4" />
                  </Link>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-64 pt-2">
                      <div className="glass-strong grid gap-0.5 rounded-2xl p-2 shadow-xl">
                        {serviceLinks.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            className="rounded-lg px-3 py-2 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Button onClick={open} size="sm" className="hidden sm:inline-flex">
              Speak to an Expert
            </Button>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-lg p-2 text-white lg:hidden"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
