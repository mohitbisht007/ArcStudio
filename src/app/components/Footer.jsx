"use client"
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: ["About Us", "Our Process", "Services", "Portfolio"],
    Services: ["Architecture Planning", "Interior Design", "3D Visualization", "Builder Solutions"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };

  return (
    <footer className="bg-black text-white border-t border-zinc-900 pt-20 pb-10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="text-2xl tracking-[0.5em] font-black uppercase">
              ARC<span className="text-zinc-600">STUDIO</span>
            </div>
            <p className="max-w-xs text-zinc-500 text-sm leading-relaxed font-light">
              Transforming architectural concepts into immersive digital realities and structural masterpieces across North India.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'LinkedIn', 'YouTube'].map((social) => (
                <Link 
                  key={social} 
                  href="#" 
                  className="text-[10px] uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-bold">
                {category}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <Link 
                      href="#" 
                      className="text-sm text-zinc-400 hover:text-white transition-colors font-light"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-bold">
              Contact
            </h4>
            <div className="space-y-4 text-sm text-zinc-400 font-light">
              <p>Gurgaon / Delhi NCR</p>
              <p>Dehradun, Uttarakhand</p>
              <p className="hover:text-white transition-colors">info@arcstudio.com</p>
              <p className="hover:text-white transition-colors">+91 98765 43210</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-zinc-700">
            © {currentYear} ARCSTUDIO Design Lab. All rights reserved.
          </p>
          
          {/* Back to Top - Functional Architectural Element */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 text-[10px] uppercase tracking-widest text-zinc-500 hover:text-white transition-all"
          >
            Back to Top
            <span className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-white transition-colors">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}