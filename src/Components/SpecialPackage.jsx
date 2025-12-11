export const SpecialInterestPackage = () => {
  return (
    <div className="w-full py-20 px-6 bg-rose-50 min-h-screen">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-extrabold text-rose-600 mb-6">Special Interest Tours</h1>

        <p className="text-gray-700 leading-relaxed max-w-3xl">
          Designed for thrill-seekers and history lovers — explore haunted sites,
          deep historical ruins, ancient temples, and archaeological mysteries
          across India, Nepal, and Sri Lanka.
        </p>

        <div className="mt-10">
          <img
            src="https://d1km7u9ubck4j.cloudfront.net/production-upgrade-2024/b51e4564bcafee1b797c2ef510e0f989/conversions/66e0207596573-HD.jpg"
            className="w-full h-120 object-cover rounded-3xl shadow-lg"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">What's Included</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• Haunted place explorations</li>
              <li>• Historian-guided tours</li>
              <li>• Ancient temple & fort deep dives</li>
              <li>• Mystery & folklore experiences</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Destinations</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• India: Bhangarh Fort, Khajuraho</li>
              <li>• Sri Lanka: Polonnaruwa ruins</li>
              <li>• Nepal: Ancient valley temples</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};