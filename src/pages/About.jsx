// src/pages/About.jsx
import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/heroImg.jpeg"; // صورة شخصية

const skills = [
  "React.js",
  "Tailwind CSS",
  "JavaScript",
  "Redux",
  "HTML5",
  "CSS3",
  "Git & GitHub",
];

const About = () => {
  return (
    <section className="pt-32 md:pt-40 pb-20 bg-[#f3e8ff] min-h-screen">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
        
        {/* الصورة */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-1 bg-gradient-to-tr from-pink-500 via-purple-500 to-yellow-400 shadow-2xl">
            <img
              src={profileImg}
              alt="Menna Osama"
              className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
            />
          </div>
        </motion.div>

        {/* النص */}
        <div className="flex-1 text-center md:text-left">
          <motion.h2
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            About <span className="text-pink-500">Me</span>
          </motion.h2>

          <motion.p
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-gray-700 max-w-xl mx-auto md:mx-0 mb-8"
          >
            I'm <span className="font-semibold text-pink-500">Menna Osama</span>, 
            a passionate Frontend Developer specialized in building 
            modern, responsive, and creative web applications using 
            <span className="font-semibold"> React.js</span> & 
            <span className="font-semibold"> Tailwind CSS</span>. 
            I love turning ideas into beautiful digital experiences 🚀.
          </motion.p>

          {/* Skills */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="px-4 py-2 bg-pink-100 text-pink-600 rounded-full shadow hover:bg-pink-200 transition cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

