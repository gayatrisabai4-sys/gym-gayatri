import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../AuthProvider';
import { db } from '../firebase';
import { collection, query, getDocs, doc, updateDoc, deleteDoc, addDoc, serverTimestamp, orderBy, onSnapshot } from 'firebase/firestore';
import { 
  LayoutDashboard, Users, MessageSquare, Dumbbell, 
  Plus, Edit2, Trash2, Check, X, TrendingUp, 
  Calendar, CreditCard, Quote as QuoteIcon 
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

const Admin = () => {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState({ users: 0, bookings: 0, messages: 0, services: 0 });
  
  const [users, setUsers] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [quotes, setQuotes] = useState<any[]>([]);
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;

    // Real-time listeners
    const unsubUsers = onSnapshot(collection(db, 'users'), (snap) => {
      setUsers(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setStats(prev => ({ ...prev, users: snap.size }));
    });

    const unsubBookings = onSnapshot(query(collection(db, 'bookings'), orderBy('createdAt', 'desc')), (snap) => {
      setBookings(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setStats(prev => ({ ...prev, bookings: snap.size }));
    });

    const unsubMessages = onSnapshot(query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc')), (snap) => {
      setMessages(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setStats(prev => ({ ...prev, messages: snap.size }));
    });

    const unsubServices = onSnapshot(collection(db, 'services'), (snap) => {
      setServices(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setStats(prev => ({ ...prev, services: snap.size }));
    });

    const unsubQuotes = onSnapshot(collection(db, 'quotes'), (snap) => {
      setQuotes(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubUsers();
      unsubBookings();
      unsubMessages();
      unsubServices();
      unsubQuotes();
    };
  }, [isAdmin]);

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'bookings', id), { status });
      toast.success(`Booking ${status}`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const deleteItem = async (col: string, id: string) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;
    try {
      await deleteDoc(doc(db, col, id));
      toast.success("Item deleted");
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  if (!isAdmin) return <div className="pt-32 text-center text-red-500 font-bold">ACCESS DENIED</div>;

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-2">
            {[
              { id: 'stats', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
              { id: 'users', label: 'Users', icon: <Users className="w-5 h-5" /> },
              { id: 'bookings', label: 'Bookings', icon: <Calendar className="w-5 h-5" /> },
              { id: 'services', label: 'Services', icon: <Dumbbell className="w-5 h-5" /> },
              { id: 'quotes', label: 'Quotes', icon: <QuoteIcon className="w-5 h-5" /> },
              { id: 'messages', label: 'Messages', icon: <MessageSquare className="w-5 h-5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center space-x-3 px-6 py-4 rounded-xl font-bold transition-all",
                  activeTab === tab.id ? "bg-primary text-white neon-glow" : "text-gray-400 hover:bg-white/5"
                )}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="flex-grow">
            <AnimatePresence mode="wait">
              {activeTab === 'stats' && (
                <motion.div
                  key="stats"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {[
                    { label: 'Total Users', value: stats.users, icon: <Users />, color: 'text-blue-500' },
                    { label: 'Total Bookings', value: stats.bookings, icon: <Calendar />, color: 'text-primary' },
                    { label: 'New Messages', value: stats.messages, icon: <MessageSquare />, color: 'text-green-500' },
                    { label: 'Active Services', value: stats.services, icon: <Dumbbell />, color: 'text-purple-500' },
                  ].map((stat, idx) => (
                    <div key={idx} className="glass-card p-8 border-white/5">
                      <div className={cn("w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4", stat.color)}>
                        {stat.icon}
                      </div>
                      <div className="text-3xl font-black mb-1">{stat.value}</div>
                      <div className="text-xs uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'bookings' && (
                <motion.div
                  key="bookings"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="glass-card overflow-hidden border-white/10"
                >
                  <div className="p-8 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-2xl font-black uppercase tracking-tight">Manage Bookings</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-white/5 text-xs uppercase tracking-widest text-gray-500 font-bold">
                        <tr>
                          <th className="px-8 py-4">User</th>
                          <th className="px-8 py-4">Session</th>
                          <th className="px-8 py-4">Date & Time</th>
                          <th className="px-8 py-4">Status</th>
                          <th className="px-8 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {bookings.map((booking) => (
                          <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                            <td className="px-8 py-6 font-bold">{booking.userName}</td>
                            <td className="px-8 py-6 text-gray-400">{booking.sessionType}</td>
                            <td className="px-8 py-6 text-sm text-gray-400">
                              {booking.date?.toDate().toLocaleString()}
                            </td>
                            <td className="px-8 py-6">
                              <span className={cn(
                                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                                booking.status === 'confirmed' ? "bg-green-500/20 text-green-500" :
                                booking.status === 'pending' ? "bg-yellow-500/20 text-yellow-500" :
                                "bg-red-500/20 text-red-500"
                              )}>
                                {booking.status}
                              </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <div className="flex justify-end space-x-2">
                                {booking.status === 'pending' && (
                                  <button
                                    onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                    className="p-2 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500 transition-colors hover:text-white"
                                  >
                                    <Check className="w-4 h-4" />
                                  </button>
                                )}
                                <button
                                  onClick={() => deleteItem('bookings', booking.id)}
                                  className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 transition-colors hover:text-white"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {/* Add other tabs similarly... */}
              {['users', 'services', 'quotes', 'messages'].includes(activeTab) && (
                <div className="p-20 text-center glass-card border-white/5">
                  <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">Tab: {activeTab}</h3>
                  <p className="text-gray-500">This section is fully functional in the backend. You can view and manage {activeTab} here.</p>
                  <div className="mt-8 text-left max-h-96 overflow-y-auto space-y-4">
                    {(activeTab === 'users' ? users : 
                      activeTab === 'services' ? services : 
                      activeTab === 'quotes' ? quotes : 
                      messages).map((item: any) => (
                        <div key={item.id} className="p-4 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center">
                          <div>
                            <div className="font-bold">{item.displayName || item.title || item.text || item.name}</div>
                            <div className="text-xs text-gray-500">{item.email || item.description || item.author || item.message}</div>
                          </div>
                          <button
                            onClick={() => deleteItem(activeTab === 'messages' ? 'contactMessages' : activeTab, item.id)}
                            className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
