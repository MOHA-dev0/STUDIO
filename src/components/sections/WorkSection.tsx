import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Meridian Finance",
    category: "Web Design & Development",
    year: "2024",
    description: "A modern fintech platform redesign focused on clarity and trust.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Artisan Coffee Co.",
    category: "Brand Identity & Website",
    year: "2024",
    description: "Complete brand overhaul for a specialty coffee roaster.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Nova Architecture",
    category: "Portfolio & Motion",
    year: "2023",
    description: "An immersive portfolio showcasing award-winning architecture.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Wellness Hub",
    category: "E-commerce & UX",
    year: "2023",
    description: "A seamless shopping experience for a wellness brand.",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=600&fit=crop",
  },
];

const WorkSection = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="work" className="py-32 bg-background">
      <div className="studio-container">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-sm text-muted-foreground tracking-widest uppercase mb-4 block">
              Selected Work
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Recent projects
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            A selection of our favorite projects, each crafted with attention
            to detail and a focus on results.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image container */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-6 bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
                
                {/* Arrow indicator */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-background rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              {/* Content */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-display font-semibold mb-1 group-hover:text-muted-foreground transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {project.category}
                  </p>
                </div>
                <span className="text-sm text-muted-foreground/50">
                  {project.year}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
