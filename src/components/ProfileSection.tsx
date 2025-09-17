import { 
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiAdobepremierepro,
  SiAdobeaftereffects,
  SiCoreldraw,
  SiCanva
} from "react-icons/si";

import { Palette, Camera, Video } from "lucide-react";

const ProfileSection = () => {
  const skills = [
    { name: "Adobe Photoshop", icon: SiAdobephotoshop, color: "text-blue-600" },
    { name: "Adobe Illustrator", icon: SiAdobeillustrator, color: "text-orange-500" },
    { name: "Adobe Premiere Pro", icon: SiAdobepremierepro, color: "text-purple-600" },
    { name: "Adobe After Effects", icon: SiAdobeaftereffects, color: "text-indigo-500" },
    { name: "CorelDRAW", icon: SiCoreldraw, color: "text-green-600" },
    { name: "Canva", icon: SiCanva, color: "text-pink-500" },
  ];

  return (
    <section id="profile" className="section-padding bg-gradient-to-b from-background to-accent/10">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Skills Grid */}
          <div className="text-center mb-16">
            <h3 className="inline-block px-4 py-2 bg-brand-purple/10 text-brand-purple rounded-full text-sm font-medium mb-9">
              Aplikasi Yang Digunakan
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {skills.map((skill) => (
                <div key={skill.name} className="group">
                  <div className="bg-card border border-border rounded-xl p-6 text-center hover-lift transition-all duration-300 group-hover:border-brand-purple/50">
                    <skill.icon
                      className={`h-8 w-8 mx-auto mb-3 ${skill.color} group-hover:scale-110 transition-transform duration-300`}
                    />
                    <p className="text-sm font-medium text-foreground">{skill.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Services / Keterampilan */}
          <div className="text-center mb-4">
            <h3 className="inline-block px-4 py-2 bg-brand-purple/10 text-brand-purple rounded-full text-sm font-medium mb-4">
              Keterampilan
            </h3>
          </div>          

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-xl p-8 hover-lift">
              <div className="w-12 h-12 bg-brand-purple/10 rounded-lg flex items-center justify-center mb-6">
                <Palette className="h-6 w-6 text-brand-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Desain Grafis</h3>
              <p className="text-muted-foreground leading-relaxed">
                Menguasai Software Adobe Photoshop, Adobe Illustrator, Adobe Premiere Pro, Adobe After Effects, CorelDRAW, dan Canva Sebagai Software Pengolah Gambar
                
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 hover-lift">
              <div className="w-12 h-12 bg-brand-purple/10 rounded-lg flex items-center justify-center mb-6">
                <Camera className="h-6 w-6 text-brand-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Fotografi</h3>
              <p className="text-muted-foreground leading-relaxed">
                Menguasai Kamera DSLR dan Mirrorless Sebagai Alat penangkapa gambar. Serta Menguasai Software Adobe Lightroom dan Adobe Photoshop Sebagai Software Pengolah Gambar.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 hover-lift">
              <div className="w-12 h-12 bg-brand-purple/10 rounded-lg flex items-center justify-center mb-6">
                <Video className="h-6 w-6 text-brand-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Videografi</h3>
              <p className="text-muted-foreground leading-relaxed">
                Menguasai Kamera DSLR dan Mirrorless Sebagai Alat penangkapa gambar. Serta Menguasai Software Adobe Premiere Pro, Adobe After Effects dan Canva Sebagai Software Pengolah Video.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
