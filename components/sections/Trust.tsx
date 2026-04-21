import { Leaf, Users, Target, Lightbulb } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";

const trustIcons = [Leaf, Users, Target, Lightbulb];

export default function Trust() {
  return (
    <Section id="trust" className="bg-background py-16 md:py-20">
      <div className="max-w-3xl mb-12">
        <SectionTitle
          subtitle="Trust & Credibility"
          title={SITE_CONTENT.trust.title}
          description={SITE_CONTENT.trust.description}
        />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {SITE_CONTENT.trust.points.map((point, idx) => {
          const Icon = trustIcons[idx];
          return (
            <div
              key={idx}
              className="bg-secondary/20 border border-secondary/40 rounded-lg p-6"
            >
              <div className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-foreground/80 text-sm leading-relaxed">
                  {point}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-primary/5 border-l-4 border-primary rounded-r-lg p-6 max-w-2xl">
        <p className="text-foreground font-semibold mb-2">
          No Hype. Just Honesty.
        </p>
        <p className="text-foreground/80 text-base leading-relaxed">
          We don&apos;t invent fake testimonials or fake awards. Every claim is grounded in 
          what farmers actually need. Our product reflects real farm experience, and we 
          communicate clearly about what it does and what it costs.
        </p>
      </div>
    </Section>
  );
}
