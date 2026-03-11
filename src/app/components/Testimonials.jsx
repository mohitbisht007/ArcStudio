const testimonials = [
  {
    quote: "ArcStudio transformed our 2D blueprints into a living, breathing digital experience. The 3D walkthrough was a game-changer for our investors.",
    client: "Arjun Mehta",
    role: "Real Estate Developer, Delhi",
    project: "The Obsidian Villa"
  },
  {
    quote: "Their precision in floor mapping is unmatched. Every square inch was accounted for, making the actual construction phase completely seamless.",
    client: "Sanya Kapoor",
    role: "Private Homeowner, Dehradun",
    project: "Nordic Loft"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#050505] border-t border-zinc-900 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.01] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="space-y-2">
            <span className="text-zinc-600 text-[10px] uppercase tracking-[0.5em]">Client Trust</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">Feedback.</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {testimonials.map((t, index) => (
            <div key={index} className="relative group">
              {/* Large Quote Mark Decoration */}
              <span className="absolute -top-6 -left-4 text-8xl font-serif text-zinc-900 group-hover:text-zinc-800 transition-colors pointer-events-none">“</span>
              
              <div className="relative p-8 md:p-12 bg-zinc-950/40 border border-zinc-900 hover:border-zinc-700 transition-all duration-500 min-h-[300px] flex flex-col justify-between">
                <p className="text-xl md:text-2xl font-light leading-relaxed text-zinc-300 italic">
                  "{t.quote}"
                </p>

                <div className="mt-8 pt-8 border-t border-zinc-900 flex justify-between items-end">
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-sm">{t.client}</h4>
                    <p className="text-zinc-600 text-[10px] uppercase tracking-wider mt-1">{t.role}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-zinc-800 uppercase block mb-1">Project Ref:</span>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest italic">{t.project}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}