import React from "react";
import HeroBanner from "../../assets/hero.png";
import Logo from "../../assets/logo.png";
import card1 from "../../assets/card2.png";
import card2 from "../../assets/card3.png";
import card3 from "../../assets/card1.png";
import { Search } from "lucide-react";
import { RiMenu5Line } from "react-icons/ri";
import vector from "../../assets/Vector.png";
const Banner = () => {
  const categories = [
    "Fashion & Lifestyle",
    "Beauty & Wellness",
    "Food & Beverage",
    "Consumer Durables & IT",
    "Entertainment",
    "HeroBanner Decor & Furnishing",
    "Specialty Retail",
  ];

  const titles = [
    "HeroBanner",
    "Categories",
    "IR Prime",
    "Events",
    "Bookstore",
    "Newsletter",
    "Video",
  ];

  const cards = [
    {
      id: 1,
      title: "Luxury hotspots: 5 most expensive high streets in the..",
      category: "Hotspots",
      img: card1,
    },
    {
      id: 2,
      title: "5 ways to leverage the power of ChatGPT in retail",
      category: "AI",
      img: card2,
    },
    {
      id: 3,
      title: "Reliance to open 250 Azorte stores in 2-3 years",
      category: "Shipping",
      img: card3,
    },
  ];
  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen">
      <div className="w-full flex justify-center ">
        <div className="w-full md:w-[70%] md:h-[300px]  flex items-center justify-between text-white">
          <img
            src={HeroBanner}
            alt=""
            className=" object-contain md:object-cover w-full h-full"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-64">
          <input
            type="text"
            placeholder="Search here..."
            className="w-full  border-gray-300 py-1 pl-6 focus:outline-none text-sm border-b border-gray-300"
          />
          <span className="absolute  left-0 bottom-2 text-gray-400">
            <Search size={14} />
          </span>
        </div>
        <div className="flex flex-col items-center">
          <img src={Logo} alt="Logo" className="w-40" />
        </div>

        <div className="flex gap-4">
          <button className="bg-red-600 text-white px-6 py-2 text-sm font-bold uppercase">
            Subscribe
          </button>
          <button className="border border-gray-300 px-6 py-2 text-sm font-bold uppercase">
            Sign In
          </button>
        </div>
      </div>

      <hr />

      <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center text-sm font-bold">
        <div className="flex items-center justify-between  gap-6">
          <button className="text-2xl">
            <RiMenu5Line />
          </button>
        </div>
        <ul className="hidden lg:flex gap-6 justify-center  tracking-tight">
          {titles.map((title) => (
            <li
              key={title}
              className={`hover:text-red-600 cursor-pointer ${title === "HeroBanner" ? "text-red-600" : ""}`}
            >
              {title}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1 justify-center text-gray-500">
          <img src={vector} alt="" />
          Friday, 30 June 2023
        </div>
      </nav>

      <div className="bg-gray-50 border-y border-gray-200">
        <ul className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4 py-2 text-xs text-gray-600 font-medium">
          {categories.map((category) => (
            <li
              key={category}
              className="px-3 py-1 flex items-center gap-2 hover:bg-gray-100 cursor-pointer transition-colors"
            >
              <div className="w-1 h-1 rounded-full bg-gray-500"></div>
              <p>{category}</p>
            </li>
          ))}
        </ul>
      </div>
      <main className="bg-gray-100 py-10 px-4 border-t-4 border-yellow-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded p-3 md:p-4 flex justify-center items-center gap-2 md:gap-4 shadow-sm"
            >
              <div className="relative w-1/3">
                <img
                  src={card.img}
                  alt={card.category}
                  className="w-full rounded-lg h-24 object-cover"
                />
              </div>
              <div className="w-2/3 text-start ">
                <p className="text-red-600 text-[10px] md:text-sm font-bold uppercase">
                  {card.category}
                </p>
                <h3 className="text-sm font-semibold leading-tight mt-1">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Banner;
