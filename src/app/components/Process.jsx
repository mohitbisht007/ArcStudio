const steps = [
  {
    number: "01",
    title: "Consultation",
    desc: "Initial briefing to understand your space, style, and functional goals."
  },
  {
    number: "02",
    title: "Drafting",
    desc: "We create precision floor maps and structural layouts for approval."
  },
  {
    number: "03",
    title: "3D Render",
    desc: "Transforming 2D plans into photorealistic, high-fidelity visualizations."
  },
  {
    number: "04",
    title: "Delivery",
    desc: "Final walkthroughs and technical documentation ready for builders."
  }
];

export function Process() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Decorative Text */}
      <div className="absolute top-10 left-0 text-[20vw] font-black text-white/[0.02] select-none leading-none">
        WORKFLOW
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-20">
          <span className="text-zinc-600 text-[10px] uppercase tracking-[0.5em] block mb-4">The Methodology</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-none">
            FROM CONCEPT <br /> TO REALITY.
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-8 left-0 w-full h-[1px] bg-zinc-900 z-0" />

          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              {/* Step Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-zinc-950 border border-zinc-900 flex items-center justify-center text-white font-black text-xl group-hover:border-white transition-colors duration-500 z-10 relative">
                  {step.number}
                  {/* Glowing Dot on Hover */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-white scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
                </div>
                <div className="h-[1px] flex-grow bg-zinc-900 lg:hidden" />
              </div>

              {/* Step Content */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold uppercase tracking-tight text-white group-hover:translate-x-2 transition-transform duration-300">
                  {step.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed font-light max-w-[250px]">
                  {step.desc}
                </p>
              </div>

              {/* Bottom Decorative Bar */}
              <div className="mt-8 h-[2px] w-0 bg-white group-hover:w-12 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}