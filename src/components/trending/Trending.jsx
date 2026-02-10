import React, { useState } from "react"
import { trending } from "../../dummyData"
import Home from "../Homes/Home"

const Trending = () => {
  const [items] = useState(trending)
  return (
    <section className="py-3 md:py-3 lg:py-3">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#ee9b00]">Trending Now</h2>
            <p className="text-[#e5c68c] mt-2">Most watched movies & series this week</p>
          </div>
          <div className="hidden md:flex space-x-3">
            <button className="px-4 py-2 bg-[#ee9b00] hover:bg-[#e5c68c] text-white rounded-lg transition-colors">
              Movies
            </button>
            <button className="px-4 py-2 bg-[#ee9b00] hover:bg-[#e5c68c] text-white rounded-lg transition-colors">
              Series
            </button>
            <button className="px-4 py-2 bg-[#ee9b00] hover:bg-[#e5c68c] text-white rounded-lg transition-colors">
              All
            </button>
          </div>
        </div>
        <Home items={items} />
        
        {/* Mobile filter buttons */}
        <div className="flex md:hidden justify-center space-x-3 mt-6">
          <button className="px-4 py-2 bg-[#ee9b00] hover:bg-[#e5c68c] text-white rounded-lg text-sm transition-colors">
            Movies
          </button>
          <button className="px-4 py-2 bg-[#ee9b00] hover:bg-[#e5c68c] text-white rounded-lg text-sm transition-colors">
            Series
          </button>
          <button className="px-4 py-2 bg-[#ee9b00] hover:bg-[#e5c68c] text-white rounded-lg text-sm transition-colors">
            All
          </button>
        </div>
      </div>
    </section>
  )
}

export default Trending