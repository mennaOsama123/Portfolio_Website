// src/pages/Contact.jsx
import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="pt-32 md:pt-40 pb-20 min-h-screen bg-[#f3e8ff] text-gray-900">
      <div className="container mx-auto px-6 md:px-12 text-center">
        {/* العنوان */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-8"
        >
          Contact Me
        </motion.h1>

        {/* النص */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg mb-6"
        >
          Feel free to reach out for collaborations or just a friendly hello 👋
        </motion.p>

        {/* الفورم */}
        <motion.form
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="max-w-lg mx-auto flex flex-col gap-4"
        >
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="text"
            placeholder="Your Name"
            className="px-4 py-3 border rounded-lg "
          />
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="email"
            placeholder="Your Email"
            className="px-4 py-3 border rounded-lg"
          />
          <motion.textarea
            whileFocus={{ scale: 1.02 }}
            placeholder="Your Message"
            rows="5"
            className="px-4 py-3 border rounded-lg"
          ></motion.textarea>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;

