"use client";

import React from 'react';

export default function HeroDNA() {
    return (
        <div className="w-full h-full bg-black relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/10 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-neon-purple/5 blur-[100px] rounded-full" />
            </div>

            {/* Simulated DNA Helix with pure CSS */}
            <div className="relative z-10 flex gap-4 rotate-12 opacity-30">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className="flex flex-col gap-6 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>
                        <div className="w-3 h-3 rounded-full bg-neon-blue shadow-[0_0_15px_#00f2ff]" />
                        <div className="w-0.5 h-12 bg-white/10 mx-auto" />
                        <div className="w-3 h-3 rounded-full bg-neon-purple shadow-[0_0_15px_#9d00ff]" />
                    </div>
                ))}
            </div>

            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
        </div>
    );
}