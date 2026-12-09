import React from 'react'

const Hero = () => {
  return (
    <section className='w-full flex-1 px-4 md:px-6 pb-4 flex'>
      <div
        className='w-full h-full rounded-3xl overflow-hidden flex flex-col items-center pt-14 sm:pt-20 px-6 text-center bg-cover bg-bottom border border-slate-200/70'
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(235,234,248,0.96) 0%, rgba(226,224,245,0.72) 48%, rgba(120,100,175,0.25) 100%), url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1600&q=80')`,
        }}
      >
        {/* Top Star Icon */}
        <div className="text-2xl text-slate-900 mb-3">✦</div>

        {/* Main Heading */}
        <h1 className='text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-slate-900 max-w-3xl leading-[1.12]'>
          Where Money Grows
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
          A programmable, utility-driven stable token designed for native value accrual and seamless integration into DeFi.
        </p>

        {/* Pill CTA Button */}
        <button className="mt-6 bg-[#111118] hover:bg-slate-800 text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full shadow-sm transition hover:-translate-y-0.5 cursor-pointer">
          Try it now
        </button>
      </div>
    </section>
  )
}

export default Hero