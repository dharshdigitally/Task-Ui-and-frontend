import React from "react";
import latest1 from '../../assets/latest1.png'
import latest5 from '../../assets/latest2.png'
import webspl1 from '../../assets/webspl1.png'
import webspl2 from '../../assets/webspl2.png'
import webspl3 from '../../assets/webspl3.png'
import webspl4 from '../../assets/webspl4.png'
import webspl5 from '../../assets/webspl5.png'
import { GoDot } from "react-icons/go";
const WebSpecials = () => {
  const bulletNews = [
    "Cinema industry welcomes lowering GST rates",
    "Patanjali Ayurved to sell 7% stake in Patanjali",
    "Select Citywalk opens 4 new stores in June",
    "Govt imposes import restrictions on certain gold",
    "Joom Marketplace offers a global window for sellers",
  ];

  const bottomStories = [
    {
      title: "Fashion brand icons: Shailesh Chaturvedi of Arvind Fashions",
      img: latest5,
    },
    {
      title:
        "DLF creating new retail space in Delhi for France's Galeries Lafayette",
      img: webspl5,
    },
    {
      title:
        "PE firm Carlyle offloads entire, Carlyle through its special-purpose",
      img: webspl4,
    },
    {
      title: "How AI is enhancing stores, How AI is enhancing stores",
      img: webspl2,
    },
    {
      title: "Shilpa Shetty Kundra invests, Kisankonnect is at Rs 120 crore",
      img: webspl3,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 bg-white font-sans">
      <div className="mb-4">
        <h2 className="text-xl font-bold">
          Web Specials
          <hr className="bg-red-600 w-9 h-1 " />
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-5 rounded relative rounded overflow-hidden w-full h-[290px] group">
          <img
            src={latest1}
            alt="Main"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
            <h3 className="text-white font-bold text-lg leading-tight">
              Rahul Gandhi In Manipur: Chopper Ride After Women Protesters
              Surround Car
            </h3>
            <p className="text-gray-300 text-xs mt-1 uppercase">Rahul Gandhi</p>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between space-y-16 border-gray-200  border-y lg:border-y-0 py-4 lg:py-0">
          <ul className="md:space-y-5 divide-y divide-gray-100">
            {bulletNews.map((news, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 py-[11px] group cursor-pointer"
              >
                <span className="text-red-600 text-sm leading-none">
                  <GoDot />
                </span>
                <span className="text-[13px] font-medium group-hover:text-red-600 transition-colors">
                  {news}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 text-center">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">
            - Advertisement -
          </span>
          <div className="bg-gray-100 rounded overflow-hidden h-[280px]">
            <img
              src={webspl1}
              alt="Ad"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-gray-200 py-3 mb-8">
        {[
          "B2B managed marketplace The Yarn",
          "Sequoia Capital exits Go Fashion",
          "B2B managed marketplace The Yarn",
          "Sequoia Capital exits Go Fashion",
        ].map((text, i) => (
          <div
            key={i}
            className={`flex items-start space-y-9 md:space-y-0 gap-2 px-4 ${i !== 0 ? "border-l border-gray-200" : ""}`}
          >
            <span className="text-red-600 text-sm leading-none">
              <GoDot />
            </span>
            <p className="text-[11px] font-semibold leading-tight uppercase">
              {text}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {bottomStories.map((story, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative aspect-video mb-3 rounded overflow-hidden">
              <img
                src={story.img}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-2 left-2 flex gap-1 items-end">
                <div className="w-1 h-3 bg-white opacity-80"></div>
                <div className="w-1 h-5 bg-white opacity-80"></div>
                <div className="w-1 h-2 bg-white opacity-80"></div>
              </div>
            </div>
            <h4 className="text-[12px] font-semibold leading-snug group-hover:text-red-600">
              {story.title}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WebSpecials;
