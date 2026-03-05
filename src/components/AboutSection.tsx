"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, Zap, Globe } from "lucide-react";

export function AboutSection() {
  const stats = [
    { value: "15+", label: "Jahre Erfahrung", icon: Award },
    { value: "200+", label: "Projekte umgesetzt", icon: Zap },
    { value: "50+", label: "Zufriedene Kunden", icon: Users },
    { value: "DACH", label: "Region", icon: Globe },
  ];

  return (
    <section id="ueber-uns" className="py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#0a5a6e]/20 to-transparent rounded-2xl blur-2xl" />
            <div className="relative bg-gray-200 rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="AVYMA Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0a5a6e]/30 to-transparent" />
            </div>

            {/* Stats overlay */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-xl shadow-2xl p-6 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#e0f4f7] rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#0a5a6e]" />
                </div>
                <div>
                  <span className="block text-2xl font-bold text-gray-900">
                    ISO 27001
                  </span>
                  <span className="text-sm text-gray-500">Zertifiziert</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-['Raleway']">
              Ihrem Erfolg verpflichtet
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Unsere Kunden vertrauen auf unsere{" "}
              <span className="text-[#0a5a6e] font-semibold">
                erstklassigen Lösungen
              </span>
              , unsere offene Softwarephilosophie, unser umfangreiches Partnernetzwerk und unsere tiefe Branchenexpertise, um die digitale Transformation über den gesamten Produktlebenszyklus voranzutreiben.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Als deutsches Beratungsunternehmen verstehen wir die spezifischen Anforderungen der DACH-Region und bieten maßgeschneiderte Lösungen, die perfekt zu Ihren Prozessen passen.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="bg-white rounded-xl p-4 border border-gray-100 hover:border-[#0a5a6e]/30 hover:shadow-md transition-all"
                  >
                    <Icon className="w-6 h-6 text-[#0a5a6e] mb-2" />
                    <span className="block text-2xl font-bold text-gray-900">
                      {stat.value}
                    </span>
                    <span className="text-sm text-gray-500">{stat.label}</span>
                  </div>
                );
              })}
            </div>

            <Button className="bg-[#0a5a6e] hover:bg-[#086070] text-white group">
              Über uns erfahren
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
