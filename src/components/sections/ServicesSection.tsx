import { Globe, Code2, Palette, Sparkles } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Design",
    description:
      "Crafting beautiful, intuitive interfaces that engage users and drive results. From concept to pixel-perfect execution.",
    number: "01",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building fast, responsive, and accessible websites using modern technologies. Clean code that scales.",
    number: "02",
  },
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Creating cohesive visual systems that communicate your brand's essence across all touchpoints.",
    number: "03",
  },
  {
    icon: Sparkles,
    title: "Motion & Interaction",
    description:
      "Adding life to digital experiences through thoughtful animations and micro-interactions.",
    number: "04",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 bg-warm-light">
      <div className="studio-container">
        {/* Section header */}
        <div className="mb-20">
          <span className="text-sm text-muted-foreground tracking-widest uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold max-w-3xl">
            Services built around your needs
          </h2>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative p-8 lg:p-10 bg-background rounded-lg border border-border/50 hover:border-border hover:shadow-card transition-all duration-500"
            >
              {/* Number */}
              <span className="absolute top-8 right-8 text-sm text-muted-foreground/50 font-display">
                {service.number}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center bg-secondary rounded-lg mb-6 group-hover:bg-foreground group-hover:text-background transition-all duration-300">
                <service.icon className="w-5 h-5" strokeWidth={1.5} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-display font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Hover line */}
              <div className="absolute bottom-0 left-0 h-1 bg-foreground w-0 group-hover:w-full transition-all duration-500 rounded-b-lg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
