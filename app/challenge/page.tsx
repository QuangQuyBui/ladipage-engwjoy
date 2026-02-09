import { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import {
  KeyRound,
  Flame,
  ShieldCheck,
  Tag,
  Clock,
  Users,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Thử thách 60 ngày",
  description:
    "60 Ngày Đánh Thức Bản Năng Ngôn Ngữ - Biến việc học Tiếng Anh thành hành trình khám phá đầy niềm vui.",
};

const phases = [
  {
    icon: KeyRound,
    phase: "Giai đoạn 1",
    title: "Khai phóng phương pháp",
    period: "6 tuần đầu: 6/4 - 17/5",
    format: "1 buổi học trực tiếp mỗi tuần cùng Coach Ngọc Mỹ",
    items: [
      "Hiểu về cách não bộ vận hành trong việc tiếp nhận ngôn ngữ",
      "Học kỹ thuật \"kết nối nội tâm\" để tháo gỡ nỗi sợ nói sai",
      "Trang bị bộ công cụ tự học độc lập để không còn phụ thuộc vào giáo viên",
    ],
    accent: "from-dusty-rose/10 to-dusty-rose/5",
    iconBg: "bg-dusty-rose/15",
  },
  {
    icon: Flame,
    phase: "Giai đoạn 2",
    title: "Kỷ luật tự thân",
    period: "3 tuần tiếp theo: 18/5 - 7/6",
    format: "Thử thách 21 ngày tự học liên tục",
    items: [
      "Áp dụng phương pháp đã học vào thực tế đời sống hàng ngày",
      "Xây dựng thói quen \"tắm\" ngôn ngữ và phản xạ tự nhiên",
      "Sự đồng hành và giám sát từ cộng đồng Speak with Joy để giữ vững ngọn lửa quyết tâm",
    ],
    accent: "from-warning-orange/10 to-warning-orange/5",
    iconBg: "bg-warning-orange/15",
  },
];

const pricingTiers = [
  {
    period: "Từ nay đến hết 03/03",
    price: "999.000",
    label: "Ưu đãi Early Bird",
    badge: "BEST VALUE",
    highlighted: true,
  },
  {
    period: "Từ 04/03 đến 15/03",
    price: "1.500.000",
    label: "Giá tiêu chuẩn",
    badge: null,
    highlighted: false,
  },
  {
    period: "Từ 16/03 đến 29/03",
    price: "2.000.000",
    label: "Giá sát ngày khai giảng",
    badge: null,
    highlighted: false,
  },
];

const faqItems = [
  {
    question: "Lớp học diễn ra ở đâu?",
    answer:
      "Qua nền tảng Zoom và nhóm kín hỗ trợ rèn luyện hàng ngày.",
  },
  {
    question: "Tôi mất gốc có tham gia được không?",
    answer:
      "Thử thách tập trung vào phương pháp và thói quen, cực kỳ phù hợp cho người bắt đầu hoặc muốn xây lại nền tảng đúng cách.",
  },
];

export default function ChallengePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-warning-orange/8" />
        <div className="absolute top-20 left-[-5%] w-64 h-64 rounded-full bg-warning-orange/8 blur-3xl" />
        <div className="absolute bottom-20 right-[-5%] w-80 h-80 rounded-full bg-dusty-rose/8 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-28 pb-16 md:pt-36 md:pb-24 w-full">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatedSection>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warning-orange/10 text-warning-orange text-sm font-medium mb-6">
                <Clock className="w-4 h-4" />
                60 Ngày Thay Đổi
              </span>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <h1 className="text-[28px] md:text-[44px] lg:text-[52px] font-bold leading-[1.2] text-text-primary">
                60 Ngày{" "}
                <span className="text-dusty-rose">Đánh Thức Bản Năng</span>{" "}
                Ngôn Ngữ
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <p className="mt-6 text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
                Đừng học Tiếng Anh như một nghĩa vụ. Hãy biến nó thành một hành
                trình khám phá, nơi niềm vui và kỷ luật song hành để tạo nên sự
                thay đổi bền vững.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={300}>
              <Button
                href="https://forms.gle/FZsdCmbeENeQcubAA"
                external
                size="lg"
                className="mt-8"
              >
                Đăng ký tham gia ngay – Nhận ưu đãi Early Bird
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Journey / Roadmap */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              title="Lộ trình chinh phục"
              subtitle="Hành trình 60 ngày được thiết kế khoa học với 2 giai đoạn rõ ràng."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {phases.map((phase, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div
                  className={`rounded-2xl bg-gradient-to-br ${phase.accent} border border-border p-6 md:p-8 h-full`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl ${phase.iconBg} flex items-center justify-center`}
                    >
                      <phase.icon
                        className="w-6 h-6 text-dusty-rose"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-warm-grey uppercase tracking-wider">
                        {phase.phase}
                      </p>
                      <h3 className="text-lg md:text-xl font-semibold text-text-primary">
                        {phase.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-warm-grey mb-2">{phase.period}</p>
                  <div className="flex items-center gap-2 mb-5 text-sm text-text-secondary">
                    <Users className="w-4 h-4 text-dusty-rose shrink-0" />
                    <span>{phase.format}</span>
                  </div>

                  <ul className="space-y-3">
                    {phase.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm md:text-base text-text-secondary leading-relaxed"
                      >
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

      {/* Pricing */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              title="Chính sách học phí"
              subtitle="Đăng ký sớm – Tiết kiệm nhiều hơn."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 max-w-4xl mx-auto">
            {pricingTiers.map((tier, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div
                  className={`relative rounded-2xl p-6 md:p-8 text-center transition-all duration-300 h-full ${
                    tier.highlighted
                      ? "bg-white shadow-[0_4px_24px_rgba(212,165,165,0.2)] border-2 border-dusty-rose scale-[1.02]"
                      : "bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-border"
                  }`}
                >
                  {tier.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-warning-orange text-white text-xs font-bold rounded-full">
                      {tier.badge}
                    </span>
                  )}
                  <p className="text-sm text-text-secondary mb-3">
                    {tier.period}
                  </p>
                  <p className="text-3xl md:text-4xl font-bold text-text-primary">
                    {tier.price}
                    <span className="text-sm font-normal text-text-secondary ml-1">
                      VNĐ
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-warm-grey">{tier.label}</p>
                  {tier.highlighted && (
                    <div className="mt-4 flex items-center justify-center gap-1.5 text-sm text-dusty-rose font-medium">
                      <Tag className="w-4 h-4" />
                      Tiết kiệm nhất
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={300}>
            <div className="text-center mt-8">
              <Button href="https://forms.gle/FZsdCmbeENeQcubAA" external size="lg">
                Đăng ký tham gia ngay
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Guarantee */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="rounded-2xl bg-gradient-to-br from-trust-green/5 to-trust-green/10 border border-trust-green/20 p-6 md:p-10">
              <div className="flex items-center gap-3 mb-5">
                <ShieldCheck className="w-8 h-8 text-trust-green" />
                <h2 className="text-xl md:text-2xl font-semibold text-text-primary">
                  Lời cam kết từ tâm
                </h2>
              </div>
              <ul className="space-y-4 text-text-secondary text-sm md:text-base leading-relaxed">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-trust-green shrink-0 mt-0.5" />
                  <span>
                    <strong>Buổi chia sẻ tiền khai giảng:</strong> Trước ngày bắt
                    đầu 1 tuần, bạn sẽ được tham gia một buổi chia sẻ sâu về nội
                    dung và cách thức vận hành.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-trust-green shrink-0 mt-0.5" />
                  <span>
                    <strong>Cam kết hoàn tiền 100%:</strong> Sau buổi chia sẻ,
                    nếu bạn nhận thấy chương trình không phù hợp, Speak with Joy
                    cam kết hoàn lại 100% học phí mà không cần lý do.
                  </span>
                </li>
              </ul>
              <p className="mt-5 text-xs text-text-light">
                Lưu ý: Sau khi chính thức bước vào thử thách, chính sách hoàn
                tiền sẽ khép lại để đảm bảo tính kỷ luật và cam kết của cả cộng
                đồng.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <SectionHeading title="Hỏi đáp nhanh" />
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <Accordion items={faqItems} />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
