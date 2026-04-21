import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLSection> {
  id?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`px-4 sm:px-6 lg:px-8 py-12 md:py-16 ${className}`}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}
