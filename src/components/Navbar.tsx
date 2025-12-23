import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import logo from '@/assets/logo.svg';

const Navbar = () => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <header className="w-full bg-[#FFFAF2] px-10 py-6 max-md:px-5">
      <nav className="flex items-center justify-between max-w-[1400px] mx-auto">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            className="h-10 object-contain"
            alt="OptiSkin Logo"
          />
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10">
          {/* Services Dropdown */}
          <div className="relative">
            <button 
              className="flex items-center gap-1 text-[#503b23] text-base font-normal hover:opacity-70 transition-opacity"
              onClick={() => setServicesOpen(!servicesOpen)}
              onBlur={() => setTimeout(() => setServicesOpen(false), 150)}
            >
              Services
              <ChevronDown className="w-4 h-4" />
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 z-50">
                <a href="#services" className="block px-4 py-2 text-[#503b23] hover:bg-[#FFFAF2]">Clinical Trials</a>
              </div>
            )}
          </div>

          {/* Discover Dropdown */}
          <div className="relative">
            <button 
              className="flex items-center gap-1 text-[#503b23] text-base font-normal hover:opacity-70 transition-opacity"
              onClick={() => setDiscoverOpen(!discoverOpen)}
              onBlur={() => setTimeout(() => setDiscoverOpen(false), 150)}
            >
              Discover
              <ChevronDown className="w-4 h-4" />
            </button>
            {discoverOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 z-50">
                <a href="#services" className="block px-4 py-2 text-[#503b23] hover:bg-[#FFFAF2]">Our Services</a>
                <a href="#team" className="block px-4 py-2 text-[#503b23] hover:bg-[#FFFAF2]">Our Team</a>
              </div>
            )}
          </div>

          {/* About Dropdown */}
          <div className="relative">
            <button 
              className="flex items-center gap-1 text-[#503b23] text-base font-normal hover:opacity-70 transition-opacity"
              onClick={() => setAboutOpen(!aboutOpen)}
              onBlur={() => setTimeout(() => setAboutOpen(false), 150)}
            >
              About
              <ChevronDown className="w-4 h-4" />
            </button>
            {aboutOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 z-50">
                <a href="#about" className="block px-4 py-2 text-[#503b23] hover:bg-[#FFFAF2]">About Us</a>
                <a href="#team" className="block px-4 py-2 text-[#503b23] hover:bg-[#FFFAF2]">About Our Team</a>
              </div>
            )}
          </div>

          <a href="#blog" className="text-[#503b23] text-base font-normal hover:opacity-70 transition-opacity">
            Blog
          </a>

          <a href="#contact" className="text-[#503b23] text-base font-normal hover:opacity-70 transition-opacity">
            Contact Us
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <button className="border border-[#503B23] bg-transparent text-[#503b23] px-8 py-2.5 rounded-full text-base font-medium hover:bg-[#503B23] hover:text-white transition-colors">
            Book an Appointment
          </button>
          <button className="border border-[#503B23] bg-[#503B23] text-white px-8 py-2.5 rounded-full text-base font-medium hover:bg-transparent hover:text-[#503b23] transition-colors">
            Online Payment
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
