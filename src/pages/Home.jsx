import React from 'react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import { ArrowRight, Code, Database, Layers, Brain } from 'lucide-react'

// Using skills from your resume
const skills = [
  { name: 'React.js', icon: <Code size={20} /> },
  { name: 'Node.js', icon: <Code size={20} /> },
  { name: 'Express.js', icon: <Code size={20} /> },
  { name: 'MongoDB', icon: <Database size={20} /> },
  { name: 'Redux', icon: <Layers size={20} /> },
  { name: 'Problem Solving', icon: <Brain size={20} /> },
];

const Home = () => {
  return (
    <PageTransition>
      {/* Hero Section */}
      <div className="section-padding bg-brand-dark text-center">
        <div className="container-lg flex flex-col items-center" style={{ minHeight: 'calc(100vh - 80px)' }}> {/* 80px is navbar height */}
          <div className="my-auto animate-fade-in-up">
            <span className="text-brand-primary font-medium">Siddharth Kumar Chauhan</span>
            <h1 className="mt-4 !text-5xl md:!text-7xl font-black tracking-tight">
              Full-Stack Developer
            </h1>
            <h1 className="!text-5xl md:!text-7xl font-black tracking-tight text-brand-primary">
              & Problem Solver
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-brand-secondary">
              A motivated B.Tech IT student specializing in building complete web applications and skilled in algorithmic problem-solving.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 font-medium text-brand-dark bg-brand-primary rounded-lg shadow-lg hover:bg-opacity-90 transition-all"
              >
                View My Projects
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 font-medium text-brand-light bg-brand-card rounded-lg hover:bg-opacity-80 transition-all"
              >
                Get In Touch <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Summary */}
      <div className="section-padding border-y border-brand-card">
        <div className="container-lg text-center">
          <h3 className="text-3xl font-bold text-center">My Core Technologies</h3>
          <p className="mt-4 max-w-2xl mx-auto">
            I work with a modern tech stack to build high-performance web applications from the ground up.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
            {skills.map((skill) => (
              <div key={skill.name} className="flex flex-col items-center gap-3 p-6 bg-brand-card rounded-xl">
                <span className="text-brand-primary">{skill.icon}</span>
                <span className="text-brand-light font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}

export default Home
