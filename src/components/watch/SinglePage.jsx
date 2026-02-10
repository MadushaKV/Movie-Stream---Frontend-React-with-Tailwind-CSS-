import React, { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { homeData, recommended } from "../../dummyData"
import Upcoming from "../upcoming/Upcomming"

const SinglePage = () => {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [rec] = useState(recommended)

  useEffect(() => {
    const foundItem = homeData.find((item) => item.id === parseInt(id))
    if (foundItem) {
      setItem(foundItem)
    }
  }, [id])

  return (
    <>
      {item ? (
        <>
          {/* Hero Header */}
          <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-6 md:py-8">
            <div className="container mx-auto px-4 md:px-6">
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-3 md:gap-6">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center md:text-left">
                  {item.name}
                </h1>
                <div className="flex items-center gap-4 text-gray-300">
                  <span className="bg-gray-700 px-3 py-1 rounded-full text-sm md:text-base">
                    {item.time}
                  </span>
                  <span className="bg-green-600 px-3 py-1 rounded-full text-sm md:text-base font-semibold">
                    HD
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <section className="py-8 md:py-12">
            <div className="container mx-auto px-4 md:px-6 max-w-6xl">
              {/* Video Player */}
              <div className="relative w-full rounded-xl md:rounded-2xl overflow-hidden shadow-2xl mb-8 md:mb-12">
                <video 
                  src={item.video} 
                  controls 
                  className="w-full h-auto bg-black"
                  poster={item.cover}
                >
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content - 2/3 width */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-gray-900 rounded-xl p-6 md:p-8">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-4">Movie Details</h3>
                    <div className="mb-6">
                      <h4 className="text-gray-400 text-sm md:text-base mb-2">Release Date</h4>
                      <p className="text-white text-lg md:text-xl font-medium">{item.date}</p>
                    </div>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
                      {item.desc}
                    </p>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
                      Get access to the direct Project Overview with this report. Just by a quick glance, you'll have an idea of the total tasks allotted to the team, number of milestones given & completed, total Links created for the project and the total time taken by all the users. Each section would elaborate the data further, if chosen.
                    </p>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
                      Get access to the direct Project Overview with this report. Just by a quick glance, you'll have an idea of the total tasks allotted to the team, number of milestones given & completed, total Links created for the project and the total time taken by all the users. Each section would elaborate the data further, if chosen.
                    </p>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                      Get access to the direct Project Overview with this report. Just by a quick glance, you'll have an idea of the total tasks allotted to the team, number of milestones given & completed, total Links created for the project and the total time taken by all the users. Each section would elaborate the data further, if chosen.
                    </p>
                  </div>
                </div>

                {/* Sidebar - 1/3 width */}
                <div className="space-y-6">
                  {/* Share Section */}
                  <div className="bg-gray-900 rounded-xl p-6">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-4">Share This Movie</h3>
                    <div className="flex space-x-4">
                      <a href="#" className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-blue-600 hover:bg-blue-700 rounded-lg transition-all hover:scale-110">
                        <img 
                          src='https://img.icons8.com/color/48/000000/facebook-new.png' 
                          alt="Facebook" 
                          className="w-6 h-6 md:w-7 md:h-7"
                        />
                      </a>
                      <a href="#" className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-sky-500 hover:bg-sky-600 rounded-lg transition-all hover:scale-110">
                        <img 
                          src='https://img.icons8.com/fluency/48/000000/twitter-circled.png' 
                          alt="Twitter" 
                          className="w-6 h-6 md:w-7 md:h-7"
                        />
                      </a>
                      <a href="#" className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-blue-700 hover:bg-blue-800 rounded-lg transition-all hover:scale-110">
                        <img 
                          src='https://img.icons8.com/fluency/48/000000/linkedin-circled.png' 
                          alt="LinkedIn" 
                          className="w-6 h-6 md:w-7 md:h-7"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Movie Info */}
                  <div className="bg-gray-900 rounded-xl p-6">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-4">Quick Info</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-gray-400 text-sm mb-1">Rating</h4>
                        <div className="flex items-center">
                          <div className="flex text-yellow-400">
                            <i className="fas fa-star"></i>
                            <i className="fa fa-star ml-1"></i>
                            <i className="fa fa-star ml-1"></i>
                            <i className="fa fa-star ml-1"></i>
                            <i className="fa fa-star-half ml-1"></i>
                          </div>
                          <span className="ml-2 text-white font-medium">{item.rating} (IMDb)</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-gray-400 text-sm mb-1">Starring</h4>
                        <p className="text-white">{item.starring}</p>
                      </div>
                      <div>
                        <h4 className="text-gray-400 text-sm mb-1">Genres</h4>
                        <p className="text-white">{item.genres}</p>
                      </div>
                      <div>
                        <h4 className="text-gray-400 text-sm mb-1">Tags</h4>
                        <div className="flex flex-wrap gap-2">
                          {item.tags.split(', ').map((tag, index) => (
                            <span key={index} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-12">
                <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-lg font-bold text-lg flex items-center justify-center gap-3 transition-colors">
                  <i className="fas fa-play"></i>
                  Watch Now
                </button>
                <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-bold text-lg flex items-center justify-center gap-3 transition-colors">
                  <i className="fas fa-plus"></i>
                  Add to Watchlist
                </button>
                <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-bold text-lg flex items-center justify-center gap-3 transition-colors">
                  <i className="fas fa-download"></i>
                  Download
                </button>
              </div>
            </div>
          </section>

          {/* Recommended Movies */}
          <Upcoming items={rec} title='Recommended Movies' />
        </>
      ) : (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl text-gray-400 mb-4">
              <i className="fas fa-film"></i>
            </div>
            <h2 className="text-2xl text-white mb-2">Movie Not Found</h2>
            <p className="text-gray-400">The movie you're looking for doesn't exist.</p>
          </div>
        </div>
      )}
    </>
  )
}

export default SinglePage