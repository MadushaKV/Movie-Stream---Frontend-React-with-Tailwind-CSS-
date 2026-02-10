import React from "react"
import { Link } from "react-router-dom"

const HomeCard = ({ item: { id, cover, name, rating, time, desc, starring, genres, tags, video } }) => {
  return (
    <div className='relative w-full overflow-hidden rounded-xl md:rounded-2xl shadow-2xl'>
      {/* Background Image */}
      <div className='absolute inset-0 z-0'>
        <img src={cover} alt={name} className='w-full h-full object-cover' />
        <div className='absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent'></div>
      </div>
      
      {/* Content */}
      <div className='relative z-10 flex flex-col md:flex-row items-center min-h-[60vh] md:min-h-[75vh] p-6 md:p-8 lg:p-11'>
        {/* Left Content */}
        <div className='w-full md:w-3/5 lg:w-2/3 text-white mb-6 md:mb-0'>
          <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4'>{name}</h1>
          
          {/* Rating */}
          <div className='flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6'>
            <div className='flex text-yellow-400 text-sm md:text-base'>
              <i className='fas fa-star'></i>
              <i className='fa fa-star ml-1'></i>
              <i className='fa fa-star ml-1'></i>
              <i className='fa fa-star ml-1'></i>
              <i className='fa fa-star-half ml-1'></i>
            </div>
            <label className='text-sm md:text-base font-medium'>{rating} (Imdb)</label>
            <span className='bg-gray-700 px-2 py-1 text-xs rounded'>GP</span>
            <label className='text-sm md:text-base'>{time}</label>
          </div>
          
          {/* Description */}
          <p className='text-sm md:text-base lg:text-lg text-gray-200 mb-6 md:mb-8 max-w-2xl'>{desc}</p>
          
          {/* Cast Details */}
          <div className='space-y-3 md:space-y-4 mb-6 md:mb-8'>
            <h4 className='text-sm md:text-base'>
              <span className='font-bold text-gray-300'>Starring </span>
              <span className='text-gray-200'>{starring}</span>
            </h4>
            <h4 className='text-sm md:text-base'>
              <span className='font-bold text-gray-300'>Genres </span>
              <span className='text-gray-200'>{genres}</span>
            </h4>
            <h4 className='text-sm md:text-base'>
              <span className='font-bold text-gray-300'>Tags </span>
              <span className='text-gray-200'>{tags}</span>
            </h4>
          </div>
          
          {/* Play Now Button */}
          <button className='bg-[#ee9b00] hover:bg-[#e5c68c] text-white px-6 py-3 md:px-8 md:py-4 rounded-lg font-bold text-sm md:text-base flex items-center gap-2 transition-all hover:scale-105'>
            <i className='fas fa-play'></i> PLAY NOW
          </button>
        </div>
        
        {/* Right Side - Watch Trailer */}
        <div className='w-full md:w-2/5 lg:w-1/3 flex justify-center md:justify-end'>
          <Link to={`/singlepage/${id}`} className='group'>
            <button className='flex flex-col items-center p-4 md:p-6'>
              <div className='relative w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mb-3 md:mb-4 group-hover:scale-110 transition-transform'>
                <img src='./images/play-button.png' alt='' className='absolute inset-0 w-full h-full opacity-100 group-hover:opacity-0 transition-opacity' />
                <img src='./images/play.png' alt='' className='absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity' />
              </div>
              <span className='text-white text-sm md:text-base font-semibold'>WATCH TRAILER</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomeCard