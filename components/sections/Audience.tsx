import { Users, MapPin, Briefcase, Lightbulb } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";

export default function Audience() {
  return (
    <Section id="audience" className="bg-accent/5 py-16 md:py-20">
      <SectionTitle
        subtitle="Who This Is For"
        title="Built for Farmers, by Farm Experts"
      />

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        {/* Primary Audience */}
        <div className="bg-background border-2 border-primary rounded-lg p-8">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-6 h-6 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">
              Primary Audience
            </h3>
          </div>
          <p className="text-foreground/80 mb-6">
            {SITE_CONTENT.audience.primary}
          </p>
        </div>

        {/* Secondary Audience */}
        <div className="bg-background border border-border rounded-lg p-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-6 h-6 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">
              Secondary Audience
            </h3>
          </div>
          <ul className="space-y-3">
            {SITE_CONTENT.audience.secondary.map((item, idx) => (
              <li key={idx} className="flex gap-3 text-foreground/80">
                <span className="text-primary font-bold flex-shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Key Characteristics */}
      <div className="mt-10 bg-secondary/10 border border-secondary/30 rounded-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="w-6 h-6 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">
            What We Know About Our Audience
          </h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {SITE_CONTENT.audience.characteristics.map((char, idx) => (
            <div key={idx} className="flex gap-3">
              <span className="text-primary font-bold flex-shrink-0">✓</span>
              <p className="text-foreground/80">{char}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-foreground/70 italic">
          We&apos;re building for people who understand farming, value practical solutions, 
          and respond to honest communication.
        </p>
      </div>
    </Section>
  );
}
