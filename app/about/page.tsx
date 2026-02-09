import { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  Award,
  BookOpen,
  Brain,
  Heart,
  Key,
  Lightbulb,
  Mic2,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Về Coach Ngọc Mỹ",
  description:
    "Tôi không chỉ dạy Tiếng Anh, tôi giúp bạn tìm thấy tiếng nói và sự tự tin của chính mình. Hơn 5 năm kinh nghiệm coaching thực chiến.",
};

const stats = [
  { value: "5+", label: "Năm kinh nghiệm coaching thực chiến", suffix: "năm" },
  { value: "100%", label: "Học viên hài lòng và tự tin hơn", suffix: "" },
  { value: "90%", label: "Phản hồi vượt xa mong đợi ban đầu", suffix: "" },
];

const achievements = [
  {
    icon: Trophy,
    title: "Giải Nhất",
    description: "Public Speaking Tiếng Anh cấp Câu lạc bộ",
  },
  {
    icon: Award,
    title: "Giải Nhì",
    description: "Public Speaking Tiếng Anh cấp Khu vực",
  },
  {
    icon: Mic2,
    title: "Top 5",
    description:
      "Cuộc thi Public Speaking quy mô toàn quốc do JCI Việt Nam tổ chức",
  },
];

const pillars = [
  {
    icon: Key,
    title: "Người học tự chủ",
    description:
      "Tôi không chỉ dạy bạn kiến thức, tôi dạy bạn 'cách học' để bạn có thể tự bước đi trên đôi chân của mình.",
  },
  {
    icon: Brain,
    title: "Đúng bản chất",
    description:
      "Hiểu cách não bộ ghi nhớ để học nhanh hơn nhưng lại bền vững hơn.",
  },
  {
    icon: Heart,
    title: "Hiện diện & Chân thành",
    description:
      "Tiếng Anh phải là ngôn ngữ của sự thật. Khi bạn nói bằng cảm xúc thật, ngôn ngữ sẽ tự động tuôn chảy.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-dusty-rose/8" />
        <div className="absolute top-24 right-10 w-72 h-72 rounded-full bg-dusty-rose/6 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-28 pb-16 md:pt-36 md:pb-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div className="order-2 lg:order-1">
              <AnimatedSection>
                <span className="inline-block px-4 py-1.5 rounded-full bg-dusty-rose/10 text-dusty-rose text-sm font-medium mb-6">
                  Coach Ngọc Mỹ
                </span>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h1 className="text-[26px] md:text-[40px] lg:text-[48px] font-bold leading-[1.2] text-text-primary">
                  Tôi không chỉ dạy Tiếng Anh, tôi giúp bạn tìm thấy{" "}
                  <span className="text-dusty-rose">
                    tiếng nói và sự tự tin
                  </span>{" "}
                  của chính mình.
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p className="mt-6 text-base md:text-lg text-text-secondary leading-relaxed">
                  Chào bạn, tôi là Ngọc Mỹ - một người đồng hành trên hành
                  trình kết nối ngôn ngữ và nội tâm.
                </p>
              </AnimatedSection>
            </div>

            {/* Image Placeholder */}
            <AnimatedSection
              animation="fade-in"
              delay={200}
              className="order-1 lg:order-2"
            >
              <div className="relative aspect-[3/4] max-w-sm mx-auto lg:max-w-none">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-dusty-rose/15 via-dusty-rose-light/25 to-cream overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-dusty-rose/20 flex items-center justify-center">
                        <Sparkles className="w-10 h-10 text-dusty-rose" />
                      </div>
                      <p className="text-dusty-rose font-medium text-sm">
                        about-coach-hero.jpg
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 w-full h-full rounded-3xl border-2 border-dusty-rose/15 -z-10" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* My Story */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <SectionHeading title="Câu chuyện của tôi" />
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            <AnimatedSection className="lg:col-span-3">
              <div className="prose prose-lg max-w-none">
                <p className="text-text-secondary leading-[1.8] text-base md:text-lg">
                  Tôi bắt đầu hành trình dạy học cách đây hơn 5 năm. Ban đầu,
                  gia sư chỉ là công việc giúp tôi trang trải tài chính. Nhưng
                  càng tiếp xúc với nhiều học viên, tôi càng nhận ra một thực tế
                  đau lòng:{" "}
                  <strong className="text-text-primary">
                    Có rất nhiều người cực kỳ nỗ lực, dành cả thanh xuân để học
                    Tiếng Anh nhưng vẫn mãi kẹt trong vòng xoáy &ldquo;học rồi
                    quên, muốn nói nhưng lại sợ&rdquo;.
                  </strong>
                </p>
                <p className="text-text-secondary leading-[1.8] text-base md:text-lg mt-5">
                  Họ không thiếu chăm chỉ, cái họ thiếu là một{" "}
                  <em className="text-dusty-rose font-semibold not-italic">
                    Bản đồ học đúng
                  </em>
                  .
                </p>
                <p className="text-text-secondary leading-[1.8] text-base md:text-lg mt-5">
                  Chính vì sự trăn trở đó, tôi quyết định không dừng lại ở việc
                  dạy &ldquo;mẹo&rdquo; hay dạy &ldquo;vẹt&rdquo;. Tôi theo học
                  Văn bằng 2 Ngôn ngữ Anh để chuẩn hóa kiến thức sư phạm và đi
                  sâu vào nghiên cứu cách não bộ vận hành khi tiếp nhận ngôn ngữ.
                  Từ những lớp gia sư nhỏ,{" "}
                  <strong className="text-dusty-rose">Speak with Joy</strong> đã
                  ra đời – nơi tôi không chỉ truyền đạt kiến thức, mà còn là nơi
                  bạn tìm thấy sự an toàn để bắt đầu lại với Tiếng Anh bằng một
                  niềm vui thuần khiết.
                </p>
              </div>
            </AnimatedSection>

            {/* Supporting image placeholder */}
            <AnimatedSection
              animation="fade-in"
              delay={200}
              className="lg:col-span-2"
            >
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-dusty-rose/10 to-cream flex items-center justify-center">
                <div className="text-center p-6">
                  <BookOpen className="w-12 h-12 mx-auto text-dusty-rose/40 mb-3" />
                  <p className="text-warm-grey text-xs">
                    coach-teaching-moment.jpg
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-gradient-to-br from-dusty-rose/5 to-cream">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 120}>
                <div className="text-center p-8 md:p-10 rounded-2xl bg-white/70 backdrop-blur-sm">
                  <p className="text-4xl md:text-5xl font-bold text-dusty-rose">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm md:text-base text-text-secondary">
                    {stat.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise & Achievements */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              title="Nền tảng chuyên môn & Thành tích"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Education */}
            <AnimatedSection>
              <div className="bg-cream rounded-2xl p-6 md:p-8 h-full">
                <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-5 flex items-center gap-3">
                  <BookOpen className="w-6 h-6 text-dusty-rose" />
                  Học vấn & Sư phạm
                </h3>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-text-secondary leading-relaxed">
                    <Lightbulb className="w-5 h-5 text-warning-orange shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-text-primary">
                        Cử nhân Văn bằng 2 Ngôn ngữ Anh:
                      </strong>{" "}
                      Nắm vững nền tảng ngôn ngữ học và phương pháp giảng dạy
                      hiện đại.
                    </span>
                  </li>
                  <li className="flex gap-3 text-text-secondary leading-relaxed">
                    <Lightbulb className="w-5 h-5 text-warning-orange shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-text-primary">
                        Kỹ năng giảng dạy xuất sắc:
                      </strong>{" "}
                      Được đánh giá cao trong các kỳ thi thực hành (Demo
                      Teaching) với điểm ấn tượng từ 8.5 – 9.0/10.
                    </span>
                  </li>
                </ul>
              </div>
            </AnimatedSection>

            {/* Public Speaking */}
            <AnimatedSection delay={150}>
              <div className="bg-cream rounded-2xl p-6 md:p-8 h-full">
                <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-5 flex items-center gap-3">
                  <Mic2 className="w-6 h-6 text-dusty-rose" />
                  Kỹ năng diễn thuyết
                </h3>
                <ul className="space-y-4">
                  {achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-text-secondary leading-relaxed"
                    >
                      <item.icon className="w-5 h-5 text-warning-orange shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-text-primary">
                          {item.title}
                        </strong>{" "}
                        {item.description}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-text-light italic">
                  Đây là minh chứng cho việc Coach không chỉ giỏi tiếng Anh mà
                  còn giỏi cách truyền đạt và thuyết trình lôi cuốn.
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Credentials image placeholder */}
          <AnimatedSection delay={200}>
            <div className="mt-8 aspect-[16/6] md:aspect-[16/4] rounded-2xl bg-gradient-to-r from-dusty-rose/10 via-cream to-dusty-rose/5 flex items-center justify-center">
              <div className="text-center p-6">
                <Award className="w-12 h-12 mx-auto text-dusty-rose/30 mb-3" />
                <p className="text-warm-grey text-xs">
                  credentials-achievements.jpg
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              title="Triết lý đào tạo"
              subtitle="Tôi tin rằng mỗi người là một cá thể độc lập với cách tiếp nhận thông tin khác nhau. Vì vậy, triết lý của tôi dựa trên 3 trụ cột:"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {pillars.map((pillar, i) => (
              <AnimatedSection key={i} delay={i * 120}>
                <div className="text-center p-6 md:p-10 rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-lg transition-all duration-300 h-full">
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-dusty-rose/10 flex items-center justify-center">
                    <pillar.icon
                      className="w-8 h-8 text-dusty-rose"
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

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <Users className="w-12 h-12 mx-auto text-dusty-rose mb-6" />
            <h2 className="text-2xl md:text-4xl font-semibold text-text-primary mb-4">
              Sẵn sàng bắt đầu hành trình?
            </h2>
            <p className="text-text-secondary text-base md:text-lg mb-8 leading-relaxed">
              Hãy để Coach Ngọc Mỹ đồng hành cùng bạn trên con đường chinh phục
              tiếng Anh với niềm vui và sự tự tin.
            </p>
            <Button href="https://forms.gle/FZsdCmbeENeQcubAA" external size="lg">
              Đăng ký tư vấn lộ trình ngay
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
