import React from "react"
import { Link } from "react-router-dom"
import Ucard from "./Ucard"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

const SampleNextArrow = ({ onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="absolute -right-3 md:-right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/80 hover:bg-black text-white rounded-full flex items-center justify-center z-10 transition-all hover:scale-110 shadow-lg"
    >
      <i className="fa fa-chevron-right text-lg"></i>
    </button>
  )
}

const SamplePrevArrow = ({ onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="absolute -left-3 md:-left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/80 hover:bg-black text-white rounded-full flex items-center justify-center z-10 transition-all hover:scale-110 shadow-lg"
    >
      <i className="fa fa-chevron-left text-lg"></i>
    </button>
  )
}

const Upcoming = ({ items, title }) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        }
      }
    ],
  }

  return (
    <section className="py-1 md:py-2 lg:py-1">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-3 md:mb-5">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#ee9b00] mb-2">{title}</h1>
            <p className="text-[#e9d8a6] text-sm md:text-base">Coming soon to theaters near you</p>
          </div>
          <Link 
            to='/' 
            className="text-[#ee9b00] hover:text-[#e9d8a6] font-semibold text-base md:text-lg flex items-center gap-2 transition-colors"
          >
            View All
            <i className="fa fa-arrow-right"></i>
          </Link>
        </div>

        {/* Carousel */}
        <div className="relative px-4 md:px-8">
          <Slider {...settings}>
            {items.map((item) => (
              <div key={item.id} className="px-2 md:px-3">
                <Ucard item={item} />
              </div>
            ))}
          </Slider>
        </div>

        {/* Mobile Indicators */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {items.slice(0, 4).map((_, index) => (
            <div key={index} className="w-2 h-2 rounded-full bg-[#e5c68c]"></div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Upcoming