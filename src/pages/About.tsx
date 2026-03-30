import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, Trophy, Heart, Dumbbell, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter"
          >
            ABOUT <span className="text-primary italic neon-glow">MUSCLE FIT</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed"
          >
            Founded in 2010, Muscle Fit has grown from a small local gym to a premier fitness destination. 
            Our mission is to empower individuals to reach their peak physical and mental potential.
          </motion.p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Target className="w-32 h-32" />
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight mb-6 flex items-center">
              <Target className="w-8 h-8 text-primary mr-4" />
              Our Mission
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              To provide a world-class fitness environment that inspires and supports our members 
              in achieving their health goals through expert coaching, innovative programs, and 
              a relentless commitment to excellence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Trophy className="w-32 h-32" />
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight mb-6 flex items-center">
              <Trophy className="w-8 h-8 text-primary mr-4" />
              Our Vision
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              To be the global leader in fitness transformation, recognized for our community-driven 
              approach and our ability to help people build not just better bodies, but better lives.
            </p>
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black uppercase tracking-tight mb-4">Why Choose Us?</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-16" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Users />, title: "Community", desc: "A supportive environment of like-minded individuals." },
              { icon: <Dumbbell />, title: "Equipment", desc: "The latest machines and free weights available 24/7." },
              { icon: <Heart />, title: "Health First", desc: "Programs focused on longevity and overall well-being." },
              { icon: <ShieldCheck />, title: "Safety", desc: "Certified trainers and clean, safe facilities." }
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
