import React from 'react'
import homeBg from '../assets/homeBg.webp'
import { FaUsers, FaEye, FaBullseye } from "react-icons/fa";

const Main=()=>(
    <div className='relative w-full h-[90vh] '>
          <img
        src={homeBg}
        alt="Travel Image"
        className='w-full h-full object-cover brightness-100'/>

         <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
          Explore the Journey Vista
        </h1>

        <p className="mt-4 text-xl md:text-2xl text-white drop-shadow-md">
          A Journey Through History, Adventure & Discovery
        </p>

        <button className="mt-6 px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-transparent hover:text-white outline-2 outline-transparent hover:outline-blue-600 text-xl transition duration-300 cursor-pointer transform hover:scale-105">
          Discover More
        </button>
      </div>
    </div>
);

const Overview=()=>(
   <div className="w-full bg-blue-50 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] py-20 px-6">
      

      <h2 className="text-5xl font-bold text-center text-blue-700">
        Overview
      </h2>


      <p className="text-center text-gray-700 max-w-3xl mx-auto mt-4 text-lg leading-relaxed">
        JourneyVista is dedicated to providing unique historical, cultural, and adventurous 
        travel experiences across India, Nepal, and Sri Lanka. Our vision and mission reflect 
        our commitment to creating unforgettable journeys filled with learning and discovery.
      </p>

   
    <div className="max-w-7xl mx-auto mt-14 grid md:grid-cols-3 gap-10">


  <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-blue-600
                  transform transition duration-300 hover:scale-105 hover:shadow-2xl">
    <div className="text-blue-600 text-5xl mb-4">
      <FaUsers />
    </div>
    <h3 className="text-2xl font-semibold mb-3">Who We Are</h3>
    <p className="text-gray-700 leading-relaxed">
      A passionate tour & travel company offering educational, historical, 
      and adventure experiences tailored for individuals, families, groups, 
      and students.
    </p>
  </div>


  <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-lime-500
                  transform transition duration-300 hover:scale-105 hover:shadow-2xl">
    <div className="text-lime-500 text-5xl mb-4">
      <FaEye />
    </div>
    <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
    <p className="text-gray-700 leading-relaxed">
      To provide immersive and meaningful travel experiences that blend 
      culture, heritage, adventure, and learning — creating lifelong memories 
      for our travelers.
    </p>
  </div>

  
  <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-rose-500
                  transform transition duration-300 hover:scale-105 hover:shadow-2xl">
    <div className="text-rose-500 text-5xl mb-4">
      <FaBullseye />
    </div>
    <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
    <p className="text-gray-700 leading-relaxed">
      To deliver seamless journeys enriched with historical knowledge, hands-on 
      learning, and exciting adventures while ensuring comfort and safety.
    </p>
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
