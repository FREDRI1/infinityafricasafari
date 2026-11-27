import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SiteBrand } from "@/components/site-brand";
import type { FooterContactSettings } from "@/lib/footer-contact-settings";

export function SiteFooter({
  branding,
  contact,
}: {
  branding: { name: string; tagline: string; logoUrl: string };
  contact: FooterContactSettings;
}) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(
    /\D/g,
    "",
  );

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <SiteBrand {...branding} className="brand-light" />
          </Link>
          <p>
            A more personal way to experience Africa. Tell us what you have in
            mind and our team will help shape the journey.
          </p>
        </div>
        <section className="footer-contact" aria-labelledby="footer-contact-heading">
          <h2 id="footer-contact-heading">Contact Us</h2>
          <div className="footer-contact-items">
            {[contact.phonePrimary, contact.phoneSecondary].filter(Boolean).map((phone) => {
              const dialable = phone.replace(/[^\d+]/g, "");
              return (
                <a href={`tel:${dialable}`} key={phone}>
                  <Phone size={15} aria-hidden="true" />
                  <span>{phone}</span>
                </a>
              );
            })}
            {contact.email && (
              <a href={`mailto:${contact.email}`}>
                <Mail size={15} aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
            )}
            {contact.address && (
              <div className="footer-contact-address">
                <MapPin size={15} aria-hidden="true" />
                <span>{contact.address}</span>
              </div>
            )}
          </div>
        </section>
        <div className="footer-links">
          <div>
            <span className="footer-label">Discover</span>
            <Link href="/safaris">All safaris</Link>
            <Link href="/#destinations">Destinations</Link>
            <Link href="/#excursions">Day excursions</Link>
            <Link href="/#contact">Guest reviews</Link>
            <Link href="/#our-approach">Our approach</Link>
          </div>
          <div>
            <span className="footer-label">Start planning</span>
            <Link href="/booking">Send a safari request</Link>
            <Link href="/#contact">Get in touch</Link>
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I would like to plan a safari.")}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp us
              </a>
            )}
          </div>
          <div>
            <span className="footer-label">Staff</span>
            <Link href="/admin/login">Staff sign in</Link>
          </div>
        </div>
        <Link href="/booking" className="footer-cta">
          Begin your journey <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>© {branding.name}</span>
        <small>
          We record anonymous clicks and country-level visit data to improve
          our journeys. IP addresses and visitor IDs are not stored.
        </small>
        <span>Every journey begins with a conversation.</span>
      </div>
    </footer>
  );
}
