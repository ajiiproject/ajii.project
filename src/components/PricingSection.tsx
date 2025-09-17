import { Button } from "@/components/ui/button";
import { Check, MessageCircle, Star, Zap, Crown } from "lucide-react";

const PricingSection = () => {
  const packages = [
    {
      name: "Pemula",
      price: "949K",
      period: "per project",
      description: "Cocok untuk UMKM, start-up, pelajar, dan mahasiswa",
      icon: Zap,
      features: [
        "1 Desain Logo",
        "5 Desain Sosial Media",
        "Free 1 Desain Poster",
        "Free Revisi Minor 1x Per Desain",
      ],
      popular: false,
      cta: "Order Paket Pemula"
    },
    {
      name: "Standard",
      price: "1.499K",
      period: "per project",
      description: "Cocok untuk UMKM, start-up, pelajar, dan mahasiswa",
      icon: Star,
      features: [
        "1 Desain Logo",
        "10 Desain Sosial Media",
        "Free Desain Sorotan Instagram",
        "Free 1 Desain Poster",
        "Free 1 Desain Banner",
        "Free Revisi Minor 2x Per Desain"    
      ],
      popular: true,
      cta: "Order Paket Standard"
    },
    {
      name: "Senior",
      price: "2.499K",
      period: "per project",
      description: "Cocok untuk UMKM, start-up, pelajar, dan mahasiswa",
      icon: Crown,
      features: [
        "1 Desain Logo",
        "15 Desain Sosial Media",
        "Free Desain Sorotan Instagram",
        "Free 1 Desain Poster",
        "Free 1 Desain Banner",
        "Free 1 Desain Apparrel",
        "Free Revisi Minor 3x Per Desain"    
      ],
      popular: false,
      cta: "Order Paket Senior"
    }
  ];

  const handleWhatsAppOrder = (packageName: string) => {
    const message = `Hi Panji! I'm interested in the ${packageName} package. Can you provide more details?`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6283816761278`, "_blank");
  };

  return (
    <section id="pricelist" className="section-padding bg-gradient-to-b from-accent/10 to-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-brand-purple/10 text-brand-purple rounded-full text-sm font-medium mb-4">
            Pricelist
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pilih Layanan <span className="gradient-text">Yang Anda Butuhkan</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Kami hadir untuk membantu UMKM, start-up, pelajar, dan mahasiswa dalam membangun identitas visual yang profesional serta meningkatkan kualitas branding dan komunikasi.
            </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={pkg.name}
              className={`relative bg-card border rounded-2xl p-8 hover-lift transition-all duration-300 ${
                pkg.popular 
                  ? "border-brand-purple shadow-lg scale-105" 
                  : "border-border hover:border-brand-purple/50"
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-brand-purple to-brand-purple-light text-white px-6 py-2 rounded-full text-sm font-medium">
                    Paling Populer
                  </div>
                </div>
              )}

              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-6 ${
                pkg.popular 
                  ? "bg-gradient-to-r from-brand-purple to-brand-purple-light text-white" 
                  : "bg-brand-purple/10 text-brand-purple"
              }`}>
                <pkg.icon className="h-6 w-6" />
              </div>

              {/* Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-brand-purple">IDR {pkg.price}</span>
                  <span className="text-muted-foreground ml-2">/{pkg.period}</span>
                </div>
              </div>

              {/* Features */}
              <div className="mb-8">
                <ul className="space-y-4">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <Button
                variant={pkg.popular ? "cta" : "outline-purple"}
                size="lg"
                className="w-full"
                onClick={() => handleWhatsAppOrder(pkg.name)}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                {pkg.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-card border border-border rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-4">Butuh Layanan Yang Berbeda?</h3>
            <p className="text-muted-foreground mb-6">
              Kami mempunyai layanan yang berbeda untuk memenuhi kebutuhan Anda.
            </p>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => handleWhatsAppOrder("Custom")}
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Lihat Layanan Lainnya
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;