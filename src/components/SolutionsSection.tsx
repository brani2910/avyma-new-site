"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Layers, Settings } from "lucide-react";

export function SolutionsSection() {
  const solutions = [
    {
      icon: Layers,
      title: "PLM Beratung",
      description: "Strategische Beratung und Implementierung von Product Lifecycle Management Systemen. Von der Anforderungsanalyse bis zum Go-Live.",
      features: [
        "Prozessanalyse & Optimierung",
        "Systemauswahl & Einführung",
        "Datenmigrierung",
        "Change Management",
      ],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Settings,
      title: "CAD Optimierung",
      description: "Maximieren Sie die Effizienz Ihrer CAD-Umgebung durch automatisierte Workflows, Standardisierung und intelligente Vorlagen.",
      features: [
        "CAD-Automation",
        "Vorlagen & Standards",
        "Integration & Schnittstellen",
        "Performance-Optimierung",
      ],
      image:
        "https://cdn.prod.website-files.com/67d2c19b005b21949cf1a640/68ca71b6e777aa97fb9ac2bf_Catia%20vs%20NX.webp",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Brain,
      title: "KI-Automatisierung",
      description: "Kundenspezifische KI-Lösungen für intelligente Automatisierung. Von der Analyse bis zur Implementierung maßgeschneiderter Systeme.",
      features: [
        "KI-Potenzialanalyse",
        "Custom AI Solutions",
        "ML-Integration",
        "Predictive Analytics",
      ],
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80",
      color: "from-[#0a5a6e] to-[#1a8a9e]",
    },
  ];

  return (
    <section id="loesungen" className="py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-[#e0f4f7] text-[#0a5a6e] px-4 py-1 rounded-full text-sm font-medium mb-4">
            Unsere Lösungen
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-['Raleway']">
            Expertise für Ihre digitale Transformation
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Von der strategischen Beratung bis zur technischen Implementierung – wir begleiten Sie auf dem gesamten Weg der Digitalisierung.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div
                key={solution.title}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-60 group-hover:opacity-40 transition-opacity`}
                  />
                  <div className="absolute top-4 left-4 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    <Icon className="w-7 h-7 text-gray-900" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 font-['Raleway']">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {solution.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {solution.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <div className="w-1.5 h-1.5 bg-[#0a5a6e] rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant="ghost"
                    className="text-[#0a5a6e] hover:text-[#086070] hover:bg-[#f0fafb] p-0 h-auto font-semibold group/btn"
                  >
                    Mehr erfahren
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4">
            Sie haben ein spezifisches Projekt im Sinn?
          </p>
          <Button
            size="lg"
            className="bg-[#0a5a6e] hover:bg-[#086070] text-white"
          >
            Kostenloses Beratungsgespräch
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
