import { motion } from 'framer-motion';
import { BookOpen, Award, Terminal } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-primary">Me</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-4">Who am I?</h3>
            <p className="text-muted mb-6 text-lg leading-relaxed">
              I'm Shikhar Shukla, a B.Tech Computer Science and Engineering student at Lovely Professional University. I focus on full-stack web development, data structures, and creating intuitive user experiences.
            </p>
            <p className="text-muted mb-6 text-lg leading-relaxed">
              My journey started with a strong foundation in logic and problem solving, which led me to earn a 3-Star rating in C++ on HackerRank. Now, I'm building real-world applications using modern frontend and backend technologies.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 bg-surface rounded-xl border border-white/5 shadow-lg hover:border-primary/30 transition-colors">
                <BookOpen className="text-primary mb-2" size={24} />
                <h4 className="font-bold text-white mb-1">Education</h4>
                <p className="text-sm text-muted">B.Tech CSE (LPU)</p>
              </div>
              <div className="p-4 bg-surface rounded-xl border border-white/5 shadow-lg hover:border-secondary/30 transition-colors">
                <Award className="text-secondary mb-2" size={24} />
                <h4 className="font-bold text-white mb-1">Achievements</h4>
                <p className="text-sm text-muted">3★ C++ HackerRank</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-surface p-8 rounded-2xl border border-white/10 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
            <div className="flex items-center gap-2 mb-6 text-muted">
              <Terminal size={20} />
              <span className="font-mono text-sm">academic_timeline.sh</span>
            </div>
            
            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-primary/30">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7.5px] top-1"></div>
                <h4 className="text-white font-bold text-lg">B.Tech in CSE</h4>
                <p className="text-sm text-primary mb-1">Aug 2023 - Present</p>
                <p className="text-muted text-sm">Lovely Professional University | CGPA: 6.85</p>
              </div>
              
              <div className="relative pl-6 border-l-2 border-secondary/30">
                <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[7.5px] top-1"></div>
                <h4 className="text-white font-bold text-lg">Intermediate</h4>
                <p className="text-sm text-secondary mb-1">Passed with 86.5%</p>
                <p className="text-muted text-sm">St. Xavier's Public School</p>
              </div>
              
              <div className="relative pl-6 border-l-2 border-transparent">
                <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[7.5px] top-1"></div>
                <h4 className="text-white font-bold text-lg">Matriculation</h4>
                <p className="text-sm text-muted mb-1">Passed with 93.5%</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
