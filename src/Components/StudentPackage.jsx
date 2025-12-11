export const StudentPackage = () => {
  return (
    <div className="w-full py-20 px-6 bg-blue-50 min-h-screen">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-extrabold text-blue-700 mb-6">Student Package</h1>

        <p className="text-gray-700 leading-relaxed max-w-3xl">
          The Student Travel Package is designed for educational value, hands-on learning,
          cultural workshops, and guided tours across historical destinations in India,
          Nepal, and Sri Lanka.
        </p>


        {/* IMAGE BANNER */}
        <div className="mt-10">
          <img
            src="https://www.educationalschooltrip.com/wp-content/uploads/Mission-of-educational-school-tour.jpg"
            className="w-full h-120 object-cover rounded-3xl shadow-lg"
          />
        </div>

        {/* FEATURES */}
        <div className="grid md:grid-cols-2 gap-8 mt-14">
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">What's Included</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• Guided tours at major historical sites</li>
              <li>• Cultural & academic workshops</li>
              <li>• Research opportunities</li>
              <li>• Safe & supervised student travel</li>
              <li>• Affordable educational packages</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Destinations</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• India: Taj Mahal, Jaipur, Khajuraho</li>
              <li>• Sri Lanka: Sigiriya, Temple of the Tooth Relic</li>
              <li>• Nepal: Lumbini, Pashupatinath</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};