import { motion } from 'framer-motion';
import { Mail, FileText, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] -z-10 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block px-4 py-1.5 mb-6 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm"
            >
              <span className="text-sm font-medium text-muted">👋 Welcome to my portfolio</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:300%_auto] animate-gradient">
                Shikhar Shukla
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted mb-8 max-w-2xl mx-auto md:mx-0">
              A passionate <span className="text-white font-medium">Computer Science Engineering</span> student learning to build elegant and performant web applications.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-12">
              <a 
                href="#projects" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary hover:bg-primary/90 text-white font-medium flex items-center justify-center gap-2 transition-all hover:gap-3 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
              >
                View My Work <ArrowRight size={18} />
              </a>
              <a 
                href="./resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                download
                aria-label="Download resume"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-surface border border-white/10 hover:border-white/20 hover:bg-white/5 text-white font-medium flex items-center justify-center gap-2 transition-all"
              >
                Download Resume <FileText size={18} />
              </a>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-6">
              <a href="https://github.com/shikharshukla" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-surface border border-white/10 hover:border-primary/50 text-muted hover:text-white transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:-translate-y-1">
                <FaGithub size={22} />
              </a>
              <a href="https://linkedin.com/in/shikhar-shukla3008" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-surface border border-white/10 hover:border-primary/50 text-muted hover:text-white transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:-translate-y-1">
                <FaLinkedin size={22} />
              </a>
              <a href="mailto:prachishukl142001@gmail.com" className="p-3 rounded-full bg-surface border border-white/10 hover:border-primary/50 text-muted hover:text-white transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:-translate-y-1">
                <Mail size={22} />
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 hidden md:flex justify-center relative"
          >
            <div className="w-80 h-80 md:w-96 md:h-96 rounded-full border border-white/10 flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-spin-slow"></div>
              <div className="absolute inset-4 rounded-full border border-secondary/30 animate-spin-reverse-slow"></div>
              
              <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-primary to-secondary opacity-20 blur-xl absolute"></div>
              <img src="/profile-pic.jpg" alt="Shikhar Shukla" className="w-56 h-56 md:w-64 md:h-64 rounded-full object-cover relative z-10 filter drop-shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-transform hover:scale-105 duration-300 pointer-events-none" />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
