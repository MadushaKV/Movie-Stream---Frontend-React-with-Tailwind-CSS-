import React from "react"
import { Link } from "react-router-dom"

const Ucard = ({ item: { id, cover, name, time } }) => {
  return (
    <div className="group relative bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img 
          src={cover} 
          alt={name} 
          className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link to={`/singlepage/${id}`}>
            <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[#ee9b00] hover:bg-[#e9d8a6] rounded-full flex items-center justify-center text-white text-xl">
              <i className="fa fa-play ml-1"></i>
            </button>
          </Link>
        </div>
        {/* Time Badge */}
        <span className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {time}
        </span>
      </div>
      
      {/* Content */}
      <div className="p-4 md:p-6">
        <h3 className="text-[#e9d8a6] font-semibold text-lg md:text-xl mb-3 line-clamp-2">{name}</h3>
        
        <Link to={`/singlepage/${id}`}>
          <button className="w-full bg-gray-800 hover:bg-gray-700 text-[#e9d8a6] py-2.5 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors group/btn">
            <i className="fa fa-play text-[#ee9b00] group-hover/btn:text-[#e9d8a6]"></i>
            PLAY NOW
          </button>
        </Link>
      </div>
    </div>
  )
}

export default Ucard