"use client";

import Link from "next/link";
import {
  Globe,
  MessageSquare,
  GraduationCap,
  Users,
  Linkedin,
  Twitter,
  Youtube,
  Mail,
} from "lucide-react";

export function Footer() {
  const helpLinks = [
    {
      icon: Globe,
      title: "Support Portal",
      href: "#support",
    },
    {
      icon: MessageSquare,
      title: "Experten kontaktieren",
      href: "#kontakt",
    },
    {
      icon: GraduationCap,
      title: "Schulungen",
      href: "#schulungen",
    },
    {
      icon: Users,
      title: "Community beitreten",
      href: "#community",
    },
  ];

  const exploreLinks = [
    { name: "Über AVYMA", href: "#ueber-uns" },
    { name: "Leistungen", href: "#leistungen" },
    { name: "Lösungen", href: "#loesungen" },
    { name: "Karriere", href: "#karriere" },
    { name: "Führungsteam", href: "#team" },
  ];

  const resourceLinks = [
    { name: "News", href: "#news" },
    { name: "Partner", href: "#partner" },
    { name: "Events", href: "#events" },
    { name: "Standorte", href: "#standorte" },
    { name: "Blog", href: "#blog" },
  ];

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Mail, href: "#", label: "Email" },
  ];

  return (
    <footer className="bg-[#1e2832] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Help Section */}
          <div>
            <h3 className="text-xl font-semibold mb-8">
              Wie können wir Ihnen helfen?
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {helpLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.title}
                    href={link.href}
                    className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-[#0a5a6e]/50 transition-all group"
                  >
                    <div className="w-12 h-12 bg-[#0a5a6e]/20 rounded-lg flex items-center justify-center group-hover:bg-[#0a5a6e]/30 transition-colors">
                      <Icon className="w-6 h-6 text-[#1a8a9e]" />
                    </div>
                    <span className="font-medium">{link.title}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Section */}
          <div>
            <h3 className="text-xl font-semibold mb-8">AVYMA entdecken</h3>
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <ul className="space-y-3">
                  {exploreLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <ul className="space-y-3">
                  {resourceLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-12 pt-8 border-t border-white/10">
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5 text-gray-400" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <span className="text-[#1a8a9e] font-bold text-xl tracking-wider font-['Raleway']">
                A<span className="text-[#0a5a6e]">V</span>YMA
              </span>
            </Link>

            {/* Copyright */}
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} AVYMA GmbH. Alle Rechte vorbehalten.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a
                href="#impressum"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Impressum
              </a>
              <a
                href="#datenschutz"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Datenschutz
              </a>
              <a
                href="#agb"
                className="text-gray-400 hover:text-white transition-colors"
              >
                AGB
              </a>
              <a
                href="#cookies"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookie-Einstellungen
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
