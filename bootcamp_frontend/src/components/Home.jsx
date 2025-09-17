import React from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

const Home = () => {
  return (
    <>
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-start px-10 bg-gradient-to-r from-black via-gray-900 to-black">
        <h1 className="text-5xl font-extrabold text-yellow-400 drop-shadow-lg mb-6">
          Welcome to Learnify
        </h1>
        <p className="text-lg max-w-xl text-gray-300 mb-6">
          Explore bootcamps, courses, and resources to level up your skills.
        </p>
        <div className="flex space-x-4">
          <Link
            to="/signup"
            className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition"
          >
            Get Started
          </Link>
          <Link
            to="/signin"
            className="px-6 py-3 border border-yellow-400 text-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black font-bold transition"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="px-10 py-12 bg-gradient-to-r from-black via-gray-900 to-black">
        <h2 className="text-3xl font-bold text-yellow-400 mb-6">
          Popular Courses
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Web Dev", "Data Science", "AI & ML", "Cloud"].map((course, i) => (
            <div
              key={i}
              className="bg-gray-800 rounded-lg p-4 hover:scale-105 transition transform cursor-pointer shadow-lg"
            >
              <div className="h-32 bg-gray-700 rounded-md mb-4 flex items-center justify-center text-gray-400">
                Thumbnail
              </div>
              <h3 className="text-lg font-semibold">{course}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Bootcamps Section */}
      <section className="px-10 py-12 bg-gradient-to-r from-black via-gray-900 to-black">
        <h2 className="text-3xl font-bold text-yellow-400 mb-6">
          Featured Bootcamps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((bootcamp) => (
            <div
              key={bootcamp}
              className="bg-gray-800 rounded-lg p-6 hover:scale-105 transition transform cursor-pointer shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-2">
                Bootcamp {bootcamp}
              </h3>
              <p className="text-gray-400 text-sm">
                Intensive program to master skills in weeks.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
    <Footer/>
    </>
  );
};

export default Home;
