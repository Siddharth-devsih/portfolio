import React from "react";
import PageTransition from "../components/PageTransition";
import { ExternalLink, Github } from "lucide-react";

// From your resume
const projects = [
  {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce platform with product listings, shopping cart, and secure payment integration. Built to practice and showcase end-to-end web development.",
    tags: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT"],
    imageUrl:
      "https://placehold.co/600x400/1F2937/22D3EE?text=E-commerce+Project&font=inter",
    githubUrl: "https://github.com/siddharth9125", // Update with specific repo
    liveUrl: null, // Add live URL if you have one
  },
  {
    title: "Movie Slider for Theater Release",
    description:
      "A visually appealing and smooth movie slider for in-theater releases, developed using the Swiper.js library to create an engaging UI for users.",
    tags: ["JavaScript", "HTML", "CSS", "Swiper.js"],
    imageUrl:
      "https://placehold.co/600x400/1F2937/22D3EE?text=Movie+Slider&font=inter",
    githubUrl: "https://github.com/siddharth9125", // Update with specific repo
    liveUrl: null,
  },
  {
    title: "Data Analytics Project",
    description:
      "A (future) project utilizing R and Tableau to analyze and visualize complex datasets, based on my coursework in Data Analytics.",
    tags: ["R", "Tableau", "Data Visualization"],
    imageUrl:
      "https://placehold.co/600x400/1F2937/22D3EE?text=Coming+Soon&font=inter",
    githubUrl: null,
    liveUrl: null,
  },
];

const Projects = () => {
  return (
    <PageTransition>
      <div className='section-padding container-lg'>
        <div className='text-center max-w-3xl mx-auto'>
          <span className='text-brand-primary font-medium'>MY WORK</span>
          <h2 className='mt-4'>Featured Projects</h2>
          <p className='mt-6 text-lg'>
            Here are some of the projects I've built to apply my skills. I'm
            always working on something new.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 mt-16'>
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

const ProjectCard = ({ project, index }) => {
  return (
    <div
      className='bg-brand-card rounded-xl overflow-hidden shadow-lg flex flex-col animate-fade-in-up'
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <img
        src={project.imageUrl}
        alt={project.title}
        className='w-full h-56 object-cover'
      />

      <div className='p-8 flex flex-col flex-grow'>
        <h3 className='text-2xl'>{project.title}</h3>
        <p className='mt-4 text-sm flex-grow'>{project.description}</p>

        <div className='flex flex-wrap gap-2 mt-6'>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className='px-3 py-1 text-xs font-medium bg-brand-dark text-brand-primary rounded-full'
            >
              {tag}
            </span>
          ))}
        </div>

        <div className='flex items-center gap-4 mt-8 pt-6 border-t border-brand-dark'>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center gap-2 text-brand-secondary hover:text-brand-primary transition-colors'
            >
              <Github size={18} /> Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center gap-2 text-brand-secondary hover:text-brand-primary transition-colors'
            >
              <ExternalLink size={18} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;
