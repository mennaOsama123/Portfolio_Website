// src/pages/Contact.jsx
import React from "react";
import { motion } from "framer-motion";

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
  };

  return (
    <section className="pt-32 md:pt-40 pb-20 min-h-screen bg-[#f3e8ff] text-gray-900">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <h1 className="text-4xl font-bold mb-8">Contact Me</h1>
        <p className="text-lg mb-6">
          Feel free to reach out for collaborations or just a friendly hello 👋
        </p>
        <motion.form 
          onSubmit={handleSubmit} 
          className="max-w-lg mx-auto flex flex-col gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 "
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 "
            required
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 "
            required
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition cursor-pointer"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;


