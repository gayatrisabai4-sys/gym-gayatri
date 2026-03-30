import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../AuthProvider';
import { db } from '../firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp, orderBy, onSnapshot } from 'firebase/firestore';
import { Calendar, Clock, User, CreditCard, Activity, Plus, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

const Dashboard = () => {
  const { user, profile } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    sessionType: 'Personal Training',
    date: '',
    time: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'bookings'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [user]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    try {
      const bookingDateTime = new Date(`${bookingData.date}T${bookingData.time}`);
      
      await addDoc(collection(db, 'bookings'), {
        userId: user.uid,
        userName: profile?.displayName || user.displayName || 'Gym Member',
        sessionType: bookingData.sessionType,
        date: bookingDateTime,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      toast.success("Session booked successfully!");
      setShowBookingModal(false);
      setBookingData({ sessionType: 'Personal Training', date: '', time: '' });
    } catch (error) {
      console.error("Booking Error:", error);
      toast.error("Failed to book session");
    } finally {
      setLoading(false);
    }
  };

  if (!profile) return <div className="pt-32 text-center">Loading profile...</div>;

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">
              WELCOME BACK, <span className="text-primary italic neon-glow">{profile.displayName?.split(' ')[0]}</span>
            </h1>
            <p className="text-gray-400">Manage your fitness journey and bookings here.</p>
          </div>
          <button
            onClick={() => setShowBookingModal(true)}
            className="px-8 py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest neon-button flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Book a Session</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass-card p-8 border-white/10">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center text-primary border border-primary/30 overflow-hidden">
                  {profile.photoURL ? (
                    <img src={profile.photoURL} alt={profile.displayName} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10" />
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{profile.displayName}</h3>
                  <p className="text-sm text-gray-500">{profile.email}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-gray-400">Membership</span>
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-primary">
                    {profile.membership || 'None'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center space-x-3">
                    <Activity className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-gray-400">Status</span>
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-green-500">
                    Active
                  </span>
                </div>
              </div>

              <button className="w-full mt-8 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-all">
                Edit Profile
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-6 border-white/5 text-center">
                <div className="text-2xl font-black text-primary mb-1">{bookings.length}</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Total Bookings</div>
              </div>
              <div className="glass-card p-6 border-white/5 text-center">
                <div className="text-2xl font-black text-primary mb-1">12</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Workouts This Month</div>
              </div>
            </div>
          </div>

          {/* Bookings List */}
          <div className="lg:col-span-2">
            <div className="glass-card p-8 border-white/10 h-full">
              <h3 className="text-2xl font-black uppercase tracking-tight mb-8">Recent Bookings</h3>
              
              {bookings.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                  <Calendar className="w-16 h-16 text-gray-700" />
                  <p className="text-gray-500">No sessions booked yet. Start your journey today!</p>
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="text-primary font-bold uppercase tracking-widest text-sm hover:underline"
                  >
                    Book Your First Session
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/20 transition-all">
                      <div className="flex items-center space-x-6">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                          <Clock className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{booking.sessionType}</h4>
                          <p className="text-sm text-gray-500">
                            {booking.date?.toDate().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {booking.date?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                          booking.status === 'confirmed' ? "bg-green-500/20 text-green-500" :
                          booking.status === 'pending' ? "bg-yellow-500/20 text-yellow-500" :
                          "bg-red-500/20 text-red-500"
                        )}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBookingModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-card p-10 border-white/10"
            >
              <h3 className="text-3xl font-black uppercase tracking-tight mb-8">Book a Session</h3>
              <form onSubmit={handleBooking} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Session Type</label>
                  <select
                    value={bookingData.sessionType}
                    onChange={(e) => setBookingData({ ...bookingData, sessionType: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-primary outline-none transition-all appearance-none"
                  >
                    <option value="Personal Training">Personal Training</option>
                    <option value="Weight Loss Program">Weight Loss Program</option>
                    <option value="Muscle Gain Plan">Muscle Gain Plan</option>
                    <option value="Diet Guidance">Diet Guidance</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Date</label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingData.date}
                      onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Time</label>
                    <input
                      type="time"
                      required
                      value={bookingData.time}
                      onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-primary outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest neon-button disabled:opacity-50"
                  >
                    {loading ? 'Booking...' : 'Confirm'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
