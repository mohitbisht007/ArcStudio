const projects = [
  {
    title: "The Obsidian Villa",
    location: "Zurich, Switzerland",
    category: "Architecture",
    size: "col-span-1 lg:col-span-8", // Large horizontal card
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
  },
  {
    title: "Nordic Loft",
    location: "Oslo, Norway",
    category: "Interior",
    size: "col-span-1 lg:col-span-4", // Tall small card
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80",
  },
  {
    title: "Canyon House",
    location: "Arizona, USA",
    category: "Visualization",
    size: "col-span-1 lg:col-span-4",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80",
  },
  {
    title: "Metro Plaza",
    location: "Dubai, UAE",
    category: "Commercial",
    size: "col-span-1 lg:col-span-4",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80",
  },
  {
    title: "The Glass Pavilion",
    location: "Tokyo, Japan",
    category: "Architecture",
    size: "col-span-1 lg:col-span-4",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
  },
  {
    title: "Azure Marina",
    location: "Monaco",
    category: "Visualization",
    size: "col-span-1 lg:col-span-12", // Full width bottom feature
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80",
  },
];

export function FeaturedProjects() {
  return (
    <section className="py-24 bg-[#050505] border-t border-zinc-900">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="space-y-2">
            <span className="text-zinc-600 text-[10px] uppercase tracking-[0.5em]">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">Featured Projects</h2>
          </div>
          <button className="px-8 py-4 border border-zinc-800 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
            View Full Portfolio
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`${project.size} relative group overflow-hidden bg-zinc-900 aspect-video lg:aspect-auto min-h-[350px]`}
            >
              {/* Image with zoom effect */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url(${project.img})` }}
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Project Info */}
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-8 bg-white/40" />
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">{project.category}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight">{project.title}</h3>
                <p className="text-zinc-400 text-xs font-light">{project.location}</p>
                
                {/* Reveal on Hover "Explore" */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button className="text-[9px] uppercase font-bold tracking-[0.4em] border-b border-white pb-1 hover:text-zinc-400 hover:border-zinc-400 transition-colors">
                    Explore Details
                  </button>
                </div>
              </div>

              {/* Architectural Framing Detail */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-white/10 m-4 group-hover:border-white/40 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}