import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, ZoomIn } from "lucide-react";
import designImage from "@/assets/portfolio-design-1.jpg";
import photoImage from "@/assets/portfolio-photo-1.jpg";
import videoImage from "@/assets/portfolio-video-1.jpg";

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = [
    { id: "all", name: "Semua" },
    { id: "design", name: "Desain Grafis" },
    { id: "photography", name: "Fotografi" },
    { id: "videography", name: "Videografi" },
  ];

  const projects = [
    {
      id: 1,
      title: "Logo Hut Kota Tasikmalaya ke-22",
      category: "design",
      image: designImage,
      description: "Semifinalis Lomba Logo Hut Kota Tasikmalaya ke-22",
      tags: ["Branding", "Logo Design"],
    },
    {
      id: 2,
      title: "Logo Hut Kota Tasikmalaya ke-23",
      category: "design",
      image: designImage,
      description: "Peserta Lomba Logo Hut Kota Tasikmalaya ke-23",
      tags: ["Branding", "Logo Design"],
    },
    {
      id: 3,
      title: "Logo Hut Kota Tasikmalaya ke-24",
      category: "design",
      image: designImage,
      description: "Peserta Lomba Logo Hut Kota Tasikmalaya ke-23",
      tags: ["Branding", "Logo Design"],
    },
    {
      id: 4,
      title: "Logo FAD Project",
      category: "design",
      image: designImage,
      description: "",
      tags: ["Branding", "Logo Design"],
    },
    {
      id: 5,
      title: "Feed Instagram Dinas Kominfo Tasikmalaya",
      category: "design",
      image: designImage,
      description: "",
      tags: ["Feed", "Instagram"],
    },
    {
      id: 6,
      title: "Event Branding Gema Ramadhan 2024",
      category: "design",
      image: designImage,
      description: "",
      tags: ["Event", "Branding"],
    },
    {
      id: 7,
      title: "Event Branding Adhigana Prapti 2025",
      category: "design",
      image: designImage,
      description: "",
      tags: ["Event", "Branding"],
    },
    {
      id: 8,
      title: "Expo Sketsa 2024",
      category: "photography",
      image: photoImage,
      description: "",
      tags: ["Event", "Photography"],
    },
    {
      id: 9,
      title: "Gema Ramadhan 2024",
      category: "photography",
      image: photoImage,
      description: "",
      tags: ["Event", "Photography"],
    },
    
    {
      id: 10,
      title: "Photoshoot Bem FAI Universitas Siliwangi",
      category: "photography",
      image: photoImage,
      description:
        "",
      tags: ["Photoshoot", "Bem", "FAI", "Universitas Siliwangi"],
    },
    {
      id: 11,
      title: "Dokumentasi Adhigana Prapti ",
      category: "photography",
      image: photoImage,
      description:
        "",
      tags: ["Dokumentasi", "Adhigana Prapti"],
    },
    {
      id: 12,
      title: "After Movie Adhigana Prapti 2025",
      category: "videography",
      image: videoImage,
      description:
        "",
      tags: ["After Movie", "Adhigana Prapti", "2025"],
    },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-brand-purple/10 text-brand-purple rounded-full text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Creative <span className="gradient-text">Enthusiast</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Pilihlah karya yang menarik untuk Anda lihat
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "hero" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="transition-all duration-300"
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-card border border-border rounded-xl overflow-hidden hover-lift animate-fade-in"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={() => setSelectedProject(project)}
                    >
                      <ZoomIn className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-brand-purple/10 text-brand-purple rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-brand-purple transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button
            variant="outline-purple"
            size="lg"
            onClick={() => window.open("https://wa.me/6281234567890", "_blank")}
          >
            Order Sekarang
          </Button>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-card border border-border rounded-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedProject(null)}
                >
                  ✕
                </Button>
              </div>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full rounded-lg mb-4"
              />
              <p className="text-muted-foreground mb-4">
                {selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm bg-brand-purple/10 text-brand-purple rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
