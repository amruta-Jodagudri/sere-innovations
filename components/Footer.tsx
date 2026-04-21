import Link from "next/link";
import { SITE_CONTENT } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground border-t border-border/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-foreground font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-lg">
                {SITE_CONTENT.brand.name}
              </span>
            </div>
            <p className="text-primary-foreground/70 text-sm">
              {SITE_CONTENT.brand.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#solution"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Product
                </a>
              </li>
              <li>
                <a
                  href="#benefits"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Benefits
                </a>
              </li>
              <li>
                <a
                  href="#audience"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  For Farmers
                </a>
              </li>
              <li>
                <a
                  href="#cta"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide">
              Information
            </h3>
            <ul className="space-y-2 text-sm">
              {SITE_CONTENT.footer.links.info.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide">
              Get in Touch
            </h3>
            <a
              href={`mailto:${SITE_CONTENT.footer.contact}`}
              className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm block mb-4 break-all"
            >
              {SITE_CONTENT.footer.contact}
            </a>
            <div className="flex gap-4">
              {SITE_CONTENT.footer.links.social.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/70 text-sm">
            {SITE_CONTENT.footer.copyright}
          </p>
          <p className="text-primary-foreground/70 text-xs text-center md:text-right">
            Built with care for farmers, by people who understand farming.
          </p>
        </div>
      </div>
    </footer>
  );
}
