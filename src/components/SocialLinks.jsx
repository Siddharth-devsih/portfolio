import React from "react";
import { Github, Linkedin } from "lucide-react";

// This component renders your social media icons
// You can add more here, like Mail, etc.
const SocialLinks = ({ className }) => {
  const links = [
    {
      name: "GitHub",
      url: "https://github.com/siddharth9125",
      icon: <Github size={20} />,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/siddharth-chauhan-1765852a0-/",
      icon: <Linkedin size={20} />,
    },
  ];

  return (
    <div className={`flex gap-4 ${className}`}>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target='_blank'
          rel='noopener noreferrer'
          title={link.name}
          className='text-brand-secondary hover:text-brand-primary transition-colors duration-300'
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
