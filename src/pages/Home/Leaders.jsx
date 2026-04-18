import { ChevronRight } from 'lucide-react'
import React from 'react'
import leader1 from '../../assets/leader1.png'
import leader2 from '../../assets/leader2.png'
import leader3 from '../../assets/leader3.png'
import avat1 from '../../assets/Ellipse 1.png'
import avat2 from '../../assets/Ellipse 2 (1).png'
import avat3 from '../../assets/Ellipse 2.png'

const Leaders = () => {
    const leaders = [
      {
        mainimg: leader1,
        avatar: avat1,
        title: "Top 5 iconic Apple stores across the world by design",
        subtitle: "From a total of around 522 Apple stores across the world..",
        name: "Arundhati Roy",
      },
      {
        mainimg: leader2,
        avatar: avat2,
        title: "Rollercoaster ride of four retail industry IPOs",
        subtitle:"These companies created a lot of hype when they listed on the...",
        name: "Vikram Seth",
      },
      {
        mainimg: leader3,
        avatar: avat3,
        title:"Uniqlo India Success Mantra: Making headway...",
        subtitle:"Uniqlo, Asia largest fashion retailer has managed to hit.."
      },
    ];
  return (
    <div className="max-w-7xl mx-auto p-4 bg-white font-sans">
      <div className='flex gap-3 gap-6'>
        <div className="mb-4 w-[60%] flex items-center justify-between">
          <h2 className="text-xl font-bold">
            Leaders Ink
            <hr className="bg-red-600 w-9 h-1 " />
          </h2>
          <div>
            <p className="flex items-center text-gray-300 text-semibold text-sm">
              See More
              <ChevronRight size={18} />
            </p>
          </div>
        </div>
        
        <div className="mb-4 w-[50%] flex items-center justify-between">
          <h2 className="text-xl font-bold">
            Research
            <hr className="bg-red-600 w-9 h-1 " />
          </h2>
          <div>
            <p className="flex items-center text-gray-300 text-semibold text-sm">
              See More
              <ChevronRight size={18} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leaders
