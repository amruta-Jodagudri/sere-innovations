"use client";

import { Mail, Phone, MessageSquare, Users } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import Section from "@/components/common/Section";
import Button from "@/components/common/Button";

const actionIcons = {
  demo: Mail,
  enquire: MessageSquare,
  call: Phone,
  talk: Users,
};

export default function CTA() {
  const handleAction = (action: string) => {
    // In a real app, this would trigger different actions
    // For now, we'll show a simple alert with contact info
    const actions: Record<string, string> = {
      demo: "Request a demo at: hello@sereinnovations.com",
      enquire: "Inquire at: hello@sereinnovations.com",
      call: "Book a call at: hello@sereinnovations.com",
      talk: "Contact us at: hello@sereinnovations.com",
    };
    alert(actions[action] || "Contact us for more information");
  };

  return (
    <Section id="cta" className="bg-primary/10 py-16 md:py-20">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
          {SITE_CONTENT.cta.title}
        </h2>
        <p className="text-lg text-foreground/70 leading-relaxed text-balance">
          {SITE_CONTENT.cta.description}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
        {SITE_CONTENT.cta.options.map((option, idx) => {
          const Icon = actionIcons[option.action as keyof typeof actionIcons];
          return (
            <button
              key={idx}
              onClick={() => handleAction(option.action)}
              className="bg-background border border-border rounded-lg p-6 hover:border-primary hover:bg-primary/5 transition-all duration-200 flex flex-col items-center gap-3 text-center cursor-pointer group"
            >
              <Icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              <span className="font-semibold text-foreground text-sm">
                {option.text}
              </span>
            </button>
          );
        })}
      </div>

      <div className="max-w-2xl mx-auto bg-background border-2 border-primary rounded-lg p-8 text-center">
        <p className="text-foreground/80 mb-4">
          Or reach out directly at:
        </p>
        <a
          href={`mailto:${SITE_CONTENT.footer.contact}`}
          className="text-primary font-semibold text-lg hover:underline"
        >
          {SITE_CONTENT.footer.contact}
        </a>
      </div>
    </Section>
  );
}
