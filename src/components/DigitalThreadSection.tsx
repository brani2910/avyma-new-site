"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Factory, Settings, Lightbulb } from "lucide-react";

export function DigitalThreadSection() {
  const roles = [
    {
      icon: Cpu,
      title: "Engineering",
      subtitle: "Transformation",
      href: "#engineering",
    },
    {
      icon: Factory,
      title: "Fertigung",
      subtitle: "Exzellenz",
      href: "#fertigung",
    },
    {
      icon: Settings,
      title: "Service",
      subtitle: "Optimierung",
      href: "#service",
    },
    {
      icon: Lightbulb,
      title: "Unternehmens-",
      subtitle: "führung",
      href: "#fuehrung",
    },
  ];

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://ext.same-assets.com/3381251935/3634721416.jpeg"
          alt="Digitale Transformation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1e2832]/90" />
      </div>

      {/* Animated lines/patterns */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-20">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#0a5a6e] to-transparent" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#0a5a6e]/50 to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-[#0a5a6e] to-transparent" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Main Content */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-['Raleway']">
            Digitaler Faden: Treiber der digitalen Transformation
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Bei AVYMA verstehen wir den Wert von Produktdaten und die Geschäftsmöglichkeiten, die sie strategisch eingesetzt über die gesamte Wertschöpfungskette ermöglichen. Wir verbinden Menschen, Prozesse und Technologie zu einem nahtlosen digitalen Ökosystem.
          </p>
          <Button className="bg-[#0a5a6e] hover:bg-[#086070] text-white group">
            Digitalen Faden erkunden
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Role Cards */}
        <div className="mt-16">
          <h3 className="text-white text-xl font-semibold mb-8">
            Finden Sie die richtige Lösung für Ihre Rolle
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <a
                  key={role.title}
                  href={role.href}
                  className="group p-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#0a5a6e]/50 rounded-xl transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="w-8 h-8 text-[#1a8a9e] mb-4 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="text-white font-semibold block">
                      {role.title}
                    </span>
                    <span className="text-gray-400 font-semibold">
                      {role.subtitle}
                    </span>
                  </div>
                  <div className="mt-4 h-0.5 bg-[#0a5a6e] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
