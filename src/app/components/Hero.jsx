export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-black text-white flex items-center">

      {/* Background overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-5xl md:text-6xl font-light leading-tight">
            Designing Spaces <br />
            That Inspire Living
          </h1>

          <p className="mt-6 text-gray-400 text-lg max-w-lg">
            Architecture, interior design and 3D visualization crafted to
            transform ideas into timeless spaces.
          </p>

          <div className="mt-10 flex gap-5">
            <button className="bg-white text-black px-7 py-3 rounded-md font-medium hover:opacity-90">
              View Projects
            </button>

            <button className="border border-gray-500 px-7 py-3 rounded-md hover:border-white transition">
              Book Consultation
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="h-[450px] rounded-xl bg-zinc-900 flex items-center justify-center">
          <p className="text-gray-500">3D Visualization / Render</p>
        </div>

      </div>
    </section>
  );
}