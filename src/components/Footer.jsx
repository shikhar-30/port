import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <a href="#" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Shikhar Shukla
            </a>
            <p className="text-muted mt-2 text-sm text-center md:text-left">
              B.Tech CS Student @ LPU
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://github.com/shikharshukla" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white hover:scale-110 transition-all duration-300">
              <span className="sr-only">GitHub</span>
              <FaGithub className="h-6 w-6" />
            </a>
            <a href="https://linkedin.com/in/shikhar-shukla3008" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary hover:scale-110 transition-all duration-300">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin className="h-6 w-6" />
            </a>
            <a href="mailto:prachishukl142001@gmail.com" className="text-muted hover:text-secondary hover:scale-110 transition-all duration-300">
              <span className="sr-only">Email</span>
              <Mail className="h-6 w-6" />
            </a>
            <a href="tel:+919984714324" className="text-muted hover:text-green-400 hover:scale-110 transition-all duration-300">
              <span className="sr-only">Phone</span>
              <Phone className="h-6 w-6" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-muted">
          <p>&copy; {currentYear} Shikhar Shukla. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
