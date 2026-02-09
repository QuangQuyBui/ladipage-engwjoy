import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BookOpen, MessageCircleWarning, CalendarOff, Smartphone } from "lucide-react";

const painPoints = [
  {
    icon: BookOpen,
    description:
      "Học nhiều nhưng nhanh quên vì chỉ học ký tự khô khan, không gắn liền đời sống.",
  },
  {
    icon: MessageCircleWarning,
    description:
      "Nghe - Đọc ổn nhưng nói gượng, phản xạ chậm và luôn sợ sai khi giao tiếp.",
  },
  {
    icon: CalendarOff,
    description:
      "Thiếu kỷ luật và môi trường rèn luyện, dẫn đến việc học ngắt quãng, mông lung.",
  },
  {
    icon: Smartphone,
    description:
      "Phụ thuộc hoàn toàn vào công cụ dịch thuật khi cần trao đổi cơ bản trong công việc.",
  },
];

export function PainPointsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <SectionHeading
            title="Bạn không thiếu chăm chỉ. Bạn thiếu một phương pháp học đúng."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {painPoints.map((point, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <Card
                icon={point.icon}
                description={point.description}
                className="h-full bg-cream/50"
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
