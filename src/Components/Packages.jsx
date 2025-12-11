import { FaUserGraduate, FaUsers, FaGhost } from "react-icons/fa";
import PackageSlider from "./Slider";
import { Link } from "react-router-dom";

const Packages = () => (
  <div className="w-full bg-white py-24 px-6">

    <h2 className="text-6xl font-extrabold text-center text-blue-700">
      Customizable Packages
    </h2>

    <p className="text-center text-gray-600 max-w-3xl mx-auto mt-4 text-lg leading-relaxed">
      Explore thrilling, cultural, and educational travel packages crafted for 
      students, families, and adventure lovers across South Asia.
    </p>

   
    <div className="max-w-7xl mx-auto mt-16 grid md:grid-cols-3 gap-12">

      <div className="
        bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 
      ">
       
        <img 
          src='https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=60'
          alt='Student Travel'
          className='h-48 w-full object-cover'
        />

       
        <div className="p-8">
          <div className="text-blue-600 text-5xl mb-5"><FaUserGraduate /></div>
          <h3 className="text-2xl font-bold text-gray-800">Student Packages</h3>

          <p className="text-gray-600 mt-3 leading-relaxed">
            Educational tours with guided sessions, cultural workshops,
            and hands-on learning at historical destinations across India, Nepal, and Sri Lanka.
          </p>

          <ul  className="mt-5 space-y-2 text-gray-700">
            <li>• School & college tie-ups</li>
            <li>• Academic workshops</li>
            <li>• Research-based tours</li>
            <li>• Safe & supervised travel</li>
          </ul>

          <Link to="/packages/student" className="mt-7 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-white cursor-pointer hover:text-blue-600 hover:outline-2 hover:outline-blue-600 transition duration-300 block text-center">
            Explore Package
          </Link>
        </div>
      </div>

    
      <div className="
        bg-white rounded-3xl shadow-xl border border-lime-200 overflow-hidden
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-300
      ">
        <img 
          src='https://img.freepik.com/free-photo/asian-young-happy-family-enjoy-vacation-beach-evening-dad-mom-kid-relax-running-together-near-sea-while-silhouette-sunset-lifestyle-travel-holiday-vacation-summer-concept_7861-2447.jpg?semt=ais_hybrid&w=740&q=80'
          alt='Family Travel'
          className='h-48 w-full object-cover'
        />

        <div className="p-8">
          <div className="text-lime-500 text-5xl mb-5"><FaUsers /></div>
          <h3 className="text-2xl font-bold text-gray-800">Family Packages</h3>

          <p className="text-gray-600 mt-3 leading-relaxed">
            A blend of leisure, sightseeing, and adventure—perfect for families seeking
            scenic holidays with memorable experiences.
          </p>

          <ul className="mt-5 space-y-2 text-gray-700">
            <li>• Famous landmarks (India / Nepal / Sri Lanka)</li>
            <li>• Optional trekking, rafting & safari</li>
            <li>• Relaxed schedules</li>
            <li>• Kid-friendly activities</li>
          </ul>

          <Link to="/packages/family" className="mt-7 w-full bg-lime-500 text-white py-3 rounded-xl font-semibold hover:bg-white cursor-pointer hover:text-lime-500 hover:outline-2 hover:outline-lime-500 transition duration-300 block text-center">
            Explore Package
          </Link>
        </div>
      </div>

   
      <div className="
        bg-white rounded-3xl shadow-xl border border-rose-200 overflow-hidden
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-300
      ">
        <img 
          src='https://media.tacdn.com/media/attractions-splice-spp-674x446/15/52/20/45.jpg'
          alt='Haunted Tours'
          className='h-48 w-full object-cover'
        />

        <div className="p-8">
          <div className="text-rose-500 text-5xl mb-5"><FaGhost /></div>
          <h3 className="text-2xl font-bold text-gray-800">Special Interest Tours</h3>

          <p className="text-gray-600 mt-3 leading-relaxed">
            Unique tours designed for thrill seekers—haunted places, ancient ruins,
            forgotten temples, and deep historical explorations.
          </p>

          <ul className="mt-5 space-y-2 text-gray-700">
            <li>• Haunted & paranormal tours</li>
            <li>• Local historian guides</li>
            <li>• Archaeological deep-dives</li>
            <li>• Mystery-driven itineraries</li>
          </ul>

          <Link to="/packages/special-interest" className="mt-7 w-full bg-rose-500 text-white py-3 rounded-xl font-semibold hover:bg-white cursor-pointer hover:text-rose-500 hover:outline-2 hover:outline-rose-500 transition duration-300 block text-center">
            Explore Package
          </Link>
        </div>
      </div>

    </div>


  
<div className="max-w-6xl mx-auto mt-20 bg-blue-50 border border-blue-200 rounded-3xl p-10">

  <h3 className="text-4xl font-bold text-center text-blue-700 mb-6">
    Why Choose Our Packages?
  </h3>

  <p className="text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
    Whether you're a student exploring heritage, a family seeking comfort and adventure, 
    or an explorer chasing historical mysteries — our packages are carefully crafted to 
    ensure unforgettable, immersive, and safe journeys across South Asia.
  </p>

  <div className="grid md:grid-cols-3 gap-10 mt-12">

    {/* Card 1 */}
    <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-blue-600">
      <h4 className="text-lg font-semibold mb-2 text-gray-800">Educational Value</h4>
      <p className="text-gray-600 text-sm">
        Student tours enriched with interactive workshops, historical insights, 
        and hands-on learning experiences.
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-lime-500">
      <h4 className="text-lg font-semibold mb-2 text-gray-800">Adventure + Comfort</h4>
      <p className="text-gray-600 text-sm">
        Family-friendly itineraries offering a blend of leisure, scenic beauty, 
        and soft adventure suited for all ages.
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-rose-500">
      <h4 className="text-lg font-semibold mb-2 text-gray-800">Unique Experiences</h4>
      <p className="text-gray-600 text-sm">
        Explore haunted places, ancient temples, archaeological ruins, 
        and culturally rich destinations.
      </p>
    </div>

    {/* Card 4 */}
    <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-indigo-500">
      <h4 className="text-lg font-semibold mb-2 text-gray-800">Certified Guides</h4>
      <p className="text-gray-600 text-sm">
        All tours are led by professional, trained, and multilingual guides 
        ensuring authentic and safe travel experiences.
      </p>
    </div>

    {/* Card 5 */}
    <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-yellow-500">
      <h4 className="text-lg font-semibold mb-2 text-gray-800">Affordable & Customizable</h4>
      <p className="text-gray-600 text-sm">
        Flexible pricing, customizable itineraries, and budget-friendly options 
        for students, families, and groups.
      </p>
    </div>

    {/* Card 6 */}
    <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-purple-500">
      <h4 className="text-lg font-semibold mb-2 text-gray-800">Safe & Trusted Travel</h4>
      <p className="text-gray-600 text-sm">
        24/7 support, verified accommodations, and reliable transport to ensure 
        a secure and comfortable journey.
      </p>
    </div>

  </div>

</div>


<PackageSlider />

  </div>
);

export default Packages;
