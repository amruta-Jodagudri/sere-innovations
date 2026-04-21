import { AlertCircle } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";

export default function Problem() {
  return (
    <Section id="problem" className="bg-background py-16 md:py-20">
      <SectionTitle
        subtitle={SITE_CONTENT.problem.title}
        title={SITE_CONTENT.problem.heading}
      />

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 mt-1">
            <AlertCircle className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              The Challenge
            </h3>
            <ul className="space-y-3">
              {SITE_CONTENT.problem.points.map((point, idx) => (
                <li key={idx} className="flex gap-3 text-foreground/80">
                  <span className="text-primary font-bold flex-shrink-0">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-secondary/20 border border-secondary rounded-lg p-8 flex flex-col justify-center">
          <p className="text-base text-foreground/80 leading-relaxed">
            Small poultry farmers often rely on external hatcheries, creating dependency, 
            increasing costs, and limiting their control over operations. This creates a real 
            bottleneck for farm growth and profitability.
          </p>
          <p className="text-base text-foreground/80 leading-relaxed mt-4">
            What if farmers could manage their own hatching cycles affordably and simply?
          </p>
        </div>
      </div>
    </Section>
  );
}
