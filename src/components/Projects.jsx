import { motion } from 'framer-motion';
import { ExternalLink, Folder } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "Skill India App",
    date: "April 2025",
    description: "An interactive application featuring a seamless survey UI and secure JWT authentication. Developed a robust backend with an integrated analytics dashboard for comprehensive data insights.",
    tech: ["HTML", "CSS", "Tailwind", "JavaScript", "PHP", "JWT"],
    github: "https://github.com/shikhar-30/skill-india-app",
    demo: "#"
  },
  {
    title: "MediCare Plus",
    date: "2025",
    description: "A comprehensive Hospital Management System designed to streamline patient records, appointments, and hospital workflows. Features a clean UI with secure data handling and an intuitive dashboard for healthcare staff.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/shikhar-30/MediCare-Plus-Hospital-Management-System",
    demo: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted max-w-2xl mx-auto">
            A showcase of my recent academic and personal projects, demonstrating my ability to build both scalable frontends and solid backend architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-surface rounded-2xl border border-white/10 p-8 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  <Folder size={28} />
                </div>
                <div className="flex gap-4">
                  <a href={project.github} className="text-muted hover:text-white transition-colors" aria-label="GitHub Repository">
                    <FaGithub size={22} />
                  </a>
                  <a href={project.demo} className="text-muted hover:text-primary transition-colors" aria-label="Live Demo">
                    <ExternalLink size={22} />
                  </a>
                </div>
              </div>
              
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-sm text-secondary font-mono mt-1">{project.date}</p>
              </div>
              
              <p className="text-muted mb-8 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map(tech => (
                  <span 
                    key={tech} 
                    className="text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
