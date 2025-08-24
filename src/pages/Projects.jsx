// src/pages/Projects.jsx
import React from "react";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";

const projects = [
  { 
    title: "Portfolio Website", 
    desc: "A modern personal portfolio built with React.js & Tailwind CSS.", 
    img: "https://raw.githubusercontent.com/USERNAME/REPO/main/preview.png", 
    link: "https://github.com/USERNAME/portfolio"
  },
  { 
    title: "E-commerce Store", 
    desc: "Full-featured e-commerce app with cart, checkout, and payment gateway.", 
    img: "https://raw.githubusercontent.com/USERNAME/REPO/main/preview.png", 
    link: "https://github.com/USERNAME/ecommerce-app"
  },
  { 
    title: "Weather App", 
    desc: "React app fetching real-time weather data from OpenWeather API.", 
    img: "https://raw.githubusercontent.com/USERNAME/REPO/main/preview.png", 
    link: "https://github.com/USERNAME/weather-app"
  },
  { 
    title: "Chat Application", 
    desc: "Real-time chat app built with React and Firebase.", 
    img: "https://raw.githubusercontent.com/USERNAME/REPO/main/preview.png", 
    link: "https://github.com/USERNAME/chat-app"
  },
];

const Projects = () => {
  return (
    <section className="pt-32 md:pt-40 pb-20 bg-[#f3e8ff] min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle title="Projects" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

