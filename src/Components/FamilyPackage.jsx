export const FamilyPackage = () => {
  return (
    <div className="w-full py-20 px-6 bg-lime-50 min-h-screen">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-extrabold text-lime-600 mb-6">Family Package</h1>

        <p className="text-gray-700 leading-relaxed max-w-3xl">
          The Family Travel Package brings adventure, fun, and comfort together.
          Perfect for families who want to explore India, Nepal, and Sri Lanka
          while enjoying a relaxed and enjoyable holiday.
        </p>

        <div className="mt-10">
          <img
            src="https://media1.thrillophilia.com/filestore/jezkw1hz3yrpmiqlbobdguc5f54m_shutterstock_1938178192.jpg"
            className="w-full h-120 object-cover rounded-3xl shadow-lg"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">What's Included</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• Guided sightseeing</li>
              <li>• Optional trekking / safari / rafting</li>
              <li>• Family-friendly hotels & transport</li>
              <li>• Relaxed itineraries</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Destinations</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• India: Taj Mahal, Rishikesh, Meghalaya</li>
              <li>• Nepal: Pokhara, Kathmandu</li>
              <li>• Sri Lanka: Yala National Park, Sigiriya</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};