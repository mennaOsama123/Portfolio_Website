import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // ✅ مهم
import heroImg from "../assets/heroImg.jpeg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="pt-32 md:pt-40 pb-16 bg-[#f3e8ff]"
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12">
        
        {/* Text Content */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Hi, I'm{" "}
            <span className="text-pink-500">Menna Osama</span>
            <br />
            Frontend Developer
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-lg mx-auto md:mx-0">
            I craft modern, creative, and fully responsive websites using{" "}
            <span className="font-semibold text-pink-500">React.js</span> &
            <span className="font-semibold text-purple-500"> Tailwind CSS</span> 🚀
          </p>

          {/* Buttons */}
          <div className="mt-8 flex justify-center md:justify-start space-x-4">
            <Link
              to="/projects" // ✅ يفتح صفحة Projects
              className="bg-pink-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-pink-600 transition"
            >
              View Projects
            </Link>
            <Link
              to="/contact" // ✅ يفتح صفحة Contact
              className="border border-pink-500 text-pink-500 px-6 py-3 rounded-xl hover:bg-pink-500 hover:text-white transition"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 mt-10 md:mt-0 flex justify-center md:justify-end"
        >
          <div className="relative w-80 h-80 md:w-[28rem] md:h-[28rem] rounded-full p-1 bg-gradient-to-tr from-pink-500 via-purple-500 to-yellow-400 shadow-2xl">
            <img
              src={heroImg}
              alt="Hero"
              className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;





