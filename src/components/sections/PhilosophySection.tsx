const philosophies = [
  {
    title: "Quality Over Quantity",
    description:
      "We take on a limited number of projects to ensure each receives the attention and care it deserves.",
  },
  {
    title: "Clarity in Design",
    description:
      "Every element serves a purpose. We believe in design that communicates, not decorates.",
  },
  {
    title: "Performance Matters",
    description:
      "Fast, accessible, and optimized. We build with performance as a core principle, not an afterthought.",
  },
];

const PhilosophySection = () => {
  return (
    <section className="py-32 bg-foreground text-background">
      <div className="studio-container">
        {/* Section header */}
        <div className="mb-20 text-center">
          <span className="text-sm text-background/50 tracking-widest uppercase mb-4 block">
            Our Philosophy
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold max-w-3xl mx-auto">
            Design with intention, build with precision
          </h2>
        </div>

        {/* Philosophy items */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {philosophies.map((item, index) => (
            <div key={item.title} className="text-center">
              {/* Number */}
              <span className="text-6xl font-display font-bold text-background/10 mb-6 block">
                {String(index + 1).padStart(2, "0")}
              </span>
              
              {/* Content */}
              <h3 className="text-xl font-display font-semibold mb-4">
                {item.title}
              </h3>
              <p className="text-background/70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Decorative line */}
        <div className="mt-20 flex justify-center">
          <div className="w-24 h-px bg-background/20" />
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
