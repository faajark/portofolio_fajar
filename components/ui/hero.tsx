"use client";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-8 lg:px-16 lg:ml-24 py-24">
      <p className="text-primary mb-4 font-mono text-sm sm:text-base">
        Hi, my name is
      </p>
      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-tight">
        Fajar Kurniawan
      </h1>
      <h2 className="text-2xl sm:text-5xl lg:text-6xl font-bold text-secondary mb-8 tracking-tight">
        Software Developer.
      </h2>
      <p className="text-foreground font-bold leading-relaxed">
        Turning Ideas Into Digital Solutions
      </p>
      <p className="text-secondary max-w-xl text-lg leading-relaxed">
        Passionate about building modern websites and mobile applications that are 
        functional, intuitive, and built to support real business needs.
      </p>
      <div className="mt-12">
        <a
          href="#experience"
          className="inline-block px-6 py-3 border border-primary text-primary rounded font-mono text-sm hover:bg-primary/10 transition-colors"
        >
          Check out my work!
        </a>
      </div>
    </section>
  );
}