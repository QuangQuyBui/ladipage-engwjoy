import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-dusty-rose/10" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-[-5%] w-64 h-64 md:w-[500px] md:h-[500px] rounded-full bg-dusty-rose/8 blur-3xl" />
      <div className="absolute bottom-10 left-[-5%] w-48 h-48 md:w-80 md:h-80 rounded-full bg-dusty-rose-light/15 blur-2xl" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-24 pb-16 md:pt-32 md:pb-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Column */}
          <div className="order-2 lg:order-1">
            <AnimatedSection animation="fade-up">
              <span className="inline-block px-4 py-1.5 rounded-full bg-dusty-rose/10 text-dusty-rose text-sm font-medium mb-6">
                Coaching Tiếng Anh Cá Nhân Hóa
              </span>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-[28px] md:text-[44px] lg:text-[52px] font-bold leading-[1.2] text-text-primary">
                Học tiếng Anh không chỉ để{" "}
                <span className="text-dusty-rose">&ldquo;biết thêm&rdquo;</span> – mà để{" "}
                <em className="not-italic bg-gradient-to-r from-dusty-rose to-dusty-rose-hover bg-clip-text text-transparent">
                  nói được, nói đúng, nói hay
                </em>{" "}
                và nói có cảm xúc.
              </h1>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="mt-6 text-base md:text-lg text-text-secondary max-w-xl leading-relaxed">
                Phá vỡ rào cản ngôn ngữ, tìm lại sự tự tin và kết nối sâu sắc
                với chính mình thông qua lộ trình học bài bản và đầy cảm hứng.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button
                  href="https://forms.gle/FZsdCmbeENeQcubAA"
                  external
                  size="lg"
                  fullWidth
                  className="sm:w-auto"
                >
                  Đăng ký tư vấn lộ trình ngay
                </Button>
                <Button
                  href="/coaching"
                  variant="secondary"
                  size="lg"
                  fullWidth
                  className="sm:w-auto"
                >
                  Tìm hiểu thêm
                </Button>
              </div>
            </AnimatedSection>
          </div>

          {/* Image Placeholder */}
          <AnimatedSection animation="fade-in" delay={200} className="order-1 lg:order-2">
            <div className="relative aspect-[3/4] md:aspect-[4/5] lg:aspect-[3/4] max-w-sm mx-auto lg:max-w-none">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-dusty-rose/20 via-dusty-rose-light/30 to-cream overflow-hidden">
                {/* Placeholder pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-dusty-rose/20 flex items-center justify-center">
                      <span className="text-4xl">✨</span>
                    </div>
                    <p className="text-dusty-rose font-medium text-sm">
                      hero-coach-portrait.jpg
                    </p>
                    <p className="text-warm-grey text-xs mt-1">
                      Coach Ngọc Mỹ
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl border-2 border-dusty-rose/20 -z-10" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
