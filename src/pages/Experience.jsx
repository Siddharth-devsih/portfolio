import React from "react";
import PageTransition from "../components/PageTransition";
import { GraduationCap, Brain, Code } from "lucide-react";

// This page is structured as a timeline of your learning and achievements
const timeline = [
  {
    icon: <GraduationCap />,
    date: "2023 - 2027 (Expected)",
    title: "B.Tech in Information Technology",
    subtitle: "Galgotias College of Engineering and Technology, Greater Noida",
    description:
      "Focusing on core CS concepts, including Data Structures, Algorithms, and Data Analytics.",
  },
  {
    icon: <Brain />,
    date: "2023 - Present",
    title: "Algorithmic Problem Solving",
    subtitle: "LeetCode, CodeForces, HackerRank",
    description:
      "Actively sharpening my problem-solving abilities by solving over 200+ problems across various platforms. This has strengthened my foundation in data structures and efficient algorithm design.",
  },
  {
    icon: <Code />,
    date: "2024",
    title: "Full-Stack E-commerce Project",
    subtitle: "Personal Project",
    description:
      "Developed a complete e-commerce platform using React for the frontend and Node.js/MongoDB for the backend, implementing features like product listings, shopping cart, and secure integration.",
  },
];

const Experience = () => {
  return (
    <PageTransition>
      <div className='section-padding container-lg'>
        <div className='text-center max-w-3xl mx-auto'>
          <span className='text-brand-primary font-medium'>MY JOURNEY</span>
          <h2 className='mt-4'>Education & Experience</h2>
          <p className='mt-6 text-lg'>
            My academic journey and hands-on project experience have provided me
            with a strong foundation in software development.
          </p>
        </div>

        {/* Timeline */}
        <div className='mt-16 max-w-3xl mx-auto'>
          <div className='relative space-y-12'>
            {/* Vertical Line */}
            <div className='absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-card -translate-x-1/2'></div>

            {timeline.map((item, index) => (
              <div
                key={index}
                className='relative flex items-start gap-6 animate-fade-in-up'
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Icon & Connector */}
                <div className='relative z-10 flex-shrink-0 md:self-center md:absolute md:left-1/2 md:-translate-x-1/2'>
                  <div className='w-12 h-12 rounded-full bg-brand-primary text-brand-dark flex items-center justify-center'>
                    {item.icon}
                  </div>
                </div>

                {/* Content Card */}
                <div
                  className={`w-full p-6 bg-brand-card rounded-lg ${
                    index % 2 === 0
                      ? "md:ml-[55%]"
                      : "md:mr-[55%] md:text-right"
                  }`}
                >
                  <span className='text-sm text-brand-primary font-medium'>
                    {item.date}
                  </span>
                  <h3 className='mt-2 text-xl'>{item.title}</h3>
                  <h4 className='mt-1 text-md text-brand-secondary font-medium'>
                    {item.subtitle}
                  </h4>
                  <p className='mt-3 text-sm'>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Experience;
