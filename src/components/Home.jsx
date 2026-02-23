import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/hero.jpg";
import cardone from "../assets/cardone.png";
import cardtwo from "../assets/cardtwo.png";
import cardthree from "../assets/cardthree.png";

const theaters = [
  {
    id: 1,
    name: "Theater One",
    location: "Downtown",
    image: cardone,
  },
  {
    id: 2,
    name: "Theater Two",
    location: "City Center",
    image: cardthree,
  },
  {
    id: 3,
    name: "Theater Three",
    location: "Uptown",
    image: cardtwo,
  },
];

const Home = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <section
        className="relative h-[70vh] flex items-center justify-center text-center bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-white px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Book Your Movie Tickets Now!
          </h2>
          <p className="text-gray-200 mb-6 max-w-xl mx-auto">
            Experience cinema like never before. Book your seats now and enjoy
            the show.
          </p>

          <Link to="/booking">
            <button className="bg-green-500 hover:bg-green-600 cursor-pointer text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200">
              Book Now
            </button>
          </Link>
        </div>
      </section>

      {/* Theater Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 w-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-10 text-center">
          Our Theaters
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {theaters.map((theater) => (
            <div
              key={theater.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl"
            >
              <img
                src={theater.image}
                alt={theater.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {theater.name}
                </h3>
                <p className="text-gray-600 mb-4">{theater.location}</p>

                <Link to="/booking">
                  <button className="w-full bg-green-500 hover:bg-green-600 cursor-pointer text-white py-2 rounded-lg font-medium transition-all duration-200">
                    Book Now
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
