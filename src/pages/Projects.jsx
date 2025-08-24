// src/pages/Projects.jsx
import React from "react";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import Portfolio from "../assets/Portfolio.png";
import LearnGauge from "../assets/LearnGauge.png";
import Counter from "../assets/Counter.png";
import TODO from "../assets/TODO.png";
const projects = [
  { 
    title: "Portfolio Website", 
    desc: "A modern personal portfolio built with React.js & Tailwind CSS.", 
    img:Portfolio, 
    link: "https://github.com/mennaOsama123/Portfolio_Website"
  },
  { 
    title: "LearnGauge", 
    desc: "AI-powered e-learning platform with interactive quizzes, facial expression feedback, and smart study assistance.", 
    img: LearnGauge, 
    link: "https://github.com/mennaOsama123/LearnGauge_Project"
  },
  { 
    title: "Redux Counter App", 
    desc: "A simple counter app built using React, Redux, and Tailwind CSS.", 
    img: Counter, 
    link: "https://github.com/mennaOsama123/redux-counter-app"
  },
  { 
    title: "TODO App", 
    desc: "Todo app built with React & Tailwind to organize your tasks effortlessly.", 
    img: TODO, 
    link: "https://github.com/mennaOsama123/TODO"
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

