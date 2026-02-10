import React from "react"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import HomeCard from "./HomeCard"

const SampleNextArrow = ({ onClick }) => {
  return (
    <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-20">
      <button 
        onClick={onClick}
        className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-black/60 hover:bg-black/80 text-[#e5c68c] rounded-full transition-all hover:scale-110"
      >
        <i className="fa fa-chevron-right text-lg md:text-xl"></i>
      </button>
    </div>
  )
}

const SamplePrevArrow = ({ onClick }) => {
  return (
    <div className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-20">
      <button 
        onClick={onClick}
        className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-black/60 hover:bg-black/80 text-[#e5c68c] rounded-full transition-all hover:scale-110"
      >
        <i className="fa fa-chevron-left text-lg md:text-xl"></i>
      </button>
    </div>
  )
}

const Home = ({ items }) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
  }

  return (
    <div className="relative max-w-7xl mx-auto px-4 md:px-6">
      <Slider {...settings}>
        {items.map((item) => (
          <div key={item.id} className="px-2">
            <HomeCard item={item} />
          </div>
        ))}
      </Slider>
      
      {/* Custom Dots/Indicator */}
      <div className="flex justify-center gap-2 mt-6 md:mt-8">
        {items.map((_, index) => (
          <button 
            key={index}
            className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#ee9b00] hover:bg-[#e5c68c] transition-colors"
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Home