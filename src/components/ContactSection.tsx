import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageCircle, Mail, MapPin, Instagram, Send } from "lucide-react";

// Custom TikTok Icon
const TiktokIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    fill="currentColor"
    className="w-5 h-5"
  >
    <path d="M224 80.14a79.58 79.58 0 0 1-47.95-15.93V160a72 72 0 1 1-72-72 73 73 0 0 1 9 .57v40.42a32 32 0 1 0 23 30.88V16h39a40 40 0 0 0 40 40Z" />
  </svg>
);

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Panji! I'm ${formData.name}.\n\nEmail: ${formData.email}\n\nMessage: ${formData.message}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6283816761278?text=${encodedMessage}`, "_blank");
  };

  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/ajii.project",
      color: "hover:text-pink-500",
    },
    {
      name: "Tiktok",
      icon: TiktokIcon,
      url: "https://tiktok.com/@pnjijtmka",
      color: "hover:text-black",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: "https://wa.me/6283816761278",
      color: "hover:text-green-500",
    },
  ];

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-brand-purple/10 text-brand-purple rounded-full text-sm font-medium mb-4">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Konsultasi <span className="gradient-text">Aja Dulu</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Kami siap membantu anda dalam membangun identitas visual yang
            profesional serta meningkatkan kualitas branding dan komunikasi.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-6">Kirim Pesan</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Masukkan nama lengkap Anda"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Masukkan email Anda"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="message">Pesan</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tulis pesan Anda"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="mt-2 resize-none"
                />
              </div>

              <Button type="submit" variant="cta" size="lg" className="w-full">
                <Send className="mr-2 h-4 w-4" />
                Kirim Pesan via WhatsApp
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Direct Contact */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Hubungi Kami</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-brand-purple/10 rounded-lg flex items-center justify-center mr-4">
                    <MessageCircle className="h-6 w-6 text-brand-purple" />
                  </div>
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <p className="text-muted-foreground text-sm">
                      +62 838-1676-1278
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-brand-purple/10 rounded-lg flex items-center justify-center mr-4">
                    <Mail className="h-6 w-6 text-brand-purple" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground text-sm">
                      ajiiproject23@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-brand-purple/10 rounded-lg flex items-center justify-center mr-4">
                    <MapPin className="h-6 w-6 text-brand-purple" />
                  </div>
                  <div>
                    <p className="font-medium">Lokasi</p>
                    <p className="text-muted-foreground text-sm">
                      Tasikmalaya, Jawa Barat, Indonesia
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Button */}
              <Button
                variant="hero"
                size="lg"
                className="w-full mt-8"
                onClick={() =>
                  window.open("https://wa.me/6283816761278", "_blank")
                }
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Chat via WhatsApp
              </Button>
            </div>

            {/* Social Media */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-6">
                Ikuti Sosial Media Kami
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-muted rounded-lg flex items-center justify-center transition-all duration-300 hover:bg-brand-purple/10 ${social.color}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
              <p className="text-muted-foreground text-sm mt-4">
                Lihat karya terbaru dan proses kreatif kami di sosial media
              </p>
            </div>

            {/* Availability */}
            <div className="bg-gradient-to-br from-brand-purple/10 to-brand-purple-light/10 border border-brand-purple/20 rounded-2xl p-8">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                <h3 className="text-xl font-semibold text-brand-purple">
                  Available for Projects
                </h3>
              </div>
              <p className="text-foreground text-sm leading-relaxed">
                Kami siap membantu anda dalam membangun identitas visual yang
                profesional serta meningkatkan kualitas branding dan komunikasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
