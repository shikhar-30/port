import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In <span className="text-primary">Touch</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted max-w-2xl mx-auto">
            Have a question or want to work together? Feel free to reach out using the form below or through my contact information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-surface p-8 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-primary/30 transition-all shadow-lg">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:bg-primary/20 transition-colors"></div>
              
              <h3 className="text-2xl font-bold mb-6">Contact Info</h3>
              
              <div className="space-y-6">
                <a href="mailto:prachishukl142001@gmail.com" className="flex items-start gap-4 text-muted hover:text-white transition-colors group/item">
                  <div className="p-3 bg-surface border border-white/10 rounded-lg group-hover/item:border-primary/50 group-hover/item:text-primary transition-colors shadow-md">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white mb-1">Email</p>
                    <p className="break-all">prachishukl142001@gmail.com</p>
                  </div>
                </a>
                
                <a href="tel:+919984714324" className="flex items-start gap-4 text-muted hover:text-white transition-colors group/item">
                  <div className="p-3 bg-surface border border-white/10 rounded-lg group-hover/item:border-secondary/50 group-hover/item:text-secondary transition-colors shadow-md">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white mb-1">Phone</p>
                    <p>+91-9984714324</p>
                  </div>
                </a>
                
                <div className="flex items-start gap-4 text-muted group/item cursor-default">
                  <div className="p-3 bg-surface border border-white/10 rounded-lg group-hover/item:border-green-400/50 group-hover/item:text-green-400 transition-colors shadow-md">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white mb-1">Location</p>
                    <p>India</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-surface p-8 md:p-10 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden">
              {/* Decorative blob */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/10 rounded-full blur-[50px] pointer-events-none"></div>
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-[50px] pointer-events-none"></div>
              
              <h3 className="text-2xl font-bold mb-6 text-white relative z-10">Send a Message</h3>
              
              <div className="space-y-6 relative z-10">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all shadow-inner text-white"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all shadow-inner text-white"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-background/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all shadow-inner text-white resize-none"
                    placeholder="Hi Shikhar, I'd like to talk about..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:-translate-y-1 ${
                    isSuccess ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-primary hover:bg-primary/90 text-white'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">Sending... <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div></span>
                  ) : isSuccess ? (
                    'Message Sent Successfully!'
                  ) : (
                    <>Send Message <Send size={18} /></>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
