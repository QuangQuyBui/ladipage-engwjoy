import { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  Mic,
  BookOpen,
  Brain,
  MessageSquare,
  ShieldCheck,
  Star,
  CheckCircle2,
  Lightbulb,
  Heart,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Coaching 1:1",
  description:
    "Hành trình 5 tháng thay đổi hoàn toàn tư duy ngôn ngữ với Coach Ngọc Mỹ. Lộ trình 24 buổi coaching cá nhân hóa.",
};

const timeline = [
  {
    month: "Tháng 1",
    title: "Thiết lập nền tảng",
    description: "Thiết lập kỷ luật và tư duy học tập đúng.",
    color: "bg-dusty-rose/20",
  },
  {
    month: "Tháng 2 & 3",
    title: "Bứt phá phản xạ",
    description: "Xây nền tảng vững chắc, bứt phá phản xạ tự nhiên.",
    color: "bg-dusty-rose/40",
  },
  {
    month: "Tháng 4 & 5",
    title: "Làm chủ kỹ năng",
    description: "Làm chủ kỹ năng cao cấp (Public Speaking, Storytelling, EQ).",
    color: "bg-dusty-rose/60",
  },
];

const values = [
  {
    icon: MessageSquare,
    title: "Cải thiện giao tiếp đến mức độ tự nhiên",
    items: [
      "Tự tin diễn đạt ý tưởng, suy nghĩ",
      "Phản ứng nhanh nhạy trong mọi tình huống",
      "Sử dụng ngôn ngữ cơ thể và phi ngôn ngữ hiệu quả",
    ],
  },
  {
    icon: Mic,
    title: "Bí quyết vàng để phát âm hoàn hảo",
    items: [
      "Luyện cột hơi chuẩn: Kỹ thuật hít thở sâu và kiểm soát hơi thở để giọng nói vang, rõ ràng và có lực hơn",
      "Phát âm từng âm: Sửa từng lỗi phát âm nhỏ nhất, đảm bảo bạn nói đúng trong âm tiết trong tiếng Anh",
      "Nhấn nhá và ngữ điệu: Học cách nhấn trọng âm, lên xuống giọng tự nhiên như người bản xứ",
    ],
  },
  {
    icon: BookOpen,
    title: "Kể chuyện hấp dẫn",
    items: [
      "Biết cách xây dựng cấu trúc câu chuyện lôi cuốn",
      "Sử dụng ngôn ngữ hình ảnh và cảm xúc để thu hút",
      "Áp dụng Storytelling vào giao tiếp hàng ngày, thuyết trình hay phỏng vấn",
    ],
  },
  {
    icon: Brain,
    title: "Phát triển kỹ năng mềm",
    items: [
      "Sáng tạo: Kích hoạt tư duy đột phá, tìm kiếm giải pháp mới",
      "Hiểu mình: Nắm bắt phong cách học tập, giao tiếp của bản thân",
      "Tư duy phản biện: Phân tích thông tin, đặt câu hỏi và đưa ra lập luận chặt chẽ",
      "Nhạy bén về EQ: Phát triển trí tuệ cảm xúc, thấu hiểu người khác",
    ],
  },
];

export default function CoachingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-dusty-rose/10" />
        <div className="absolute top-32 right-0 w-72 h-72 rounded-full bg-dusty-rose/8 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-28 pb-16 md:pt-36 md:pb-24 w-full">
          <div className="max-w-3xl">
            <AnimatedSection>
              <span className="inline-block px-4 py-1.5 rounded-full bg-dusty-rose/10 text-dusty-rose text-sm font-medium mb-6">
                Dịch Vụ Cao Cấp
              </span>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <h1 className="text-[28px] md:text-[44px] lg:text-[52px] font-bold leading-[1.2] text-text-primary">
                Hành trình <span className="text-dusty-rose">5 tháng</span> thay
                đổi hoàn toàn tư duy ngôn ngữ.
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <p className="mt-6 text-base md:text-lg text-text-secondary max-w-2xl leading-relaxed">
                Lộ trình 24 buổi coaching cá nhân hóa, giúp bạn từ sợ nói tiếng Anh
                đến tự tin giao tiếp, thuyết trình và kể chuyện bằng cảm xúc.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={300}>
              <Button
                href="https://forms.gle/FZsdCmbeENeQcubAA"
                external
                size="lg"
                className="mt-8"
              >
                Đăng ký tư vấn lộ trình
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading title="Lộ trình Coaching 1:1" />
          </AnimatedSection>

          {/* Mobile: vertical, Desktop: horizontal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {timeline.map((item, i) => (
              <AnimatedSection key={i} delay={i * 120}>
                <div className="relative">
                  {/* Connector line */}
                  {i < timeline.length - 1 && (
                    <div className="hidden md:block absolute top-12 left-[calc(100%+1rem)] w-[calc(100%-2rem)] h-[2px] bg-dusty-rose/20" />
                  )}
                  <div className="p-6 md:p-8 rounded-2xl bg-cream border border-border">
                    <div
                      className={`inline-flex items-center justify-center px-4 py-2 rounded-full ${item.color} text-dusty-rose text-sm font-semibold mb-4`}
                    >
                      {item.month}
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading title="Giá trị bạn nhận được" />
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {values.map((value, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-lg transition-shadow duration-300 h-full">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-dusty-rose/10 flex items-center justify-center">
                      <value.icon className="w-6 h-6 text-dusty-rose" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-text-primary pt-2">
                      {value.title}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {value.items.map((item, j) => (
                      <li key={j} className="flex gap-3 text-text-secondary text-sm md:text-base leading-relaxed">
                        <CheckCircle2 className="w-5 h-5 text-trust-green shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Placeholder */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              title="Feedback của học viên"
              subtitle="Những chia sẻ chân thực từ học viên đã trải nghiệm hành trình cùng Coach Ngọc Mỹ."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="bg-cream rounded-2xl p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-dusty-rose/20 flex items-center justify-center">
                      <span className="text-dusty-rose font-semibold text-sm">
                        HV
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-text-primary text-sm">
                        Học viên {i}
                      </p>
                      <div className="flex gap-0.5 mt-0.5">
                        {[...Array(5)].map((_, s) => (
                          <Star
                            key={s}
                            className="w-3.5 h-3.5 text-warning-orange fill-warning-orange"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="aspect-video rounded-xl bg-dusty-rose/10 flex items-center justify-center">
                    <p className="text-warm-grey text-xs">
                      testimonial-{i}.jpg
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Guarantee */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <SectionHeading title="Học phí đầu tư" />
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-dusty-rose/20">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dusty-rose/10 text-dusty-rose text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                Premium Coaching
              </div>
              <p className="text-4xl md:text-5xl font-bold text-text-primary">
                25.000.000
                <span className="text-lg md:text-xl font-normal text-text-secondary ml-1">
                  VNĐ
                </span>
              </p>
              <p className="mt-2 text-text-secondary">
                Lộ trình 24 buổi / 5 tháng
              </p>

              <div className="mt-8 pt-8 border-t border-border">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <ShieldCheck className="w-6 h-6 text-trust-green" />
                  <p className="font-semibold text-text-primary">
                    Cam kết hoàn học phí 100%
                  </p>
                </div>
                <p className="text-sm text-text-secondary max-w-lg mx-auto leading-relaxed">
                  Nếu bạn đi hết lộ trình và thực hiện đúng hướng dẫn của Coach
                  mà không thấy cải thiện, bạn sẽ được hoàn tiền 100%.
                </p>
              </div>

              <Button
                href="https://forms.gle/FZsdCmbeENeQcubAA"
                external
                size="lg"
                className="mt-8"
              >
                Đăng ký tư vấn lộ trình ngay
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="mt-6 text-xs text-text-light">
              Lưu ý: Hoàn tiền không áp dụng cho các lý do như lười biếng, không
              hợp, bận rộn – chỉ chấp nhận trường hợp bạn đã hoàn thành lộ
              trình đúng hướng dẫn mà vẫn không thấy tiến bộ.
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
