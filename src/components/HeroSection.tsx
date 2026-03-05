"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=80"
          alt="Digitale Transformation"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2028]/95 via-[#1a2028]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a2028] via-transparent to-transparent" />
      </div>

      {/* Animated geometric elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 border border-[#0a5a6e]/20 rotate-45 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/3 w-48 h-48 border border-[#0a5a6e]/10 rotate-12" />
        <div className="absolute top-1/2 right-10 w-32 h-32 bg-[#0a5a6e]/5 rounded-full blur-2xl" />
      </div>

      {/* Navigation Pills */}
      <div className="absolute top-24 left-4 lg:left-8 z-10 flex flex-col gap-2 text-sm">
        <span className="text-[#1a8a9e] font-medium cursor-pointer hover:text-[#2a9aae] transition-colors border-b-2 border-[#1a8a9e] pb-1">
          KI & Automatisierung
        </span>
        <span className="text-gray-400 cursor-pointer hover:text-white transition-colors">
          PLM Beratung
        </span>
        <span className="text-gray-400 cursor-pointer hover:text-white transition-colors">
          CAD Optimierung
        </span>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-32 lg:pt-20">
        <div className="max-w-3xl">
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 bg-[#0a5a6e]/10 border border-[#0a5a6e]/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-[#0a5a6e] rounded-full animate-pulse" />
            <span className="text-[#1a8a9e] text-sm font-medium">
              Digitale Transformation mit KI
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up font-['Raleway']">
            KI-gestützte{" "}
            <span className="text-gradient">Automatisierung</span> für Ihre Produktentwicklung.
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl animate-fade-in-up delay-200 leading-relaxed">
            Als Experten für PLM, CAD und KI entwickeln wir maßgeschneiderte Automatisierungslösungen, die Ihre Engineering-Prozesse revolutionieren und messbaren Mehrwert schaffen.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
            <Button
              size="lg"
              className="bg-[#0a5a6e] hover:bg-[#086070] text-white px-8 py-6 text-lg font-semibold group"
            >
              Kostenlose Beratung
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-500 text-white hover:bg-white/10 hover:border-white px-8 py-6 text-lg"
            >
              <Play className="mr-2 h-5 w-5" />
              Video ansehen
            </Button>
          </div>
        </div>

        {/* Feature Cards at Bottom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16 lg:mt-24 max-w-4xl animate-fade-in-up delay-400">
          <div className="glass rounded-xl p-5 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-pointer group">
            <div className="w-16 h-16 bg-[#0a5a6e]/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <img
                src="https://ext.same-assets.com/3381251935/1291974049.jpeg"
                alt="PLM Guide"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div>
              <span className="text-[#1a8a9e] text-xs font-medium uppercase tracking-wider">
                Whitepaper
              </span>
              <h3 className="text-white font-semibold group-hover:text-[#1a8a9e] transition-colors">
                PLM Automatisierung für Einsteiger
              </h3>
            </div>
          </div>

          <div className="glass rounded-xl p-5 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-pointer group">
            <div className="w-16 h-16 bg-[#0a5a6e]/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <img
                src="https://ext.same-assets.com/3381251935/682687730.jpeg"
                alt="KI in der Industrie"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div>
              <span className="text-[#1a8a9e] text-xs font-medium uppercase tracking-wider">
                Case Study
              </span>
              <h3 className="text-white font-semibold group-hover:text-[#1a8a9e] transition-colors">
                KI-Integration in CAD-Workflows
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
