import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"; 

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-400 text-white py-12 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        
        {/* About / Logo */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-3xl font-extrabold tracking-wide mb-2">MennaDev</h2>
          <p className="text-gray-100 text-sm max-w-xs">
            Crafting beautiful and responsive web experiences with passion and creativity.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 text-2xl">
          <a
            href="https://github.com/mennaOsama123"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition-transform transform hover:scale-125"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/menna-osama-899263307/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-300 transition-transform transform hover:scale-125"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:mennaosama1237890@gmail.com" 
            className="hover:text-green-300 transition-transform transform hover:scale-125"
          >
            <FaEnvelope />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-200 text-sm text-center md:text-right">
          &copy; {year} <span className="font-semibold">Menna Osama</span>. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;






