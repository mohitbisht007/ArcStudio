const locations = [
  { name: "Delhi NCR", status: "Primary Hub", code: "DEL" },
  { name: "Dehradun", status: "Active projects", code: "DED" },
  { name: "Haldwani", status: "Regional Office", code: "HDL" },
  { name: "Rudrapur", status: "Consultancy", code: "RDP" },
];

import Link from "next/link";

export function CitiesServed() {
  return (
    <section className="py-20 bg-[#050505] border-t border-zinc-900 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div className="space-y-1">
            <span className="text-zinc-600 text-[10px] uppercase tracking-[0.5em] block">Service Areas</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">Strategic Presence</h2>
          </div>
          <p className="max-w-xs text-zinc-500 text-xs leading-relaxed italic border-l border-zinc-800 pl-4">
            Providing high-end 3D visualization and floor mapping across North India's key urban centers.
          </p>
        </div>

        {/* City Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {locations.map((city) => (
            <Link 
              key={city.name}
              href={`/locations/${city.name.toLowerCase().replace(" ", "-")}`}
              className="group relative bg-zinc-950 border border-zinc-900 p-8 transition-all duration-500 hover:border-white/20"
            >
              {/* Background Coordinate effect */}
              <div className="absolute top-4 right-4 text-[10px] font-mono text-zinc-800 group-hover:text-zinc-500 transition-colors">
                {city.code} // 29.02° N
              </div>

              <div className="relative z-10">
                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:tracking-widest transition-all duration-500 uppercase">
                  {city.name}
                </h3>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-zinc-800 group-hover:bg-white transition-colors" />
                  <span className="text-[10px] uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400">
                    {city.status}
                  </span>
                </div>
              </div>

              {/* Bottom Decorative Scan Line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-white transition-all duration-700 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* SEO Footer Text - Subtle */}
        <div className="mt-12 pt-8 border-t border-zinc-900/50">
           <p className="text-[9px] text-zinc-700 uppercase tracking-widest text-center">
             Available for onsite consultation and 3D architectural scanning in all major cities of Uttarakhand and Uttar Pradesh.
           </p>
        </div>
      </div>
    </section>
  );
}