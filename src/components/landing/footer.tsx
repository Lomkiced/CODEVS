import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { Github, Linkedin, Twitter, ArrowUp, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-secondary)]/50">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <img
                src="/logo.png"
                alt="CODEVS Logo"
                className="h-8 w-8 object-contain"
              />
              <span className="text-lg font-bold tracking-wider">
                <span className="gradient-text">CODE</span>VS
              </span>
            </Link>
            <p className="text-sm text-[var(--codevs-text-secondary)] leading-relaxed mb-6">
              Elite software development agency specializing in government,
              education, and enterprise solutions.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Github size={18} />, href: "#", label: "GitHub" },
                { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn" },
                { icon: <Twitter size={18} />, href: "#", label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg border border-[var(--codevs-dark-border)] flex items-center justify-center text-[var(--codevs-text-muted)] hover:border-[var(--codevs-cyan)]/40 hover:text-[var(--codevs-cyan)] hover:bg-[var(--codevs-cyan)]/5 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-[var(--codevs-text-muted)]">
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--codevs-text-secondary)] hover:text-[var(--codevs-cyan)] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-[var(--codevs-text-muted)]">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Web Development",
                "Mobile Applications",
                "AI & Machine Learning",
                "UI/UX Design",
                "Cloud & DevOps",
                "IT Consulting",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-[var(--codevs-text-secondary)] hover:text-[var(--codevs-cyan)] transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-[var(--codevs-text-muted)]">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-[var(--codevs-text-secondary)]">
                <Mail size={16} className="mt-0.5 text-[var(--codevs-cyan)]" />
                <span>hello@codevs.dev</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--codevs-text-secondary)]">
                <MapPin
                  size={16}
                  className="mt-0.5 text-[var(--codevs-cyan)]"
                />
                <span>La Union, Philippines</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--codevs-dark-border)]">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--codevs-text-muted)]">
            © {new Date().getFullYear()} CODEVS. All rights reserved.
          </p>

          {/* Back to top */}
          <a
            href="#hero"
            className="inline-flex items-center gap-2 text-xs text-[var(--codevs-text-muted)] hover:text-[var(--codevs-cyan)] transition-colors duration-300 group"
          >
            Back to top
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
