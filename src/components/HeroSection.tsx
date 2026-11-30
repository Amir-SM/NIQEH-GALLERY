export function HeroSection() {
  return (
    <section
      id="hero"
      className="niqeh-vercel-bg relative flex min-h-[100svh] lg:h-screen lg:min-h-0 w-full items-center justify-center overflow-hidden px-6"
    >
      {/* Dead-Center Iconic Wordmark "NIQEH" with Luminous White + Soft Sky-Blue Diffused Glow */}
      <div className="relative flex items-center justify-center">
        {/* Soft White Halo (Left-Center) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[280px] w-[340px] -translate-x-10 rounded-full bg-white/95 blur-[52px] sm:h-[340px] sm:w-[440px]"
        />
        {/* Soft Crimson-Red Halo (Right-Center) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[230px] w-[250px] translate-x-14 rounded-full bg-[#E63946]/30 blur-[64px] sm:h-[260px] sm:w-[300px]"
        />

        <h1
          dir="ltr"
          className="font-niqeh-sans relative z-10 text-[clamp(3.2rem,6.5vw,4.8rem)] font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase select-none"
        >
          NIQEH
        </h1>
      </div>
    </section>
  );
}
