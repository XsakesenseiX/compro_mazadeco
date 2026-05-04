export default function Home() {
  return (
    <div className="w-full">
      <section className="relative w-full h-[600px] flex items-center justify-center text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-black/20 z-10" />
        <div className="relative z-20 px-4">
          <h1 className="text-5xl md:text-6xl font-serif text-gold drop-shadow-md mb-4">
            Rustic Artisan Wood Decor Display
          </h1>
          <p className="text-lg text-white font-light tracking-wide drop-shadow-md">
            Discover unique pieces with a story.
          </p>
        </div>
      </section>

      <section className="py-20 px-8 max-w-4xl mx-auto text-center flex flex-col items-center">
        <h2 className="text-4xl font-serif text-maroon mb-4 font-bold">
          Our Latest Arrivals
        </h2>
        <p className="text-sm text-dark mb-8 leading-relaxed max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <a href="#" className="bg-maroon text-cream px-12 py-3 rounded-full text-sm font-semibold tracking-wider hover:bg-[#4a1212] transition-colors">
          See All
        </a>
      </section>

      <section className="w-full px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[500px]">
          <div 
            className="bg-cover bg-center h-full w-full"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1592078615290-028ea54d3f3f?q=80&w=1964&auto=format&fit=crop')" }}
          />
          <div 
            className="bg-cover bg-center h-full w-full"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611486212557-88be5ff6f941?q=80&w=1964&auto=format&fit=crop')" }}
          />
          <div 
            className="bg-cover bg-center h-full w-full relative"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506898667547-42e22a46e125?q=80&w=2012&auto=format&fit=crop')" }}
          >
             <div className="absolute bottom-4 right-4 text-white opacity-80">
                <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
             </div>
          </div>
        </div>
      </section>
    </div>
  )
}