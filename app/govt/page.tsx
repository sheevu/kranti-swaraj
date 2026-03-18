"use client";

import React from "react";
import { Landmark, ShieldCheck, FileText, BadgeCheck, ExternalLink, IndianRupee } from "lucide-react";

export default function GovtSupportPage() {
  const schemes = [
    {
      title: "PM SVANidhi",
      desc: "Working capital loan for street vendors.",
      amt: "₹10,000",
      tag: "Active"
    },
    {
      title: "MSME Registration (Udyam)",
      desc: "Register your business for govt benefits.",
      amt: "Free",
      tag: "Recommended"
    },
    {
      title: "Pradhan Mantri Mudra Yojana",
      desc: "Loans for small business units.",
      amt: "Up to ₹10 Lakh",
      tag: "Popular"
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 font-main">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-amber-900/20 rounded-2xl flex items-center justify-center border border-amber-500/20">
          <Landmark className="w-8 h-8 text-amber-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Govt Support</h1>
          <p className="text-slate-500 font-medium tracking-tight">MSME schemes and subsidies for your dukaan.</p>
        </div>
      </div>

      <div className="grid gap-6">
        {schemes.map((s, idx) => (
          <div key={idx} className="p-6 bg-slate-900/40 backdrop-blur-md rounded-3xl border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 premium-card">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-md border border-emerald-500/20">
                  {s.tag}
                </span>
              </div>
              <p className="text-slate-500 text-sm font-medium">{s.desc}</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Benefit</p>
                <p className="text-xl font-black text-white">{s.amt}</p>
              </div>
              <button aria-label="Learn More" className="p-3 bg-slate-950 rounded-2xl border border-slate-800 hover:bg-slate-800 transition-all text-slate-400 hover:text-white">
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 bg-slate-900 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center border border-emerald-500/20">
            <BadgeCheck className="w-10 h-10 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Udyam Verification</h2>
            <p className="text-slate-400 mt-1 font-medium">Get your digital MSME certificate in minutes.</p>
          </div>
        </div>
        <button className="relative z-10 px-8 py-3 bg-slate-50 text-slate-900 font-black rounded-2xl shadow-xl hover:bg-slate-200 transition-all active:scale-95">
          Register Now
        </button>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform" />
      </div>
    </div>
  );
}
