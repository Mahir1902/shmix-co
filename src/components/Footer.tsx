import Link from "next/link";
import Image from "next/image";
import { BUSINESS, NAV_LINKS, SERVICES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-shmix-dark border-t border-shmix-teal/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Image
              src="/assets/logo-transparent.png"
              alt="Shmix Carpentry & Renovations"
              width={160}
              height={48}
              className="h-16 w-auto mb-4"
            />
            <p className="text-sm text-shmix-muted leading-relaxed max-w-xs">
              {BUSINESS.description}
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-shmix-white mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-shmix-muted hover:text-shmix-teal transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-shmix-white mb-5">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
                  className="text-sm text-shmix-muted hover:text-shmix-teal transition-colors duration-200"
                >
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-sm text-shmix-muted hover:text-shmix-teal transition-colors duration-200"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li>
                <span className="text-sm text-shmix-muted">
                  Sydney, NSW, Australia
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-shmix-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-shmix-muted">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-shmix-muted hover:text-shmix-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
