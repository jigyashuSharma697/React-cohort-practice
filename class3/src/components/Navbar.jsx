import React from 'react'

const Navbar = () => {
  return (
    <header className='w-full px-6 md:px-10 py-4 flex items-center justify-between shrink-0'>

    {/* Left Logo */}
    <div className='flex items-center gap-2.5 cursor-pointer'>
        <span className='text-2xl text-slate-900 leading-none'>✦</span>
        <span className='text-lg font-semibold tracking-tight text-slate-900'>BloomFi</span>
    </div>

    {/* Center Links */}
    <nav className="hidden md:flex item-center gap-8 text-sm font-medium text-slate-600">
        <a href="#usd-bloom" className='text-slate-900 transition'>USD bloom</a>
        <a href="#business" className="hover:text-slate-950 transition">
          Business
        </a>
        <a href="#treasury" className="hover:text-slate-950 transition">
          Treasury
        </a>
        <a href="#developers" className="hover:text-slate-950 transition">
          Developers
        </a>
        <a href="#join" className="hover:text-slate-950 transition">
          Join us
        </a>
    </nav>

    {/* Right CTA Button */}
    <button className='bg-[#181824] hover:bg-slate-800 text-white text-xs font-medium px-6 py-3 rounded-full transition cursor-pointer'>
    Launch BETA </button>
    
    
    </header>
  )
}

export default Navbar