import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="w-full bg-white py-20 px-6">

      <h2 className="text-5xl font-extrabold text-center text-blue-700">
        Contact Us
      </h2>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
        We’re here to help you plan the perfect journey.  
        Reach out to us for travel guidance, package customization, or general inquiries.
      </p>

      <div className="max-w-7xl mx-auto mt-16 grid md:grid-cols-2 gap-12">

     
        <div className="bg-blue-50 p-10 rounded-3xl shadow-lg border border-blue-200">

          <h3 className="text-3xl font-bold text-blue-700 mb-6">Get in Touch</h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Whether you're planning a student trip, a family vacation, or a special 
            interest tour — our travel experts are here to assist you.
          </p>

 
          <div className="flex items-center gap-4 mb-6">
            <FaPhoneAlt className="text-blue-600 text-2xl" />
            <div>
              <h4 className="font-semibold text-gray-800 text-lg">Phone</h4>
              <p className="text-gray-600 text-sm">+123 456 7890</p>
            </div>
          </div>

    
          <div className="flex items-center gap-4 mb-6">
            <FaEnvelope className="text-blue-600 text-2xl" />
            <div>
              <h4 className="font-semibold text-gray-800 text-lg">Email</h4>
              <p className="text-gray-600 text-sm">info@journeyvista.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <FaMapMarkerAlt className="text-blue-600 text-3xl" />
            <div>
              <h4 className="font-semibold text-gray-800 text-lg">Location</h4>
              <p className="text-gray-600 text-sm">
                Colombo – Sri Lanka <br />
                Kathmandu – Nepal <br />
                New Delhi – India
              </p>
            </div>
          </div>

        </div>


        <form className="bg-white p-10 rounded-3xl shadow-xl border border-gray-200">

          <h3 className="text-3xl font-bold text-gray-800 mb-8">
            Send Us a Message
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-600 mb-2">Full Name</label>
              <input
                type="text"
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-blue-600"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Email Address</label>
              <input
                type="email"
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-blue-600"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-gray-600 mb-2">Subject</label>
            <input
              type="text"
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-blue-600"
              placeholder="Message Subject"
            />
          </div>

          <div className="mt-6">
            <label className="block text-gray-600 mb-2">Message</label>
            <textarea
              rows="5"
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-blue-600"
              placeholder="Write your message..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold 
                       hover:bg-white hover:text-blue-600 hover:outline-2 hover:outline-blue-600 cursor-pointer transition duration-300"
          >
            Send Message
          </button>

        </form>

      </div>


 
      <div className="max-w-7xl mx-auto mt-20 rounded-3xl overflow-hidden shadow-xl border">
       <iframe
  title="India Map"
  src="https://maps.google.com/maps?q=India&t=&z=5&ie=UTF8&iwloc=&output=embed"
  className="w-full h-96"
  loading="lazy"
></iframe>
      </div>

    </div>
  );
};

export default Contact;
