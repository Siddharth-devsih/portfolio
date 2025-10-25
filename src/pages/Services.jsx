import React from "react";
import PageTransition from "../components/PageTransition";
import { Code, Database, Smartphone, Layers } from "lucide-react";

// Based on your resume skills
const services = [
  {
    icon: <Code size={32} />,
    title: "Frontend Development",
    description:
      "Building modern, responsive, and engaging user interfaces using React.js, Redux for state management, and Tailwind CSS for styling.",
  },
  {
    icon: <Database size={32} />,
    title: "Backend Development",
    description:
      "Developing robust server-side applications, RESTful APIs, and managing databases with Node.js, Express.js, and MongoDB.",
  },
  {
    icon: <Layers size={32} />,
    title: "Full-Stack Applications",
    description:
      "From concept to deployment, I create complete web applications by integrating a React frontend with a Node.js backend.",
  },
  {
    icon: <Smartphone size={32} />,
    title: "API Development & Integration",
    description:
      "Designing and implementing secure and efficient APIs using JWT for authentication. Proficient with testing tools like Postman.",
  },
];

const Services = () => {
  return (
    <PageTransition>
      <div className='section-padding container-lg'>
        <div className='text-center max-w-3xl mx-auto'>
          <span className='text-brand-primary font-medium'>WHAT I DO</span>
          <h2 className='mt-4'>My Services</h2>
          <p className='mt-6 text-lg'>
            I leverage my skills in modern web technologies to provide
            high-value services, turning complex problems into elegant
            solutions.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16'>
          {services.map((service, index) => (
            <div
              key={service.title}
              className='bg-brand-card p-8 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300 animate-fade-in-up'
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className='w-12 h-12 flex items-center justify-center rounded-full bg-brand-dark text-brand-primary'>
                {service.icon}
              </div>
              <h3 className='mt-6 font-semibold'>{service.title}</h3>
              <p className='mt-2 text-sm'>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Services;
