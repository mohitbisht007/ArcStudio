export function VisualizationHighlight() {
  return (
    <section className="py-24 bg-[#050505] overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Video Content */}
          <div className="relative order-2 lg:order-1 group">
            {/* Architectural Border Frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-white/20 z-0" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-white/20 z-0" />
            
            <div className="relative z-10 aspect-video bg-zinc-900 overflow-hidden shadow-2xl border border-white/5">
              {/* VIDEO COMPONENT */}
              {/* <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
              >
                <source src="YOUR_VIDEO_URL_HERE" type="video/mp4" />
                {/* Fallback image if video fails */}
                {/* <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d" alt="3D Walkthrough" />
            //   </video> */} */

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                </div>
              </div>
            </div>

            {/* Technical Detail Label */}
            <div className="absolute -bottom-8 left-8 bg-zinc-900 border border-zinc-800 px-6 py-3 hidden md:flex items-center gap-4 z-20">
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-white animate-pulse" />
                <div className="w-1 h-1 bg-white animate-pulse [animation-delay:0.2s]" />
                <div className="w-1 h-1 bg-white animate-pulse [animation-delay:0.4s]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Rendering Frame 4k_60fps</span>
            </div>
          </div>

          {/* Right Side: Text Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <span className="text-zinc-500 text-[10px] uppercase tracking-[0.5em] block">The USP</span>
              <h2 className="text-4xl md:text-7xl font-bold tracking-tighter leading-none uppercase">
                IMMERSIVE <br />
                <span className="italic font-light text-zinc-600 underline decoration-zinc-800 underline-offset-8">VIRTUAL</span> <br />
                EXPERIENCES.
              </h2>
            </div>

            <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed max-w-xl">
              Don't just look at a floor plan—walk through it. Our cinematic 3D visualizations 
              provide a photorealistic sense of scale, light, and materiality before the first 
              stone is even laid. 
            </p>

            <ul className="space-y-4 pt-4">
              {['Dynamic Lighting Simulation', 'Material Texture Fidelity', 'Spatial Awareness Walkthroughs'].map((feature) => (
                <li key={feature} className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-zinc-300">
                  <span className="w-2 h-2 bg-white rotate-45" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="pt-8">
              <button className="group relative px-12 py-5 overflow-hidden border border-white">
                <span className="relative z-10 text-xs font-bold uppercase tracking-widest group-hover:text-black transition-colors duration-300">
                  Experience the Demo
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}