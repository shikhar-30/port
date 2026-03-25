import { motion } from 'framer-motion';
import { BookOpenCheck, Award, GraduationCap } from 'lucide-react';

const trainings = [
  {
    title: "DSA & OOP",
    institution: "Lovely Professional University",
    date: "2025",
    description: "Intensive training covering core data structures such as linked lists, stacks, queues, and graphs. Also mastered essential algorithms including various sorting and searching techniques with a focus on Object-Oriented Principles.",
    icon: <GraduationCap size={24} className="text-primary" />
  }
];

const certifications = [
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    image: "/nptel.jpg",
    icon: <Award size={20} className="text-secondary" />
  },
  {
    title: "Computer Networks",
    issuer: "Google Coursera",
    image: "/bits.jpg",
    icon: <Award size={20} className="text-green-400" />
  },
  {
    title: "Hardware & OS",
    issuer: "IBM",
    image: "/ibm.jpg",
    icon: <Award size={20} className="text-orange-400" />
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Training & <span className="text-primary">Certifications</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted max-w-2xl mx-auto">
            Continuous learning is the key to growth. Here are some of my recent professional trainings and certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <BookOpenCheck className="text-primary" size={28} />
              <h3 className="text-2xl font-bold">Training</h3>
            </div>
            
            <div className="space-y-8">
              {trainings.map((item, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-primary/30 group">
                  <div className="absolute w-10 h-10 bg-surface border border-primary/50 rounded-full -left-[21px] flex items-center justify-center top-0 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    {item.icon}
                  </div>
                  <div className="bg-surface p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors ml-4 shadow-lg">
                    <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-primary text-sm font-medium mb-2">{item.institution} | {item.date}</p>
                    <p className="text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Award className="text-secondary" size={28} />
              <h3 className="text-2xl font-bold">Certifications</h3>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {certifications.map((cert, index) => (
                <motion.a
                  key={index}
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  className="bg-surface p-5 rounded-xl border border-white/10 hover:border-secondary/50 flex items-center gap-4 transition-all shadow-md hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] cursor-pointer group"
                >
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    {cert.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-white">{cert.title}</h4>
                    <p className="text-muted text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary/60"></span>
                      Issued by {cert.issuer}
                    </p>
                  </div>
                  <span className="text-xs text-secondary opacity-0 group-hover:opacity-100 transition-opacity font-medium">View Certificate →</span>
                </motion.a>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-white/10 text-center"
            >
              <h4 className="text-white font-medium mb-2">Always Learning</h4>
              <p className="text-sm text-muted">Currently pursuing advanced topics in system design and highly scalable architectures to further expand my technical horizon.</p>
            </motion.div>
            
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
