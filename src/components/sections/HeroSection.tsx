import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  const scrollToWork = () => {
    const element = document.getElementById("work");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center gradient-hero relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="studio-container w-full pt-24 pb-20">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <div
            className="opacity-0 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <span className="w-8 h-px bg-muted-foreground/50" />
              Digital Design & Development Studio
            </span>
          </div>

          {/* Main headline */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-[0.95] mb-8 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            We design and build
            <br />
            <span className="text-muted-foreground">modern digital</span>
            <br />
            experiences
          </h1>

          {/* Subtext */}
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-12 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            A boutique studio focused on creating thoughtful, high-quality
            websites and digital products for forward-thinking brands.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
            <Button variant="hero" size="xl" onClick={scrollToWork}>
              View Our Work
            </Button>
            <Button variant="studio" size="xl">
              Get in Touch
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in"
          style={{ animationDelay: "1s" }}
        >
          <button
            onClick={scrollToWork}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
