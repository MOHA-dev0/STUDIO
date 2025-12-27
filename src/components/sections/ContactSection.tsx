import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-32 bg-warm-light">
      <div className="studio-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column - Text */}
          <div>
            <span className="text-sm text-muted-foreground tracking-widest uppercase mb-6 block">
              Get in Touch
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8">
              Let's work together
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-md">
              Have a project in mind? We'd love to hear about it. Send us a
              message and we'll get back to you as soon as possible.
            </p>

            {/* Contact info */}
            <div className="space-y-4">
              <div>
                <span className="text-sm text-muted-foreground block mb-1">
                  Email
                </span>
                <a
                  href="mailto:hello@studio.com"
                  className="text-lg font-medium hover:text-muted-foreground transition-colors"
                >
                  hello@studio.com
                </a>
              </div>
              <div>
                <span className="text-sm text-muted-foreground block mb-1">
                  Follow us
                </span>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="text-lg font-medium hover:text-muted-foreground transition-colors"
                  >
                    Twitter
                  </a>
                  <a
                    href="#"
                    className="text-lg font-medium hover:text-muted-foreground transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="text-lg font-medium hover:text-muted-foreground transition-colors"
                  >
                    Dribbble
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Form */}
          <div className="bg-background p-8 lg:p-12 rounded-lg border border-border/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="text-sm font-medium mb-2 block"
                  >
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    required
                    className="h-12 bg-secondary/50 border-0 focus:bg-background focus:ring-2 focus:ring-foreground/10"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="text-sm font-medium mb-2 block"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="h-12 bg-secondary/50 border-0 focus:bg-background focus:ring-2 focus:ring-foreground/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="text-sm font-medium mb-2 block"
                >
                  Company (optional)
                </label>
                <Input
                  id="company"
                  name="company"
                  placeholder="Your company"
                  className="h-12 bg-secondary/50 border-0 focus:bg-background focus:ring-2 focus:ring-foreground/10"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-sm font-medium mb-2 block"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your project..."
                  rows={5}
                  required
                  className="bg-secondary/50 border-0 focus:bg-background focus:ring-2 focus:ring-foreground/10 resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
