import heroPhoto from "@/assets/homePhoto.jpeg";

const HeroSection = () => {
  const handleClick = () => {
    document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="h-screen flex flex-col items-center justify-center gap-8 px-4 relative overflow-hidden">
      {/* Subtle grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Photo frame */}
      <div className="relative group">
        <div className="absolute -inset-1 rounded-full bg-primary opacity-60 blur-md group-hover:opacity-80 transition-opacity duration-700 animate-pulse-glow" />
        <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-primary">
          <img
            src={heroPhoto}
            alt="Nossa foto"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={handleClick}
        className="font-heading text-lg sm:text-xl tracking-wider px-8 py-4 border-2 border-primary bg-primary/10 text-primary-foreground rounded-sm hover:bg-primary/30 hover:box-glow-red transition-all duration-500 uppercase"
      >
        Para a mulher da minha vida
      </button>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce text-muted-foreground">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
