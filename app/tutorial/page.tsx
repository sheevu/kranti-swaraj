"use client";

import React from "react";
import { PlayCircle, BookOpen, Video, HelpCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TutorialPage() {
  const tutorials = [
    { title: "App Kaise Use Karein?", duration: "2:30", icon: PlayCircle },
    { title: "Inventory Setup Guide", duration: "5:00", icon: Video },
    { title: "Scanner Tips for Best Results", duration: "1:45", icon: BookOpen },
    { title: "Understanding Insights", duration: "3:20", icon: HelpCircle },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 font-main">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Tutorials & Help</h1>
        <p className="text-slate-500 font-medium">Learn how to grow your business with Kirana-Kranti AI.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {tutorials.map((t, idx) => (
          <div key={idx} className="p-6 bg-slate-900/40 backdrop-blur-md rounded-3xl border border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group premium-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-900/20 rounded-2xl flex items-center justify-center border border-indigo-500/20 group-hover:bg-indigo-600 transition-all">
                <t.icon className="w-6 h-6 text-indigo-400 group-hover:text-white transition-colors" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-white tracking-tight">{t.title}</h3>
                <p className="text-xs text-slate-500 font-black uppercase tracking-wider mt-1">{t.duration} • Hindi Video</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-10 bg-gradient-to-br from-indigo-600 to-purple-800 rounded-3xl text-white shadow-2xl relative overflow-hidden group border border-white/5">
        <div className="relative z-10">
          <h2 className="text-2xl font-black mb-4 tracking-tight">Support Chahiye?</h2>
          <p className="mb-8 text-indigo-100 font-bold leading-relaxed">Hum aapki madad ke liye hamesha taiyar hain. WhatsApp pe contact karein.</p>
          <button className="px-8 py-4 bg-slate-50 text-indigo-700 font-black rounded-2xl shadow-xl hover:bg-slate-200 transition-all active:scale-95 uppercase tracking-widest text-[10px]">
            Chat on WhatsApp
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform" />
      </div>
    </div>
  );
}
