const reasons = [
  {
    title: "Modern Designs",
    desc: "Aesthetic-driven layouts that prioritize both form and structural function.",
    icon: "▣"
  },
  {
    title: "3D Visualization",
    desc: "Industry-leading photorealistic renders that bring your vision to life before construction.",
    icon: "◱"
  },
  {
    title: "Digital Collaboration",
    desc: "Seamless remote floor mapping and 3D walkthroughs via real-time digital tools.",
    icon: "◰"
  },
  {
    title: "Experienced Team",
    desc: "A collective of architects and visualizers with a proven track record of precision.",
    icon: "◈"
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#050505] border-t border-zinc-900 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* Left Side: Bold Statement */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <span className="text-zinc-600 text-[10px] uppercase tracking-[0.5em] block">The Advantage</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none uppercase">
                WHY <br />
                <span className="text-zinc-700 italic font-light">PARTNER</span> <br />
                WITH US.
              </h2>
            </div>
            
            {/* Architectural Accent - A small vertical bar */}
            <div className="mt-12 lg:mt-0 h-[1px] w-full bg-gradient-to-r from-zinc-800 to-transparent lg:h-32 lg:w-[1px] lg:bg-gradient-to-b" />
          </div>

          {/* Right Side: Reasons Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-[1px] bg-zinc-900 border border-zinc-900">
            {reasons.map((reason, index) => (
              <div 
                key={index} 
                className="bg-[#050505] p-10 group hover:bg-zinc-950 transition-colors duration-500 flex flex-col justify-between min-h-[300px]"
              >
                <div className="space-y-4">
                  <span className="text-3xl text-zinc-700 group-hover:text-white transition-colors duration-500">
                    {reason.icon}
                  </span>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-white">
                    {reason.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-light">
                    {reason.desc}
                  </p>
                </div>

                {/* Technical "Measure" Detail */}
                <div className="mt-8 flex items-center justify-between opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="h-[1px] flex-grow bg-zinc-800" />
                  <span className="px-4 text-[9px] font-mono text-zinc-600 uppercase tracking-widest">
                    Accurate_v2.0
                  </span>
                  <div className="h-[1px] flex-grow bg-zinc-800" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}