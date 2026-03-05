"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-[#1e2832] to-[#2a3642]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="inline-block bg-[#0a5a6e]/20 text-[#1a8a9e] px-4 py-1 rounded-full text-sm font-medium mb-6">
              Kontaktieren Sie uns
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-['Raleway']">
              Bereit für Ihre digitale Transformation?
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Lassen Sie uns gemeinsam Ihre Herausforderungen besprechen und die perfekte Lösung für Ihr Unternehmen finden. Unsere Experten stehen Ihnen jederzeit zur Verfügung.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 bg-[#0a5a6e]/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#1a8a9e]" />
                </div>
                <span>+49 (0) 123 456 789</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 bg-[#0a5a6e]/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#1a8a9e]" />
                </div>
                <span>info@avyma.de</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 bg-[#0a5a6e]/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#1a8a9e]" />
                </div>
                <span>München, Deutschland</span>
              </div>
            </div>

            <Button
              size="lg"
              className="bg-[#0a5a6e] hover:bg-[#086070] text-white"
            >
              Termin vereinbaren
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-['Raleway']">
              Jetzt anfragen
            </h3>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Vorname
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a5a6e] focus:border-transparent outline-none transition-all"
                    placeholder="Max"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Nachname
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a5a6e] focus:border-transparent outline-none transition-all"
                    placeholder="Mustermann"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Unternehmen
                </label>
                <input
                  type="text"
                  id="company"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a5a6e] focus:border-transparent outline-none transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  E-Mail
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a5a6e] focus:border-transparent outline-none transition-all"
                  placeholder="max@unternehmen.de"
                />
              </div>
              <div>
                <label
                  htmlFor="interest"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Interesse
                </label>
                <select
                  id="interest"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a5a6e] focus:border-transparent outline-none transition-all bg-white"
                >
                  <option value="">Bitte wählen...</option>
                  <option value="plm">PLM Beratung</option>
                  <option value="cad">CAD Optimierung</option>
                  <option value="ki">KI-Automatisierung</option>
                  <option value="other">Sonstiges</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Nachricht
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a5a6e] focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Beschreiben Sie kurz Ihr Projekt..."
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-[#0a5a6e] hover:bg-[#086070] text-white py-6"
              >
                Anfrage senden
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-xs text-gray-500 text-center">
                Mit dem Absenden stimmen Sie unserer{" "}
                <a href="#datenschutz" className="text-[#0a5a6e] hover:underline">
                  Datenschutzerklärung
                </a>{" "}
                zu.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
