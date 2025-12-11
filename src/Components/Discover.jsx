import React from "react";
import {
  FaLandmark,
  FaHiking,
  FaBook,
  FaGlobeAsia,
  FaCompass,
} from "react-icons/fa";

const Discover = () => {
  return (
    <div className="w-full bg-white overflow-hidden">
  
      <div className="relative h-[70vh] w-full">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1350&q=80"
          className="w-full h-full object-cover brightness-75"
          alt="Discover South Asia"
        />

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            Discover South Asia
          </h1>
          <p className="text-white mt-4 max-w-3xl text-lg md:text-xl drop-shadow-lg">
            A land where ancient history meets breathtaking landscapes, vibrant
            cultures, and unforgettable adventures.
          </p>
        </div>
      </div>

 
      <div className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-bold text-blue-700 text-center">
          Your Journey of Discovery Begins Here
        </h2>
        <p className="text-gray-700 max-w-3xl mx-auto text-center mt-4 leading-relaxed text-lg">
          Explore the wonders of India, Nepal, and Sri Lanka — from ancient
          temples and sacred heritage sites to mountains, rainforests, wildlife,
          and cultural traditions that have shaped civilizations for thousands
          of years.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-6">
       
        <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-blue-100">
          <img
            src="https://images.moneycontrol.com/static-mcnews/2025/08/20250825090754_niv.jpg?impolicy=website&width=1600&height=900"
            className="h-56 w-full object-cover"
          />
          <div className="p-6">
            <FaLandmark className="text-blue-600 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">
              Timeless Heritage
            </h3>
            <p className="text-gray-600 mt-3">
              Walk through ancient ruins, UNESCO sites, legendary temples, and
              architectural wonders that hold centuries of stories.
            </p>
          </div>
        </div>

      
        <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-blue-100">
          <img
            src="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1100&q=60"
            className="h-56 w-full object-cover"
          />
          <div className="p-6">
            <FaHiking className="text-lime-500 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">
              Adventure Awaits
            </h3>
            <p className="text-gray-600 mt-3">
              Trek the Himalayas, raft untamed rivers, glide over lake valleys,
              and explore jungles filled with wildlife.
            </p>
          </div>
        </div>

     
        <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-blue-100">
          <img
            src="https://www.shutterstock.com/image-photo/remotely-workfreelancer-works-homecozy-workation-260nw-2468453523.jpg"
            className="h-56 w-full object-cover"
          />
          <div className="p-6">
            <FaBook className="text-purple-600 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">
              Culture & Learning
            </h3>
            <p className="text-gray-600 mt-3">
              Learn from local traditions, participate in workshops, and
              discover the rich cultural heritage of South Asia.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-bold text-center text-blue-700">
          Why Explore South Asia?
        </h2>

        <p className="text-gray-600 text-center max-w-3xl mx-auto mt-4 leading-relaxed">
          South Asia offers a rare blend of spirituality, natural beauty,
          history, adventure, and cultural richness. Every journey feels
          personal, immersive, and unforgettable.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-14">
          <div className="bg-white rounded-3xl shadow-lg p-6 border-t-4 border-blue-600">
            <FaCompass className="text-blue-600 text-4xl mb-4" />
            <h4 className="text-xl font-semibold mb-2">Diverse Landscapes</h4>
            <p className="text-gray-600">
              From Himalayan peaks to Sri Lanka’s beaches — it’s a paradise for
              explorers.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border-t-4 border-lime-500">
            <FaGlobeAsia className="text-lime-500 text-4xl mb-4" />
            <h4 className="text-xl font-semibold mb-2">Rich Cultural Roots</h4>
            <p className="text-gray-600">
              Experience festivals, rituals, heritage arts, and ancient
              traditions.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border-t-4 border-purple-500">
            <FaBook className="text-purple-500 text-4xl mb-4" />
            <h4 className="text-xl font-semibold mb-2">Learning Journeys</h4>
            <p className="text-gray-600">
              Ideal for students, researchers, and history lovers seeking
              knowledge.
            </p>
          </div>
        </div>
      </div>

     
      <div className="bg-blue-600 text-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold">Ready to Start Your Journey?</h2>
        <p className="text-white/90 mt-4 max-w-2xl mx-auto text-lg">
          Explore our curated travel packages for students, families, and
          explorers.
        </p>
        <a
          href="/packages"
          className="mt-8 inline-block bg-white text-blue-600 font-semibold px-10 py-4 rounded-full hover:bg-blue-600 hover:text-white outline-2 outline-transparent hover:outline-white transition"
        >
          Explore Packages
        </a>
      </div>
    </div>
  );
};

export default Discover;
