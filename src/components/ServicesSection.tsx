"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cog, Zap, TrendingUp, Users, Lightbulb } from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      id: "complexity",
      icon: Cog,
      title: "Prozesse optimieren",
      shortTitle: "Prozesse\noptimieren",
      description: "Überwinden Sie Prozesskomplexität mit intelligenten Lösungen für Konfigurationsmanagement, Variantensteuerung und technische Dokumentation.",
      image: "https://ext.same-assets.com/3381251935/2102299889.jpeg",
    },
    {
      id: "costs",
      icon: TrendingUp,
      title: "Kosten senken",
      shortTitle: "Kosten\nsenken",
      description: "Transformieren Sie Ihre Entwicklungsprozesse mit einer digitalen Grundlage, die Reibungsverluste minimiert und Kosteneinsparungen in der gesamten Wertschöpfungskette vorantreibt.",
      image: "https://ext.same-assets.com/3381251935/977895774.jpeg",
    },
    {
      id: "quality",
      icon: Zap,
      title: "Qualität steigern",
      shortTitle: "Qualität\nsteigern",
      description: "Übertreffen Sie Qualitätserwartungen mit einem unternehmensweiten Ansatz, bei dem jeder zur kontinuierlichen Qualitätsverbesserung beiträgt.",
      image: "https://ext.same-assets.com/3381251935/3104457163.jpeg",
    },
    {
      id: "growth",
      icon: Lightbulb,
      title: "Innovation fördern",
      shortTitle: "Innovation\nfördern",
      description: "Innovieren Sie schneller mit einer digitalen Grundlage, die kollaborative Produktentwicklung und paralleles Arbeiten unterstützt.",
      image: "https://ext.same-assets.com/3381251935/3544421294.jpeg",
    },
    {
      id: "experience",
      icon: Users,
      title: "Kundenerlebnis",
      shortTitle: "Kunden-\nerlebnis",
      description: "Begeistern Sie Kunden durch differenzierte Produkt- und Serviceangebote mit KI-gestützter Innovation und optimiertem Service.",
      image: "https://ext.same-assets.com/3381251935/3601157894.jpeg",
    },
  ];

  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section id="leistungen" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-['Raleway']">
            Mehr Wert durch intelligente Automatisierung
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Mit AVYMA-Lösungen reduzieren Sie Komplexität und Reibungsverluste in der Produktentwicklung und schaffen nachhaltige Vorteile für Qualität, Umsatz und Innovation.
          </p>
        </div>

        {/* Service Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-12">
          {services.map((service) => {
            const Icon = service.icon;
            const isActive = activeService.id === service.id;
            return (
              <button
                type="button"
                key={service.id}
                onClick={() => setActiveService(service)}
                className={`relative p-4 lg:p-6 rounded-xl text-center transition-all duration-300 group ${
                  isActive
                    ? "bg-[#1e2832] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Icon
                  className={`w-6 h-6 mx-auto mb-2 ${
                    isActive ? "text-[#1a8a9e]" : "text-gray-500"
                  }`}
                />
                <span className="text-sm font-semibold whitespace-pre-line leading-tight">
                  {service.shortTitle}
                </span>
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full">
                    <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-[#1e2832]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Service Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#0a5a6e]/30 rounded-lg" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#0a5a6e]/10 rounded-lg" />
            <div className="relative overflow-hidden rounded-xl shadow-2xl">
              <img
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-[300px] lg:h-[400px] object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            {/* Decorative dots */}
            <div className="absolute -bottom-8 left-1/4 flex gap-2">
              <div className="w-3 h-3 bg-[#0a5a6e] rounded-full" />
              <div className="w-3 h-3 bg-[#0a5a6e]/50 rounded-full" />
              <div className="w-3 h-3 bg-[#0a5a6e]/30 rounded-full" />
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 font-['Raleway']">
              {activeService.title}
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {activeService.description}
            </p>
            <Button className="bg-[#0a5a6e] hover:bg-[#086070] text-white group">
              Lösungen entdecken
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
