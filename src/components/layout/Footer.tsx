const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="studio-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="font-display text-xl font-bold tracking-tight">
            STUDIO°
          </a>

          {/* Copyright */}
          <p className="text-sm text-background/50">
            © {currentYear} Studio. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-background/70 hover:text-background transition-colors"
            >
              Twitter
            </a>
            <a
              href="#"
              className="text-sm text-background/70 hover:text-background transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="text-sm text-background/70 hover:text-background transition-colors"
            >
              Dribbble
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
