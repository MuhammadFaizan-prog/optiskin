import React from 'react';
import logo from '@/assets/logo.svg';

const Footer = () => {
  return (
    <footer className="w-full bg-[#5b6a55]">
      {/* Main Footer Content */}
      <div className="px-10 py-12 max-md:px-5">
        <div className="flex items-start justify-between gap-10 max-md:flex-col">
          {/* Logo and Description */}
          <div className="max-w-[400px]">
            <div className="flex items-center mb-4">
              <img
                src={logo}
                className="h-8 object-contain brightness-0 invert"
                alt="OptiSkin Logo"
              />
            </div>
            <p className="text-white/70 text-sm leading-6">
              1150 Fifth Ave, Suite 1A
              <br />
              New York, NY 10128
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-2">
            <h3 className="text-white text-base font-normal mb-2">Contact</h3>
            <p className="text-white/70 text-sm">Phone: 212-828-3120</p>
            <p className="text-white/70 text-sm">Email: info@optiskinmedical.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/20 my-10" />

        {/* Copyright and Links */}
        <div className="flex items-center justify-between max-md:flex-col max-md:gap-4">
          <p className="text-white/60 text-sm">
            © 2025 OptiSkin. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/70 text-sm hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-white/40">|</span>
            <a href="#" className="text-white/70 text-sm hover:text-white transition-colors">Terms of Use</a>
            <span className="text-white/40">|</span>
            <a href="#" className="text-white/70 text-sm hover:text-white transition-colors">HIPAA Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
