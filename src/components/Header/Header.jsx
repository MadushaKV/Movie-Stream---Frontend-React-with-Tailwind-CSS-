import React, { useState } from "react"

const Header = () => {
  const [Mobile, setMobile] = useState(false)
  return (
    <>
<header className="min-h-[10vh] flex items-center bg-gradient-to-br from-black/90 via-black/90 via-60% to-black/0 text-white relative z-50">
  <div className="container mx-auto px-4 md:px-6 w-full">
    <div className="flex items-center justify-between w-full">
      <nav className="flex items-center justify-between w-full">
        <div className="flex items-center">
          <img src='./images/logo.png' alt='Logo' className="w-12 md:w-[50px]" />
        </div>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-2 lg:space-x-4">
          <li>
            <a className="text-[#ee9b00] hover:text-gray-300 text-sm lg:text-base font-medium px-3 py-2 transition-colors" href='/'>Home</a>
          </li>
          <li>
            <a className="text-[#ee9b00] hover:text-gray-300 text-sm lg:text-base font-medium px-3 py-2 transition-colors" href='/'>Series</a>
          </li>
          <li>
            <a className="text-[#ee9b00] hover:text-gray-300 text-sm lg:text-base font-medium px-3 py-2 transition-colors" href='/'>Movies</a>
          </li>
          <li>
            <a className="text-[#ee9b00] hover:text-gray-300 text-sm lg:text-base font-medium px-3 py-2 transition-colors" href='/'>Pages</a>
          </li>
          <li>
            <a className="text-[#ee9b00] hover:text-gray-300 text-sm lg:text-base font-medium px-3 py-2 transition-colors" href='/'>Pricing</a>
          </li>
          <li>
            <a className="text-[#ee9b00] hover:text-gray-300 text-sm lg:text-base font-medium px-3 py-2 transition-colors" href='/'>Contact</a>
          </li>
        </ul>
        
        {/* Account Section */}
        <div className='flex items-center space-x-2 md:space-x-3'>
          <i className='fa fa-search text-[#ee9b00] cursor-pointer hover:text-gray-300 text-lg hidden md:block'></i>
          <i className='fas fa-bell text-[#ee9b00] cursor-pointer hover:text-gray-300 text-lg hidden md:block'></i>
          <i className='fas fa-user text-[#ee9b00] cursor-pointer hover:text-gray-300 text-lg hidden md:block'></i>
          <button className='hidden md:block bg-[#ee9b00] hover:bg-[#e5c68c] text-white px-4 py-1.5 md:px-5 md:py-2 rounded text-sm font-medium transition-colors'>Get Premium</button>
        </div>
        
        {/* Mobile Menu Toggle Button */}
        <button className='md:hidden text-[#ee9b00] text-2xl ml-3' onClick={() => setMobile(!Mobile)}>
          {Mobile ? <i className='fa fa-times'></i> : <i className='fa fa-bars'></i>}
        </button>
      </nav>
    </div>
    
    {/* Mobile Menu - Conditionally shown */}
    {Mobile && (
      <div className="fixed top-0 left-0 w-full h-full bg-black/95 z-40 flex flex-col items-center justify-center space-y-6 pt-16">
        <button className='absolute top-4 right-4 text-white text-2xl' onClick={() => setMobile(false)}>
          <i className='fa fa-times'></i>
        </button>
        <a className="text-white text-xl py-3 block" href='/' onClick={() => setMobile(false)}>Home</a>
        <a className="text-white text-xl py-3 block" href='/' onClick={() => setMobile(false)}>Series</a>
        <a className="text-white text-xl py-3 block" href='/' onClick={() => setMobile(false)}>Movies</a>
        <a className="text-white text-xl py-3 block" href='/' onClick={() => setMobile(false)}>Pages</a>
        <a className="text-white text-xl py-3 block" href='/' onClick={() => setMobile(false)}>Pricing</a>
        <a className="text-white text-xl py-3 block" href='/' onClick={() => setMobile(false)}>Contact</a>
        <div className="flex space-x-4 mt-4">
          <i className='fa fa-search text-[#ee9b00] text-xl'></i>
          <i className='fas fa-bell text-[#ee9b00] text-xl'></i>
          <i className='fas fa-user text-[#ee9b00] text-xl'></i>
        </div>
        <button className='bg-red-600 text-white px-6 py-2 rounded-lg font-medium mt-4'>Subscribe Now</button>
      </div>
    )}
  </div>
</header>
    </>
  )
}

export default Header
