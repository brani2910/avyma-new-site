"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

export function ReferencesSection() {
  const testimonials = [
    {
      company: "Maschinenbau AG",
      logo: "M",
      quote: "AVYMA hat unsere PLM-Prozesse revolutioniert. Die KI-gestützte Automatisierung hat unsere Entwicklungszeit um 40% reduziert.",
      author: "Dr. Thomas Müller",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
    },
    {
      company: "AutoTech GmbH",
      logo: "A",
      quote: "Die Integration von CAD und PLM durch AVYMA hat unsere Zusammenarbeit grundlegend verbessert. Ein echter Game-Changer.",
      author: "Sarah Weber",
      role: "Head of Engineering",
      image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=600&q=80",
    },
    {
      company: "Präzision Industries",
      logo: "P",
      quote: "Mit AVYMA konnten wir unsere Fertigungsdokumentation vollständig automatisieren. Exzellente Beratung und Umsetzung.",
      author: "Michael Schmidt",
      role: "CEO",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebb6122?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const partnerLogos = [
    { name: "Siemens", initial: "S" },
    { name: "SAP", initial: "SAP" },
    { name: "Dassault", initial: "DS" },
    { name: "PTC", initial: "PTC" },
    { name: "Autodesk", initial: "A" },
    { name: "Microsoft", initial: "MS" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section id="referenzen" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-['Raleway']">
            Marken, die auf uns vertrauen
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Führende Unternehmen der Fertigungsindustrie setzen auf AVYMA für ihre digitale Transformation. Werden Sie Teil unserer Erfolgsgeschichte.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-16">
          {/* Image */}
          <div className="relative h-[300px] lg:h-[400px] rounded-xl overflow-hidden">
            <img
              src={testimonials[activeIndex].image}
              alt={testimonials[activeIndex].company}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-gray-900 font-bold text-xl">
                  {testimonials[activeIndex].logo}
                </span>
              </div>
              <span className="text-white font-semibold text-lg">
                {testimonials[activeIndex].company}
              </span>
            </div>
          </div>

          {/* Quote */}
          <div className="relative">
            <Quote className="w-12 h-12 text-[#0a5a6e]/30 mb-4" />
            <blockquote className="text-xl lg:text-2xl text-gray-800 font-medium leading-relaxed mb-6">
              "{testimonials[activeIndex].quote}"
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#e0f4f7] rounded-full flex items-center justify-center">
                <span className="text-[#0a5a6e] font-semibold">
                  {testimonials[activeIndex].author.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {testimonials[activeIndex].author}
                </p>
                <p className="text-gray-500 text-sm">
                  {testimonials[activeIndex].role},{" "}
                  {testimonials[activeIndex].company}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4 mt-8">
              <button
                type="button"
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    type="button"
                    key={`dot-${testimonials[idx].company}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      idx === activeIndex ? "bg-[#0a5a6e]" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Partner Logos */}
        <div className="border-t border-gray-200 pt-12">
          <p className="text-center text-gray-500 mb-8 font-medium">
            Technologie-Partner
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {partnerLogos.map((partner) => (
              <div
                key={partner.name}
                className="group cursor-pointer"
                title={partner.name}
              >
                <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center grayscale hover:grayscale-0 transition-all group-hover:bg-[#f0fafb]">
                  <span className="text-gray-600 group-hover:text-[#0a5a6e] font-bold text-lg">
                    {partner.initial}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button className="bg-[#0a5a6e] hover:bg-[#086070] text-white group">
            Case Studies entdecken
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
