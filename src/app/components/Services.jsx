const services = [
  {
    id: "01",
    title: "Architecture Planning",
    tag: "Structural / Layout",
    img: "https://images.unsplash.com/photo-1487958449913-d92799018b39?auto=format&fit=crop&q=80",
  },
  {
    id: "02",
    title: "Interior Design",
    tag: "Aesthetic / Curation",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80",
  },
  {
    id: "03",
    title: "3D Visualization",
    tag: "CGI / Rendering",
    img: "https://images.unsplash.com/photo-1558442086-8ea19a79cd4d?auto=format&fit=crop&q=80",
  },
  {
    id: "04",
    title: "Builder Solutions",
    tag: "Industrial / Scaled",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80",
  },
];

import Link from "next/link";

export function Services() {
  return (
    <section className="py-24 bg-[#050505] border-t border-zinc-900">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-2">
            <span className="text-zinc-600 text-[10px] uppercase tracking-[0.5em]">Our Expertise</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">CORE SERVICES</h2>
          </div>
          <Link href="/services" className="hidden md:block text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
            View All Services —
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <Link 
              key={service.id} 
              href={`/services/${service.title.toLowerCase().replace(" ", "-")}`}
              className="group relative aspect-[3/4] bg-zinc-950 border border-zinc-900 overflow-hidden flex flex-col justify-end p-8 transition-all duration-500 hover:border-zinc-700"
            >
              {/* Background Image - reveal on hover */}
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale opacity-0 group-hover:opacity-30 group-hover:scale-110 transition-all duration-700 z-0"
                style={{ backgroundImage: `url(${service.img})` }}
              />
              
              {/* Grid Wireframe Overlay - visible by default */}
              <div className="absolute inset-0 z-10 opacity-10 group-hover:opacity-5 transition-opacity" 
                   style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

              <div className="relative z-20">
                <span className="text-zinc-600 text-4xl font-black mb-4 block group-hover:text-white transition-colors">
                  {service.id}
                </span>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">
                  {service.tag}
                </p>
                <h3 className="text-xl md:text-2xl font-bold leading-tight group-hover:translate-x-2 transition-transform duration-300">
                  {service.title}
                </h3>
                
                {/* Minimal Arrow Link */}
                <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] uppercase font-bold tracking-widest">Learn More</span>
                  <span className="w-6 h-[1px] bg-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Mobile View All Link */}
        <div className="mt-8 md:hidden text-center">
            <Link href="/services" className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 underline underline-offset-8">
              View All Services
            </Link>
        </div>
      </div>
    </section>
  );
}