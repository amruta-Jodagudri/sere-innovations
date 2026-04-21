import {
  Thermometer,
  Droplets,
  RotateCcw,
  Users,
  DollarSign,
  Eye,
} from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";

const featureIcons = [
  Thermometer,
  Droplets,
  RotateCcw,
  Users,
  DollarSign,
  Eye,
];

export default function Features() {
  return (
    <Section id="features" className="bg-background py-16 md:py-20">
      <SectionTitle
        subtitle={SITE_CONTENT.features.title}
        title="Key Features"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {SITE_CONTENT.features.items.map((feature, idx) => {
          const Icon = featureIcons[idx];
          return (
            <div
              key={idx}
              className="bg-secondary/10 border border-border rounded-lg p-6 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 rounded-lg p-3 flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2 text-lg">
                    {feature.name}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-accent/5 border-l-4 border-primary rounded-r-lg p-6">
        <p className="text-foreground/80 text-base leading-relaxed">
          Every feature is designed with the farmer in mind. No unnecessary complexity—just 
          practical tools that work reliably in real farm conditions.
        </p>
      </div>
    </Section>
  );
}
