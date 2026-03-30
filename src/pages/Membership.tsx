import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Star, Zap, ShieldCheck } from 'lucide-react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../AuthProvider';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Membership = () => {
  const [plans, setPlans] = useState<any[]>([]);
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const q = query(collection(db, 'membershipPlans'), orderBy('price', 'asc'));
        const querySnapshot = await getDocs(q);
        const plansData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        if (plansData.length > 0) {
          setPlans(plansData);
        } else {
          // Fallback plans
          setPlans([
            {
              id: 'basic',
              name: "Basic",
              price: 29,
              features: ["Access to Gym Floor", "Locker Room Access", "1 Free Trainer Session", "Standard Equipment"],
              isPopular: false,
              icon: <Zap className="w-8 h-8" />
            },
            {
              id: 'standard',
              name: "Standard",
              price: 59,
              features: ["All Basic Features", "Group Fitness Classes", "Nutrition Guidance", "Pool & Sauna Access"],
              isPopular: true,
              icon: <Star className="w-8 h-8" />
            },
            {
              id: 'premium',
              name: "Premium",
              price: 99,
              features: ["All Standard Features", "Unlimited PT Sessions", "Guest Passes", "Priority Booking", "Recovery Zone"],
              isPopular: false,
              icon: <ShieldCheck className="w-8 h-8" />
            }
          ]);
        }
      } catch (error) {
        console.error("Error fetching plans:", error);
      }
    };
    fetchPlans();
  }, []);

  const handleJoin = (planId: string) => {
    if (!user) {
      toast.error("Please login to join a plan");
      navigate('/login');
      return;
    }
    
    if (profile?.membership === planId) {
      toast.info("You are already on this plan");
      return;
    }

    toast.success(`Redirecting to checkout for ${planId} plan...`);
    // In a real app, redirect to Stripe/Payment gateway
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter"
          >
            MEMBERSHIP <span className="text-primary italic neon-glow">PLANS</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Choose the plan that fits your lifestyle and goals. No hidden fees, cancel anytime.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass-card p-10 flex flex-col relative ${plan.isPopular ? 'border-primary/50 scale-105 z-10' : 'border-white/10'}`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                  {plan.icon || <Zap className="w-8 h-8" />}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="text-5xl font-black text-white">${plan.price}</span>
                  <span className="text-gray-500 ml-2 font-medium">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature: string, fIdx: number) => (
                  <li key={fIdx} className="flex items-center space-x-3 text-gray-300">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleJoin(plan.id)}
                className={`w-full py-4 rounded-xl font-black uppercase tracking-widest transition-all ${
                  plan.isPopular 
                    ? 'bg-primary text-white neon-button' 
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                }`}
              >
                {profile?.membership === plan.id ? 'Current Plan' : 'Choose Plan'}
              </button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Preview */}
        <div className="mt-32 text-center">
          <h2 className="text-3xl font-black mb-12 uppercase tracking-tight">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {[
              { q: "Can I cancel my membership anytime?", a: "Yes, all our plans are month-to-month with no long-term contracts. You can cancel at any time through your dashboard." },
              { q: "Do you offer student discounts?", a: "We certainly do! Bring your valid student ID to the gym and our staff will help you set up a discounted membership." },
              { q: "What are your opening hours?", a: "We are open 24/7 for all members. Our staff is available from 6 AM to 10 PM daily." },
              { q: "Is personal training included?", a: "Basic and Standard plans include one free session. Premium members get unlimited access to PT sessions." }
            ].map((faq, idx) => (
              <div key={idx} className="glass-card p-8 border-white/5">
                <h4 className="text-lg font-bold mb-3 text-primary">{faq.q}</h4>
                <p className="text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Membership;
