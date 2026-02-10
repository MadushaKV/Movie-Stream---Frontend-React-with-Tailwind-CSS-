import React from "react"

const Footer = () => {
  return (
    <footer className="bg-black text-[#ee9b00] py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          
          {/* Column 1: Terms & Copyright */}
          <div className="space-y-4">
            <ul className="flex flex-wrap gap-4 md:gap-6 mb-4">
              <li className="hover:text-[#f5deb3] cursor-pointer transition-colors text-sm md:text-base">Terms of Use</li>
              <li className="hover:text-[#f5deb3] cursor-pointer transition-colors text-sm md:text-base">Privacy-Policy</li>
              <li className="hover:text-[#f5deb3] cursor-pointer transition-colors text-sm md:text-base">Blog</li>
              <li className="hover:text-[#f5deb3] cursor-pointer transition-colors text-sm md:text-base">FAQ</li>
              <li className="hover:text-[#f5deb3] cursor-pointer transition-colors text-sm md:text-base">Watch List</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed">
              © 2022 STREAMIT. All Rights Reserved. All videos and shows on this platform are trademarks of, and all related images and content are the property of, Streamit Inc. Duplication and copy of this is strictly prohibited. All rights reserved.
            </p>
          </div>
          
          {/* Column 2: Social Media */}
          <div className="space-y-4">
            <h3 className="text-[#ee9b00] text-lg md:text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded-full transition-all hover:scale-110">
                <i className="fab fa-facebook-f text-lg md:text-xl"></i>
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded-full transition-all hover:scale-110">
                <i className="fab fa-twitter text-lg md:text-xl"></i>
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded-full transition-all hover:scale-110">
                <i className="fab fa-github text-lg md:text-xl"></i>
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded-full transition-all hover:scale-110">
                <i className="fab fa-instagram text-lg md:text-xl"></i>
              </a>
            </div>
          </div>
          
          {/* Column 3: App Stores */}
          <div className="space-y-4">
            <h3 className="text-[#ee9b00] text-lg md:text-xl font-bold mb-4">Streamit App</h3>
            <div className="flex flex-col space-y-4">
              <a href="#" className="flex items-center bg-gray-900 hover:bg-gray-800 rounded-lg p-3 transition-all group">
                <img 
                  src="https://img.icons8.com/color/48/000000/apple-app-store--v3.png" 
                  alt="App Store" 
                  className="w-8 h-8 md:w-10 md:h-10 mr-3"
                />
                <div>
                  <div className="text-xs text-gray-400">Download on the</div>
                  <span className="text-white text-sm md:text-base font-semibold group-hover:text-gray-300">App Store</span>
                </div>
              </a>
              <a href="#" className="flex items-center bg-gray-900 hover:bg-gray-800 rounded-lg p-3 transition-all group">
                <img 
                  src="https://img.icons8.com/fluency/48/000000/google-play.png" 
                  alt="Google Play" 
                  className="w-8 h-8 md:w-10 md:h-10 mr-3"
                />
                <div>
                  <div className="text-xs text-gray-400">Get it on</div>
                  <span className="text-white text-sm md:text-base font-semibold group-hover:text-gray-300">Google Play</span>
                </div>
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom Border */}
        <div className="border-t border-gray-800 mt-8 pt-6 md:mt-12 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-xs md:text-sm text-gray-500 md:text-base">
              <span className="text-gray-500 md:text-base font-bold">STREAMIT</span> - Your favorite streaming platform
            </div>
            <div className="text-xs text-gray-500 md:text-sm">
              Developed by : Madusha Kavinda
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer