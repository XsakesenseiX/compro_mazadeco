import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="w-full flex flex-col">
      <div className="w-full py-2 px-8 flex justify-end items-center gap-6 border-b border-gray-300">
        <div className="relative flex items-center">
          <input 
            type="text" 
            placeholder="SEARCH" 
            className="bg-transparent border border-gray-400 rounded-full py-1 px-4 text-xs tracking-wider outline-none w-64 uppercase"
          />
          <svg className="w-4 h-4 absolute right-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
        <div className="flex gap-4">
          <button className="text-gray-700 hover:text-maroon">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </button>
          <button className="text-gray-700 hover:text-maroon">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
        </div>
      </div>

      <div className="w-full py-6 px-12 flex justify-between items-center">
        <Link href="/" className="flex flex-col font-serif leading-none tracking-widest text-4xl text-gold font-semibold">
          <span>MAZA</span>
          <span>DECO</span>
        </Link>
        <nav className="flex gap-8 text-xs font-bold tracking-widest uppercase text-dark">
          <Link href="#" className="hover:text-gold transition-colors">Furniture</Link>
          <Link href="#" className="hover:text-gold transition-colors">Decoration</Link>
          <Link href="#" className="hover:text-gold transition-colors">Jewelry</Link>
          <Link href="#" className="hover:text-gold transition-colors">Catalogue</Link>
          <Link href="#" className="hover:text-gold transition-colors">About Us</Link>
          <Link href="#" className="hover:text-gold transition-colors">Contact</Link>
        </nav>
      </div>

      <div className="w-full bg-maroon py-3 flex justify-center gap-12 text-[10px] font-bold tracking-widest uppercase text-cream">
        <Link href="#" className="hover:text-gold transition-colors">Living Room</Link>
        <Link href="#" className="hover:text-gold transition-colors">Bedroom</Link>
        <Link href="#" className="hover:text-gold transition-colors">Dining Room</Link>
        <Link href="#" className="hover:text-gold transition-colors">Bath & Vanity</Link>
        <Link href="#" className="hover:text-gold transition-colors">Kitchen</Link>
        <Link href="#" className="hover:text-gold transition-colors">Outdoor</Link>
        <Link href="#" className="hover:text-gold transition-colors">Accessories</Link>
      </div>
    </header>
  )
}