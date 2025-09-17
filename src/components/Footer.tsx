import { Instagram, Linkedin, MessageCircle, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { name: "Home", href: "hero" },
    // { name: "Profile", href: "profile" },
    { name: "Portfolio", href: "portfolio" },
    { name: "Pricelist", href: "pricelist" },
    { name: "Contact", href: "contact" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/ajii.project",
    },
    // {
    //   name: "LinkedIn",
    //   icon: Linkedin,
    //   url: "https://linkedin.com/in/panjijatmika",
    // },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: "https://wa.me/6283816761278",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:ajiiproject23@gmail.com",
    },
  ];

  return (
    <footer className="bg-gradient-to-t from-accent/20 to-background border-t border-border">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="gradient-text font-bold text-2xl mb-4">
                Aji.Project
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
                Aji.Project adalah layanan penyedia jasa kreatif yang bergerak
                di bidang desain grafis. Kami hadir untuk membantu UMKM,
                start-up, pelajar, dan mahasiswa dalam membangun identitas
                visual yang profesional serta meningkatkan kualitas branding dan
                komunikasi.
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-muted hover:bg-brand-purple/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:text-brand-purple group"
                  >
                    <social.icon className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground hover:text-brand-purple transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold mb-4">Layanan Kami</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>Logo & Brand Identity</li>
                <li>Graphic Design</li>
                <li>Photography</li>
                <li>Videography</li>
                {/* <li>Social Media Assets</li>
                <li>Print Design</li> */}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center text-sm text-muted-foreground">
              <span>© {currentYear} aji.project</span>
              {/* <Heart className="h-4 w-4 text-red-500 mx-2" />
              <span>Made in Tasikmalaya</span> */}
            </div>

            <div className="text-sm text-muted-foreground">
              <span>Cretive Enthusiast</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
