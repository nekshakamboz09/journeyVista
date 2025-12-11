import React, { useState } from "react";
import { FaLandmark, FaHiking, FaBookOpen } from "react-icons/fa";

const HighlightCard = ({ image, title, description }) => (
  <div className=" bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ">
    {image && (
      <img src={image} className="h-56 w-full object-cover" alt={title} />
    )}
    <div className="p-6">
      <h4 className="text-xl font-semibold text-gray-800">{title}</h4>
      <p className="text-gray-600 text-sm mt-2 leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);

const historicalData = [
  {
    title: "Sigiriya – Sri Lanka",
    image: "https://thumbs.dreamstime.com/b/sigiriya-rock-fortress-sri-lanka-consider-as-th-wonder-world-52535800.jpg",
    description: "Ancient rock fortress known for its frescoes and stunning views."
  },
  {
    title: "Temple of the Tooth – Sri Lanka",
    image: "https://media.istockphoto.com/id/502631824/photo/temple-of-the-tooth-kandy-sri-lanka.jpg?s=612x612&w=0&k=20&c=2ltjIh94gedLEJ0rgu8djEXhrfatIcVBZCH6WVr3z0k=",
    description: "One of Buddhism's most sacred temples located in Kandy."
  },
  {
    title: "Anuradhapura – Sri Lanka",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/SL_Anuradhapura_asv2020-01_img11_Ruwanwelisaya_Stupa.jpg/1200px-SL_Anuradhapura_asv2020-01_img11_Ruwanwelisaya_Stupa.jpg",
    description: "A UNESCO heritage city with ancient stupas and ruins."
  },

  {
    title: "Pashupatinath Temple – Nepal",
    image: "https://cms.holidaystonepal.in/media/Blogs/Pashupatinath-Temple-Photos/Pashupatinath-Temple.png",
    description: "One of the most important Hindu temples in the world."
  },
  {
    title: "Boudhanath Stupa – Nepal",
    image: "https://lp-cms-production.imgix.net/2019-06/813869da84003e9ab623499ae2465723-bodhnath-stupa.jpg",
    description: "Massive stupa representing Tibetan Buddhist culture."
  },
  {
    title: "Bhaktapur Durbar Square – Nepal",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/ef/5c/54/durbar-square-bhaktapur.jpg?w=900&h=-1&s=1",
    description: "Historic royal square known for temples, palaces & art."
  },

  {
    title: "Taj Mahal – India",
    image: "https://res.cloudinary.com/odysseytraveller/image/fetch/f_auto,q_auto,dpr_auto,r_4,w_765,h_1147.5,c_limit/https://cdn.odysseytraveller.com/app/uploads/2018/02/Taj-Mahal-India-iStock-483076881.jpg",
    description: "Symbol of love and one of the world's most iconic wonders."
  },
  {
    title: "Amber Fort – India",
    image: "https://media.istockphoto.com/id/154894958/photo/amber-fort-jaipur-india.jpg?s=612x612&w=0&k=20&c=gCNirw30cmkl7clV30l8mcbmxOk-IAoT5ACxHRBQsdA=",
    description: "A majestic Rajput palace overlooking Jaipur."
  },
  {
    title: "Khajuraho Temples – India",
    image: "https://www.swantour.com/blogs/wp-content/uploads/2018/03/Temples-of-Khajuraho-1.jpg",
    description: "Famous for intricate carvings and heritage architecture."
  }
];



const adventureData = [
  {
    title: "Himalayan Trekking – Nepal",
    image: "https://res.cloudinary.com/enchanting/q_80,f_auto,c_fit,w_640,h_480/exodus-web/2021/12/trekking-poles-himalaya.jpg",
    description: "Trek across the world's most breathtaking trails."
  },
  {
    title: "Everest Base Camp Trek",
    image: "https://plus.unsplash.com/premium_photo-1697729944636-0b630fe30ad6?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZXZlcmVzdCUyMGJhc2UlMjBjYW1wfGVufDB8fDB8fHww",
    description: "A bucket-list trail for adventure lovers."
  },
  {
    title: "Annapurna Circuit Trek",
    image: "https://media1.thrillophilia.com/filestore/59z17mbwkt03kzwh68jdtflp9weo_f967464b50f145f333179d273bf3b57a.jpg?w=400&dpr=2",
    description: "Explore valleys, waterfalls & snow-capped peaks."
  },

  {
    title: "River Rafting – Rishikesh",
    image: "https://media.istockphoto.com/id/1142877679/photo/young-people-enjoying-whitewater-river-rafting-in-river-ganges-rishikesh-india.jpg?s=612x612&w=0&k=20&c=sskxkTsmcseiloBTkv7UGTtb2ZjPTBi-q2aiY83zGXQ=",
    description: "Thrilling white-water rafting on the Ganga."
  },
  {
    title: "Meghalaya Caves",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/arwah-cave-cherrapunjee-meghalaya-2-attr-hero?qlt=82&ts=1742175970360",
    description: "Explore limestone caves & underground streams."
  },
  {
    title: "Sikkim Waterfalls",
    image: "https://imgcdn.flamingotravels.co.in/Images/PlacesOfInterest/Ban-Jhakri-Falls-Sikkim-3.jpg",
    description: "Breathtaking streams hidden in lush mountains."
  },

  {
    title: "Yala National Park Safari – Sri Lanka",
    image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/09/f2/0f/25.jpg",
    description: "Spot leopards, elephants, crocodiles & more."
  },
  {
    title: "Pokhara Paragliding",
    image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/06/96/67/56.jpg",
    description: "Fly over lakes & mountain ranges."
  },
  {
    title: "Sri Lanka Surfing",
    image: "https://images.pexels.com/photos/1998439/pexels-photo-1998439.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
    description: "Weligama, Hikkaduwa & Mirissa surf spots."
  }
];



const researchData = [
  {
    title: "School Collaborations",
    image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=60",
    description: "Educational partnerships with schools."
  },
  {
    title: "College Field Tours",
    image: "https://media.istockphoto.com/id/1065168560/photo/group-of-high-school-children-girls-walking-on-sidewalk-of-constitution-avenue-in-district-of.jpg?s=612x612&w=0&k=20&c=UQNXg85gHA03wVFioGi0zgfsLhvSYODvt0Lw2dzOv5M=",
    description: "Academic trips for deeper exposure."
  },
  {
    title: "University Research Tours",
    image: "https://media.istockphoto.com/id/1363688385/photo/touring-the-campus-of-georgia-tech.jpg?s=612x612&w=0&k=20&c=90Ls_TQju8JQTpQnb2axS2WGWYW55f8l-KDCnivDwcI=",
    description: "Hands-on learning with real-world field research."
  },

  {
    title: "Cultural Workshops",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=60",
    description: "Traditional arts, music & heritage programs."
  },
  {
    title: "Heritage Learning",
    image: "https://ich.unesco.org/img/photo/thumb/14979-BIG.jpg",
    description: "Explore ancient monuments & their stories."
  },
  {
    title: "Archaeology & Excavation Visits",
    image: "https://t4.ftcdn.net/jpg/03/23/86/53/360_F_323865335_ZcXabE93h9IVnFKYuTcOhewglXN2R3Yq.jpg",
    description: "Learn excavation techniques on-site."
  },

  {
    title: "Expert Guest Sessions",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1200&q=60",
    description: "Talks from historians & researchers."
  },
  {
    title: "Cultural Exchange Programs",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=60",
    description: "Interact with local communities."
  },
  {
    title: "Historical Case Studies",
    image: "https://plus.unsplash.com/premium_photo-1661375427386-64ac35086427?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FzZSUyMHN0dWR5fGVufDB8fDB8fHww",
    description: "Group-based analytical research sessions."
  }
];




const Highlights = () => {
  const [activeTab, setActiveTab] = useState("history");

  const renderContent = () => {
    switch (activeTab) {
      case "history":
        return historicalData.map((item, index) => (
          <HighlightCard key={index} index={index} {...item} />
        ));
      case "adventure":
        return adventureData.map((item, index) => (
          <HighlightCard key={index} index={index} {...item} />
        ));
      case "research":
        return researchData.map((item, index) => (
          <HighlightCard key={index} index={index} {...item} />
        ));
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white py-20 px-6">
      <h2 className="text-5xl font-extrabold text-center text-blue-700">
        Highlights
      </h2>

      <p className="text-center text-gray-600 max-w-3xl mx-auto mt-4 text-lg leading-relaxed">
        Dive into the best historical landmarks, thrilling adventures, 
        and insightful educational programs across South Asia.
      </p>

    
      <div className="flex justify-center mt-14 gap-4">
        <button
          onClick={() => setActiveTab("history")}
          className={`px-6 py-3 rounded-full font-semibold border transition ${
            activeTab === "history"
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-blue-600 border-blue-600 hover:bg-blue-50"
          }`}
        >
          <FaLandmark className="inline mr-2" /> Historical
        </button>

        <button
          onClick={() => setActiveTab("adventure")}
          className={`px-6 py-3 rounded-full font-semibold border transition ${
            activeTab === "adventure"
              ? "bg-lime-600 text-white border-lime-600"
              : "bg-white text-lime-600 border-lime-600 hover:bg-lime-50"
          }`}
        >
          <FaHiking className="inline mr-2" /> Adventure
        </button>

        <button
          onClick={() => setActiveTab("research")}
          className={`px-6 py-3 rounded-full font-semibold border transition ${
            activeTab === "research"
              ? "bg-rose-600 text-white border-rose-600"
              : "bg-white text-rose-600 border-rose-600 hover:bg-rose-50"
          }`}
        >
          <FaBookOpen className="inline mr-2" /> Research
        </button>
      </div>

    
      <div className="grid md:grid-cols-3 gap-10 mt-16 max-w-7xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default Highlights;
