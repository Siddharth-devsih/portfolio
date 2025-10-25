import React from "react";
import PageTransition from "../components/PageTransition";
import { Award, BookOpen, Brain, Target } from "lucide-react";

const About = () => {
  return (
    <PageTransition>
      <div className='section-padding container-lg'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-12 items-center'>
          {/* Left Column - Image Placeholder */}
          <div className='lg:col-span-1 flex justify-center animate-fade-in-up'>
            <div className='w-64 h-64 lg:w-80 lg:h-80 bg-brand-card rounded-full flex items-center justify-center'>
              <img
                src='https://placehold.co/320x320/1F2937/22D3EE?text=Siddharth+C.&font=inter'
                alt='Siddharth Kumar Chauhan'
                className='w-full h-full rounded-full object-cover'
              />
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div
            className='lg:col-span-2 animate-fade-in-up'
            style={{ animationDelay: "0.2s" }}
          >
            <span className='text-brand-primary font-medium'>ABOUT ME</span>
            <h2 className='mt-4'>
              Motivated. Detail-Oriented. Always Learning.
            </h2>
            <p className='mt-6 text-lg'>
              I'm a Third-year B.Tech in Information Technology student at
              Galgotias College of Engineering and Technology (Expected
              Graduation: 2027).
            </p>
            <p className='mt-4'>
              My objective is to apply my hands-on experience in web development
              and problem-solving to real-world challenges. I thrive in
              fast-paced environments where I can contribute to meaningful
              projects and continuously expand my technical skill set.
            </p>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-10'>
              <InfoCard
                icon={<Brain size={24} className='text-brand-primary' />}
                title='Problem Solver'
                text='Solved 200+ problems on LeetCode, CodeForces, and HackerRank, honing my algorithmic and data structure skills.'
              />
              <InfoCard
                icon={<BookOpen size={24} className='text-brand-primary' />}
                title='Relevant Coursework'
                text='Programming & Data Structures, Data Analytics and Visualization using R and Tableau.'
              />
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

const InfoCard = ({ icon, title, text }) => (
  <div className='bg-brand-card p-6 rounded-lg flex gap-4'>
    <div className='flex-shrink-0'>{icon}</div>
    <div>
      <h4 className='text-brand-light font-semibold'>{title}</h4>
      <p className='mt-1 text-sm'>{text}</p>
    </div>
  </div>
);

export default About;
