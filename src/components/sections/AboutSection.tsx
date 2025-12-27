const AboutSection = () => {
  return (
    <section id="about" className="py-32 bg-background">
      <div className="studio-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left column - Main text */}
          <div>
            <span className="text-sm text-muted-foreground tracking-widest uppercase mb-6 block">
              About Studio°
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              A small team with a passion for craft
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                We're a boutique design and development studio based in the
                digital realm, working with clients worldwide to create
                memorable digital experiences.
              </p>
              <p>
                Founded on the belief that great design comes from deep
                understanding, we take time to learn about your brand, your
                users, and your goals before putting pen to paper—or pixel to
                screen.
              </p>
            </div>
          </div>

          {/* Right column - Stats */}
          <div className="grid grid-cols-2 gap-8">
            <div className="p-8 bg-secondary rounded-lg">
              <span className="text-5xl font-display font-bold block mb-2">
                8+
              </span>
              <span className="text-muted-foreground">Years of experience</span>
            </div>
            <div className="p-8 bg-secondary rounded-lg">
              <span className="text-5xl font-display font-bold block mb-2">
                50+
              </span>
              <span className="text-muted-foreground">Projects completed</span>
            </div>
            <div className="p-8 bg-secondary rounded-lg">
              <span className="text-5xl font-display font-bold block mb-2">
                100%
              </span>
              <span className="text-muted-foreground">Client satisfaction</span>
            </div>
            <div className="p-8 bg-secondary rounded-lg">
              <span className="text-5xl font-display font-bold block mb-2">
                12
              </span>
              <span className="text-muted-foreground">Countries served</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
