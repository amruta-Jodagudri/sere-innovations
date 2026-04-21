import { CheckCircle } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";

export default function Solution() {
  return (
    <Section id="solution" className="bg-accent/5 py-16 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <SectionTitle
            subtitle={SITE_CONTENT.solution.title}
            title={SITE_CONTENT.solution.heading}
            description={SITE_CONTENT.solution.description}
          />
        </div>

        <div className="bg-background border border-border rounded-lg p-8 shadow-sm">
          <div className="space-y-4">
            {[
              "Temperature & humidity control",
              "Automatic egg turning system",
              "Simple, intuitive operation",
              "Farmer-tested design",
              "Batch monitoring support",
            ].map((point, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground/80">{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-sm text-foreground/60">
              Built from the ground up to understand real farm challenges and provide 
              practical solutions without unnecessary complexity.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
