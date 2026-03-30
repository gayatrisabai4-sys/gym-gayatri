import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Play, Quote as QuoteIcon, CheckCircle2, Users, Trophy, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase';

const Home = () => {
  const [quotes, setQuotes] = useState<any[]>([]);
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const fetchQuotes = async () => {
      const q = query(collection(db, 'quotes'), limit(5));
      const querySnapshot = await getDocs(q);
      const quotesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      if (quotesData.length > 0) {
        setQuotes(quotesData);
      } else {
        // Fallback quotes
        setQuotes([
          { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
          { text: "Success starts with self-discipline.", author: "Unknown" },
          { text: "Your body can stand almost anything. It's your mind that you have to convince.", author: "Unknown" }
        ]);
      }
    };
    fetchQuotes();
  }, []);

  useEffect(() => {
    if (quotes.length > 0) {
      const timer = setInterval(() => {
        setCurrentQuote((prev) => (prev + 1) % quotes.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [quotes]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
            alt="Gym Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary rounded-full text-sm font-bold mb-6 tracking-wider uppercase">
              Build Your Dream Body
            </span>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter uppercase">
              UNLEASH YOUR <br />
              <span className="text-primary neon-glow italic">INNER BEAST</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
              Experience the ultimate fitness transformation with elite trainers, 
              cutting-edge equipment, and a community that pushes you further.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/membership"
                className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg flex items-center group neon-button"
              >
                Join Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold text-lg flex items-center hover:bg-white/10 transition-all"
              >
                Explore Programs
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 right-12 hidden lg:flex space-x-12 z-10">
          <div className="text-center">
            <div className="text-4xl font-black text-primary mb-1">500+</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Members</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-primary mb-1">20+</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Trainers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-primary mb-1">50+</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Programs</div>
          </div>
        </div>
      </section>

      {/* Motivational Quotes */}
      <section className="py-20 bg-surface border-y border-border overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <QuoteIcon className="w-12 h-12 text-primary/20 mx-auto mb-8" />
          <div className="h-32 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {quotes.length > 0 && (
                <motion.div
                  key={currentQuote}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <p className="text-2xl md:text-3xl font-display italic text-white/90">
                    "{quotes[currentQuote].text}"
                  </p>
                  <cite className="block text-primary font-bold uppercase tracking-widest text-sm">
                    — {quotes[currentQuote].author}
                  </cite>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">
              Why Choose <span className="text-primary">Muscle Fit?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We provide everything you need to reach your fitness goals, from expert guidance to a motivating environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="w-8 h-8" />,
                title: "Expert Trainers",
                desc: "Work with certified professionals who are dedicated to your success and safety."
              },
              {
                icon: <Trophy className="w-8 h-8" />,
                title: "Modern Equipment",
                desc: "Access state-of-the-art machines and free weights designed for optimal performance."
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: "Personalized Plans",
                desc: "Get custom workout and nutrition plans tailored to your specific body type and goals."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="glass-card p-8 text-center group hover:border-primary/50 transition-all"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
            alt="CTA Background"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-8 uppercase tracking-tighter">
            READY TO START YOUR <br />
            <span className="text-primary italic neon-glow">TRANSFORMATION?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join Muscle Fit today and get your first week for free. No commitments, just results.
          </p>
          <Link
            to="/membership"
            className="px-12 py-5 bg-primary text-white rounded-full font-black text-xl uppercase tracking-widest neon-button inline-block"
          >
            Claim Your Free Week
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
