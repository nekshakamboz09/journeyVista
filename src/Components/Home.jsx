import React from 'react'

import { FaUsers, FaEye, FaBullseye } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Main=()=>(
    <div className='relative w-full h-[90vh] '>
          <img
        src="https://images.pexels.com/photos/35106814/pexels-photo-35106814.jpeg?_gl=1*toztt6*_ga*MTIwODA0MDIyOC4xNzY1NDM5OTA2*_ga_8JE65Q40S6*czE3NjU0Mzk5MDUkbzEkZzEkdDE3NjU0Mzk5MTYkajQ5JGwwJGgw"
        alt="Travel Image"
        className='w-full h-full object-cover brightness-100'/>

         <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
          Explore the Journey Vista
        </h1>

        <p className="mt-4 text-xl md:text-2xl text-white drop-shadow-md">
          A Journey Through History, Adventure & Discovery
        </p>

        <Link to="/discover" className="mt-6 px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-transparent hover:text-white outline-2 outline-transparent hover:outline-blue-600 text-xl transition duration-300 cursor-pointer transform hover:scale-105 block text-center">
          Discover More
        </Link>
      </div>
    </div>
);

const Overview = () => (
  <div className="w-full relative py-24 px-6 bg-blue-50">

   
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-40"></div>
    <div className="absolute inset-0 bg-linear-to- from-blue-100/40 to-transparent"></div>

    <div className="relative z-10 max-w-7xl mx-auto">

    
      <h2 className="text-5xl font-extrabold text-center text-blue-700 drop-shadow-sm">
        Overview
      </h2>

  
      <p className="text-center text-gray-700 max-w-3xl mx-auto mt-5 text-lg leading-relaxed">
        JourneyVista brings you vibrant historical, cultural, and adventurous travel
        experiences across <span className="font-semibold text-blue-700">India, Nepal, and Sri Lanka</span>.  
        Our mission and vision reflect our passion for creating meaningful explorations
        filled with learning, thrill, and unforgettable memories.
      </p>

 
      <div className="mt-16 grid md:grid-cols-3 gap-10">

      
        <div className="
          bg-white p-10 rounded-3xl shadow-xl border border-blue-100 
          hover:shadow-2xl hover:-translate-y-2 transition-all duration-300
        ">
          <div className="text-blue-600 text-6xl mb-5">
            <FaUsers />
          </div>
          <h3 className="text-2xl font-semibold mb-3 text-gray-800">
            Who We Are
          </h3>
          <p className="text-gray-600 leading-relaxed">
            A passionate travel company crafting educational, historical, and adventure-rich
            experiences for families, students, groups, and explorers across South Asia.
          </p>
        </div>

        <div className="
          bg-white p-10 rounded-3xl shadow-xl border border-lime-200 
          hover:shadow-2xl hover:-translate-y-2 transition-all duration-300
        ">
          <div className="text-lime-500 text-6xl mb-5">
            <FaEye />
          </div>
          <h3 className="text-2xl font-semibold mb-3 text-gray-800">
            Our Vision
          </h3>
          <p className="text-gray-600 leading-relaxed">
            To inspire travelers through meaningful journeys that blend culture, heritage,
            adventure, and immersive learning — creating moments that last forever.
          </p>
        </div>

        
        <div className="
          bg-white p-10 rounded-3xl shadow-xl border border-rose-200
          hover:shadow-2xl hover:-translate-y-2 transition-all duration-300
        ">
          <div className="text-rose-500 text-6xl mb-5">
            <FaBullseye />
          </div>
          <h3 className="text-2xl font-semibold mb-3 text-gray-800">
            Our Mission
          </h3>
          <p className="text-gray-600 leading-relaxed">
            To deliver seamless travel enriched with history, hands-on learning, and exciting
            adventures — all while ensuring comfort, safety, and unforgettable memories.
          </p>
        </div>

      </div>

    </div>
  </div>
);


const Home = () => {
  return (
     <>
     <Main/>
     <Overview/>
     </>
  )
}

export default Home
