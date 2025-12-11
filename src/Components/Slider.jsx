import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const images = [
  "https://images.pexels.com/photos/2916820/pexels-photo-2916820.jpeg?cs=srgb&dl=pexels-andre-furtado-43594-2916820.jpg&fm=jpg",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60",
  "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=1200&q=60",
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=60",
  "https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?cs=srgb&dl=pexels-freestockpro-3278215.jpg&fm=jpg",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dHJhdmVsfGVufDB8fDB8fHww",
  "https://www.hdwallpapers.in/download/village_near_alps_lake_around_mountain_panorama_switzerland_hd_travel-HD.jpg"
];

const PackageSlider = () => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-20 relative select-none">

      {/* Title */}
      <h3 className="text-5xl font-bold text-center text-blue-700 mb-6">
        Experience the Journey
      </h3>

      {/* Slider Container */}
      <div className="relative h-64 md:h-80 overflow-hidden rounded-2xl shadow-xl">
        
        {/* Image */}
        <img 
          src={images[index]}
          className="w-full h-full object-cover transition-all duration-500"
        />

        {/* Left Button */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white 
                     p-3 rounded-full shadow-md"
        >
          <FaChevronLeft className="text-gray-800 text-xl" />
        </button>

        {/* Right Button */}
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white 
                     p-3 rounded-full shadow-md"
        >
          <FaChevronRight className="text-gray-800 text-xl" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, i) => (
          <div 
            key={i}
            onClick={() => setIndex(i)}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all
              ${index === i ? "bg-blue-600 w-6" : "bg-gray-300"}`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default PackageSlider;
