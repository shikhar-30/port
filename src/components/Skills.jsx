import { motion } from 'framer-motion';
import { Code2, Layers, Wrench, Users } from 'lucide-react';

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 className="text-primary" size={24} />,
    skills: ["C++", "Python", "Java", "JavaScript", "C", "PHP"],
    color: "from-blue-500/20 to-cyan-500/20",
    border: "group-hover:border-blue-500/50"
  },
  {
    title: "Frameworks & Web",
    icon: <Layers className="text-secondary" size={24} />,
    skills: ["React", "Node.js", "Spring Boot", "HTML", "CSS", "Tailwind"],
    color: "from-purple-500/20 to-pink-500/20",
    border: "group-hover:border-purple-500/50"
  },
  {
    title: "Tools & Tech",
    icon: <Wrench className="text-green-400" size={24} />,
    skills: ["MySQL", "MongoDB", "REST APIs", "Linux", "Docker", "Figma"],
    color: "from-green-500/20 to-emerald-500/20",
    border: "group-hover:border-green-500/50"
  },
  {
    title: "Soft Skills",
    icon: <Users className="text-orange-400" size={24} />,
    skills: ["Problem-solving", "Teamwork", "Adaptability", "Project Management"],
    color: "from-orange-500/20 to-yellow-500/20",
    border: "group-hover:border-orange-500/50"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-primary">Skills</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and technologies I work with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 bg-surface rounded-2xl border border-white/5 relative overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${category.border}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-background rounded-lg border border-white/5">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span 
                      key={skill}
                      className="px-3 py-1.5 bg-background/80 border border-white/5 rounded-full text-sm font-medium text-gray-300 group-hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
