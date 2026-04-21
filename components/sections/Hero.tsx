import { ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import Button from "@/components/common/Button";
import Section from "@/components/common/Section";

export default function Hero() {
  return (
    <Section id="hero" className="relative bg-gradient-to-b from-accent/10 to-background py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-primary/10 rounded-full blur-2xl animate-float" />
        
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-primary rounded-full animate-pulse" />
          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-accent rounded-full animate-pulse-delayed" />
          <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
          <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-accent rounded-full animate-pulse-delayed" />
          <div className="absolute top-1/2 left-2/3 w-2 h-2 bg-primary/50 rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-accent/50 rounded-full animate-pulse-delayed" />
        </div>

        <div className="absolute top-40 right-20 w-16 h-16 border-2 border-primary/20 rounded-lg rotate-12 animate-float-slow" />
        <div className="absolute bottom-32 left-20 w-12 h-12 border-2 border-accent/20 rounded-full animate-float-delayed" />
        <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg rotate-45 animate-float" />
        
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" className="animate-grid-shift" />
        </svg>

        <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-accent/30 to-transparent rounded-full blur-3xl animate-pulse-delayed" />
      </div>

      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
          {SITE_CONTENT.hero.headline}
        </h1>
        <p className="text-lg sm:text-xl text-foreground/80 mb-4 font-medium text-balance">
          {SITE_CONTENT.hero.subheading}
        </p>
        <p className="text-base sm:text-lg text-foreground/70 mb-8 leading-relaxed text-balance max-w-2xl">
          {SITE_CONTENT.hero.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#cta">
            <Button size="lg" className="w-full sm:w-auto">
              {SITE_CONTENT.hero.cta}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
          <a href="#solution">
            <button className="w-full sm:w-auto px-6 py-4 bg-background border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
              Explore Solution
            </button>
          </a>
        </div>
      </div>
    </Section>
  );
}