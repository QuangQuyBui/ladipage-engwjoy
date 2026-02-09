import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Heart, ShieldCheck, TrendingUp } from "lucide-react";

const pillars = [
  {
    icon: Heart,
    title: "Kết nối nội tâm",
    description: "Dùng ngôn ngữ để thấu hiểu chính mình.",
  },
  {
    icon: ShieldCheck,
    title: "An toàn & Tử tế",
    description:
      "Một không gian học tập không phán xét, nơi bạn được là chính mình.",
  },
  {
    icon: TrendingUp,
    title: "Chủ động",
    description:
      "Trở thành người học độc lập, nắm vững tư duy và phương pháp bền vững.",
  },
];

export function PhilosophySection() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Subtle bg gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream to-dusty-rose/5" />

      <div className="relative max-w-7xl mx-auto">
        <AnimatedSection>
          <SectionHeading
            title="Tại sao lại là 'Speak with Joy'?"
            subtitle="Tiếng Anh tại Speak with Joy không chỉ là môn học, đó là hành trình."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {pillars.map((pillar, i) => (
            <AnimatedSection key={i} delay={i * 120}>
              <div className="text-center p-6 md:p-10 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/80 hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-dusty-rose/10 flex items-center justify-center">
                  <pillar.icon
                    className="w-7 h-7 text-dusty-rose"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-3">
                  {pillar.title}
                </h3>
                <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
