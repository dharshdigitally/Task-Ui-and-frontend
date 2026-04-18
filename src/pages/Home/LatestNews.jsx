import React from "react";
import latest1 from "../../assets/latest1.png";
import latest2 from "../../assets/latest2.png";
import latest3 from "../../assets/latest3.png";
import latest4 from "../../assets/latest4.png";
import latest5 from "../../assets/latest5.png";
import latest6 from "../../assets/latest6.png";
import { ChevronRight } from "lucide-react";
const LatestNews = () => {

    const news = [
      {
        title: "Croma opens 58 outlets in 6, Croma retails more than 16,000",
        subtitle:
          "These companies created a lot of hype when they listed on the...",
      },
        {
        title: "Unwrapping the Archies' reinvention plan",
        subtitle:
          "These companies created a lot of hype when they listed on the...",
        },
    ];
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 bg-white font-sans text-gray-900">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative rounded-lg overflow-hidden group cursor-pointer">
            <img
              src={latest1}
              alt="Featured"
              className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-6">
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 w-fit mb-3 uppercase">
                In Focus
              </span>
              <h1 className="text-white text-2xl md:text-3xl font-bold leading-tight">
                Rahul Gandhi In Manipur: Chopper Ride After Women Protesters
                Surround Car
              </h1>
              <p className="text-gray-300 text-sm mt-2">Rahul Gandhi</p>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {[
              {
                tag: "SELECT CITYWALK",
                title: "Wow! Momo Foods enters Bhopal with Wow!",
                img: latest5,
                category: "Citywalk",
              },
              {
                tag: "FOOD & BEVERAGE",
                title:
                  "KFC opens another outlet in Punjab KFC opens another outlet in Punjab",
                img: latest3,
                category: "Beverage",
              },
              {
                tag: "SELECT CITYWALK",
                title: "FNP (Ferns N Petals) appoints Ashish Goel",
                img: latest2,
                category: "Citywalk",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 py-6 group cursor-pointer"
              >
                <img
                  src={item.img}
                  alt=""
                  className="w-20 md:w-32 h-20 rounded object-cover"
                />
                <div className="flex-1">
                  <p className="text-red-500 text-[10px] md:text-[12px] font-bold uppercase tracking-wider">
                    {item.tag}
                  </p>
                  <h3 className="font-semibold text-[10px] md:text-base group-hover:text-red-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex gap-3 mt-1 text-[11px] text-gray-500 font-medium">
                    <span>#{item.category}</span>
                    <span className="text-nowrap"># reel stories podcast</span>
                  </div>
                </div>
                <span className="text-gray-500  group-hover:translate-x-1 transition-transform">
                  <ChevronRight size={14} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1 border-l border-gray-100 pl-0 lg:pl-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold  inline-block pb-1">
              Latest News
       <hr className="bg-red-600 w-8 h-1 " />
            </h2>
          </div>

          <div className="space-y-8">
            <div className="cursor-pointer group">
              <img
                src={latest4}
                alt="News"
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h4 className="font-semibold text-sm leading-tight group-hover:text-red-600 transition-colors">
                Unwrapping the Archies' reinvention plan
              </h4>
            </div>

            <div className="cursor-pointer group">
              <img
                src={latest6}
                alt="AI"
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h4 className="font-bold text-sm leading-tight group-hover:text-red-600 transition-colors">
                How AI is enhancing stores, How AI is enhancing stores
              </h4>
            </div>

            <div className="pt-4 border-t border-gray-100 cursor-pointer group">
                {
                    news.map((item, idx) => (
                        <div key={idx} className="mb-6">
                            <h4 className="font-semibold text-sm md:text-md leading-tight group-hover:text-red-600 transition-colors">
                                {item.title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                                {item.subtitle}
                            </p>
                        </div>
                    ))
                }
                </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestNews;
