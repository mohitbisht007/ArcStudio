import React from "react";

export function FinalCTA() {
  return (
    <section id="contact" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Decorative Element - Large structural grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: The "Hook" */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-zinc-500 text-[10px] uppercase tracking-[0.5em] block">Get Started</span>
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none uppercase">
                PLANNING YOUR <br />
                <span className="text-zinc-700 italic font-light">DREAM</span> HOME?
              </h2>
            </div>
            
            <p className="max-w-md text-zinc-400 text-lg font-light leading-relaxed">
              From floor mapping to hyper-realistic 3D walkthroughs, we bring your vision to life. 
              Let's build something exceptional together.
            </p>

            {/* Direct WhatsApp Action */}
            <div className="pt-6">
              <a 
                href="https://wa.me/YOUR_NUMBER" 
                className="group inline-flex items-center gap-6 bg-zinc-900 border border-zinc-800 p-2 pr-10 rounded-full hover:bg-white hover:text-black transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center group-hover:bg-green-500 transition-colors">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.82c1.516.903 3.124 1.38 4.772 1.382 5.227 0 9.482-4.255 9.484-9.483 0-2.533-.986-4.913-2.777-6.704s-4.17-2.777-6.705-2.777c-5.228 0-9.481 4.254-9.485 9.482-.001 1.69.44 3.334 1.277 4.773l-.973 3.548 3.633-.952z"/>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest opacity-60">Instant Response</span>
                  <span className="text-sm font-bold uppercase tracking-tight">Chat on WhatsApp</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side: The Lead Form */}
          <div className="relative">
            {/* Glass Form Container */}
            <div className="bg-zinc-950/50 backdrop-blur-2xl border border-white/5 p-8 md:p-12 relative z-10">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Your Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-zinc-900/50 border border-zinc-800 p-4 text-sm focus:border-white transition-colors outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-zinc-900/50 border border-zinc-800 p-4 text-sm focus:border-white transition-colors outline-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Service Required</label>
                  <select className="w-full bg-zinc-900/50 border border-zinc-800 p-4 text-sm focus:border-white transition-colors outline-none appearance-none">
                    <option>Architecture Planning</option>
                    <option>3D Visualization</option>
                    <option>Interior Design</option>
                    <option>Full Project Management</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Project Details</label>
                  <textarea rows="4" placeholder="Briefly describe your vision..." className="w-full bg-zinc-900/50 border border-zinc-800 p-4 text-sm focus:border-white transition-colors outline-none resize-none"></textarea>
                </div>

                <button className="w-full bg-white text-black py-5 font-black uppercase text-xs tracking-[0.3em] hover:bg-zinc-200 transition-all">
                  Send Project Inquiry
                </button>
              </form>
            </div>

            {/* Background Accent Lines */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-t border-r border-white/10 z-0 hidden md:block" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border-b border-l border-white/10 z-0 hidden md:block" />
          </div>

        </div>
      </div>
    </section>
  );
}