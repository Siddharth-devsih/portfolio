
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import SocialLinks from './SocialLinks'

const NavLinks = ({ onClick }) => {
  const routes = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <>
      {routes.map((route) => (
        <NavLink
          key={route.name}
          to={route.path}
          onClick={onClick}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
              isActive
                ? 'bg-brand-card text-brand-primary'
                : 'text-brand-secondary hover:text-brand-light'
            }`
          }
        >
          {route.name}
        </NavLink>
      ))}
    </>
  )
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-brand-dark/80 backdrop-blur-sm sticky top-0 z-50 border-b border-brand-card">
      <div className="container-lg">
        <div className="flex items-center justify-between h-20 px-6 lg:px-0">
          
          {/* Logo / Name */}
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-xl font-bold text-brand-light hover:text-brand-primary transition-colors">
              Siddharth C.
            </NavLink>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLinks />
            <div className="pl-4">
              <SocialLinks />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-secondary hover:text-brand-light focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-brand-card">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
            <NavLinks onClick={() => setIsOpen(false)} />
            <div className="pt-4 pl-3">
              <SocialLinks />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
