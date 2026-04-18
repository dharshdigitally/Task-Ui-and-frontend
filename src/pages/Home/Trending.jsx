import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react'

const Trending = () => {
    const trendingnames = [
        "Rahul Gandhi in Manipur",
        "Meta",
        "Ecommerce",
        "Fashion",
        "Live Cricket Score",
        "Adipurush",
        "Sushant Singh Rajput",
        "Myntra Launches",
        "Ecommerce",
        "Live Cricket Score"
    ]
  return (
    <div className="max-w-7xl mx-auto p-4 bg-white font-sans">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold  inline-block pb-1">
          Trending
          <hr className="bg-red-600 w-8 h-1 " />
        </h2>
        <div className="flex gap-2 items-center md:hidden">
          <button className="border border-gray-300 p-2">
            <ChevronLeft size={14} className='text-gray-600' />
          </button>
          <button className="border border-gray-300 p-2">
            <ChevronRight size={14} className="text-gray-600" />
          </button>
        </div>
      </div>
      <div className=" mb-8">
        <div className="flex gap-2 md:gap-4 flex-wrap">
          {trendingnames.map((name, idx) => (
            <div key={idx} className="flex  p-1 items-center  gap-3 mb-4">
              <span className="text-[13px] md:text-[12.5px] font-semibold border border-gray-200 p-1 md:text-md text-gray-500 group-hover:text-red-600 transition-colors">
                {name}
              </span>
            </div>
          ))}
          <div className="flex gap-2 space-x-4 items-center hidden md:block">
            <button className="border border-gray-300 p-2">
              <ChevronLeft size={14} className="text-gray-300" />
            </button>
            <button className="border border-gray-300 p-2">
              <ChevronRight size={14} className="text-gray-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Trending
