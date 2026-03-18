"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  Scan, 
  BarChart3, 
  Store, 
  Users,
  Settings, 
  MessageSquare,
  Menu,
  X,
  User,
  Share2,
  Video,
  Landmark,
  MessageSquare as ChatIcon,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Overview", icon: Home, href: "/" },
  { name: "Grahak (CRM)", icon: Users, href: "/crm" },
  { name: "Accounts (Finance)", icon: Landmark, href: "/accounts" },
  { name: "Scanner", icon: Scan, href: "/scanner" },
  { name: "My Store", icon: Store, href: "/store" },
  { name: "AI Assistant", icon: ChatIcon, href: "/chat" },
  { name: "Business Profile", icon: User, href: "/profile" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <>
      {/* Mobile Toggle */}
      <div className="lg:hidden fixed top-6 right-6 z-50">
        <button 
          title="Toggle Menu"
          onClick={() => setIsOpen(!isOpen)}
          className="p-4 bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 backdrop-blur-xl bg-opacity-90"
        >
          {isOpen ? <X className="w-6 h-6 text-indigo-400" /> : <Menu className="w-6 h-6 text-indigo-400" />}
        </button>
      </div>

      <AnimatePresence>
        {(isOpen || (typeof window !== 'undefined' && window.innerWidth >= 1024)) && (
          <motion.aside
            initial={{ x: -400 }}
            animate={{ x: 0 }}
            exit={{ x: -400 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="fixed inset-y-0 left-0 w-80 bg-[#020617] border-r border-slate-800 z-40 lg:static overflow-hidden shadow-none"
          >
            <div className="flex flex-col h-full p-8 relative z-10">
              <div className="flex items-center gap-5 mb-16 px-2">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-3xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group transform hover:rotate-6 transition-all border border-white/10">
                   <Sparkles className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight leading-none">Kirana <span className="text-indigo-400">Kranti</span></h1>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mt-2 block">MSME AI Partner</p>
                </div>
              </div>

              <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-5 px-6 py-4.5 rounded-[1.75rem] transition-all group relative active:scale-95 ${
                        isActive 
                          ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/20 font-black border border-indigo-500/20" 
                          : "text-slate-500 hover:bg-slate-900/50 hover:text-indigo-400"
                      }`}
                    >
                      <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? "text-white" : ""}`} />
                      <span className="text-sm tracking-tight">{item.name}</span>
                      {isActive && (
                        <motion.div 
                          layoutId="activeDot"
                          className="absolute left-0 w-1.5 h-6 bg-indigo-600 rounded-full -translate-x-3 shadow-[0_0_12px_rgba(124,58,237,0.5)]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto space-y-8 pt-10 border-t border-slate-800">
                <div className="p-8 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group border border-slate-800">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-indigo-500/20 transition-all duration-500" />
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.25em] mb-3">Today's Pulse</p>
                  <p className="text-sm font-black leading-snug mb-6 tracking-tight">Connect and close those pending leads!</p>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => window.open('https://web.whatsapp.com', '_blank')}
                      className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2 group/wa shadow-lg shadow-emerald-500/10 active:scale-95 border border-emerald-500/20"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span className="text-[10px] uppercase tracking-widest font-black">WhatsApp</span>
                    </button>
                    <Link 
                      href="/profile"
                      className="p-4 bg-slate-900/50 hover:bg-slate-800 text-white rounded-2xl transition-all border border-slate-800 backdrop-blur-sm shadow-inner"
                      title="Settings"
                    >
                      <Settings className="w-5 h-5 text-slate-400" />
                    </Link>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 px-4 py-2 group cursor-pointer hover:bg-slate-900/50 rounded-2xl transition-all border border-transparent hover:border-slate-800">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 group-hover:bg-indigo-950 transition-all border border-slate-800 group-hover:border-indigo-800">
                      <User className="w-6 h-6 group-hover:text-indigo-400" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full shadow-[0_0_8px_#10b981]" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-xs font-black text-white group-hover:text-indigo-400 transition-colors truncate">Admin Account</p>
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.1em] truncate">Jai Hind Store • Premium</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background elements for figma-feel */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-500/5 to-transparent pointer-events-none opacity-50" />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
