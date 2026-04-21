import { TrendingUp, Zap, Heart, Shield } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";

const benefitIcons = [TrendingUp, Zap, Heart, Shield];

export default function Benefits() {
  return (
    <Section id="benefits" className="bg-accent/5 py-16 md:py-20">
      <SectionTitle
        subtitle={SITE_CONTENT.benefits.title}
        title="Why It Matters for Your Farm"
      />

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {SITE_CONTENT.benefits.items.map((benefit, idx) => {
          const Icon = benefitIcons[idx];
          return (
            <div
              key={idx}
              className="bg-background border border-border rounded-lg p-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 rounded-lg p-3 flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-3 text-lg">
                    {benefit.heading}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-primary/10 border border-primary/30 rounded-lg p-8">
        <p className="text-foreground font-semibold mb-2">
          The Bigger Picture
        </p>
        <p className="text-foreground/80 leading-relaxed">
          When small farmers can manage their own incubation cycles, they gain independence, 
          reduce costs, and increase their confidence in farm operations. This isn&apos;t just 
          about a product—it&apos;s about enabling farmers to build sustainable, profitable 
          operations at the grassroots level.
        </p>
      </div>
    </Section>
  );
}
