import { Button } from "@/components/ui/button";
import { ArrowDown, Download, MessageCircle } from "lucide-react";
import profileImage from "@/assets/panji-profile.jpg";

const HeroSection = () => {
  const scrollToPortfolio = () => {
    const element = document.getElementById("portfolio");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center bg-gradient-to-br from-background via-background to-accent/20"
    >
      <div className="container-custom pt-20 md:pt-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="animate-fade-in">
            <div className="mb-6">
              <span className="px-3 py-1 text-sm font-medium text-purple-700 bg-purple-100 rounded-full mb-0 inline-block">
                Creative Enthusiast
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="gradient-text block mb-1">Panji Jatmika</span>
                <span className="text-base md:text-base lg:text-base text-foreground block mb-6">
                  Graphic Designer, Photographer & Videographer
                </span>
              </h1>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                Saya seorang desainer grafis dengan pengalaman dalam pembuatan
                desain branding, media sosial, materi publikasi, dan visual
                promosi. Menguasai berbagai software desain dan terbiasa bekerja
                secara kolaboratif untuk menghasilkan karya visual yang
                konsisten, komunikatif, dan sesuai dengan tujuan brand.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                variant="cta"
                size="xl"
                onClick={() =>
                  window.open("https://drive.google.com/file/d/1xQizuOvuccHUVxpf2ZRk0TUP5ev5Gwqf/view?usp=drivesdk", "_blank")
                }
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Pricelist
              </Button>
              <Button
                variant="outline-purple"
                size="xl"
                onClick={scrollToPortfolio}
              >
                <Download className="mr-2 h-5 w-5" />
                Portfolio
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-purple">100+</div>
                <div className="text-sm text-muted-foreground">Client</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-purple">3+</div>
                <div className="text-sm text-muted-foreground">
                  Tahun Pengalaman
                </div>
              </div>
              {/* <div className="text-center">
                <div className="text-2xl font-bold text-brand-purple">100%</div>
                <div className="text-sm text-muted-foreground">Puas</div>
              </div> */}
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative animate-slide-up">
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/20 to-brand-purple-light/20 rounded-3xl blur-3xl transform rotate-6"></div>
              <div className="relative bg-card rounded-3xl p-8 shadow-xl border border-border">
                <img
                  src={profileImage}
                  alt="Panji Jatmika - Graphic Designer, Photographer & Videographer"
                  className="w-full h-auto rounded-2xl object-cover"
                />
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center px-4 py-2 bg-brand-purple/10 rounded-full">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    <span className="text-sm font-medium text-brand-purple">
                      Available for projects
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Button
            variant="ghost"
            size="icon"
            onClick={scrollToPortfolio}
            className="rounded-full"
          >
            <ArrowDown className="h-9 w-9 text-muted-foreground" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
