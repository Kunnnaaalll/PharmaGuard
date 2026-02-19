"use client";

import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import FileScanner from "../components/FileScanner";
import DrugInput from "../components/DrugInput";

export default function AnalyzePage() {
    return (
        <main className="min-h-screen bg-black pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
            <Navbar />

            {/* Background decorations */}
            <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-neon-blue/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-neon-purple/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16"
                >
                    <h1 className="text-5xl font-bold font-outfit mb-6 neon-text">Sequence Analysis</h1>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                        Upload your genomic data and specify target medications to receive a comprehensive
                        clinical report powered by the latest pharmacogenomics guidelines.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col h-full"
                    >
                        <div className="flex-1 glass p-10 rounded-[40px] border-white/5 flex flex-col items-center justify-center group hover:border-neon-blue/30 transition-all">
                            <div className="w-20 h-20 rounded-3xl bg-neon-blue/20 flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">
                                📂
                            </div>
                            <h2 className="text-2xl font-bold mb-4 font-outfit">Upload VCF/GVCF</h2>
                            <p className="text-zinc-500 mb-8 text-center px-4">Standard variant call format files from Illumina, Ion Torrent, or Oxford Nanopore.</p>
                            <FileScanner />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col h-full"
                    >
                        <div className="flex-1 glass p-10 rounded-[40px] border-white/5 flex flex-col items-center justify-center group hover:border-neon-purple/30 transition-all">
                            <div className="w-20 h-20 rounded-3xl bg-neon-purple/20 flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">
                                💊
                            </div>
                            <h2 className="text-2xl font-bold mb-4 font-outfit">Target Medications</h2>
                            <p className="text-zinc-500 mb-8 text-center px-4">Enter specific drugs or therapeutic areas to prioritize in the annotation report.</p>
                            <DrugInput />
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass p-1 text-center inline-block rounded-full px-12 py-5 bg-white/5 border-white/10 hover:bg-neon-blue hover:text-black transition-all group cursor-pointer"
                >
                    <span className="text-xl font-bold font-outfit flex items-center gap-3">
                        Initiate AI Analysis
                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                    </span>
                </motion.div>

                <div className="mt-20 text-zinc-600 text-sm italic">
                    <p>Processing is performed locally on encrypted cloud nodes. No genetic data is permanently stored.</p>
                </div>
            </div>
        </main>
    );
}
