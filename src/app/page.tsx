"use client";

import HeroDNA from "./components/HeroDNA";
import Navbar from "./components/Navbar";
import FileScanner from "./components/FileScanner";
import DrugInput from "./components/DrugInput";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <HeroDNA />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-6xl md:text-8xl font-bold font-outfit leading-tight mb-6 tracking-tight text-white">
              Precision Medicine <br />
              <span className="neon-text">Redefined by AI</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12">
              Deep genomic analysis meets clinical precision. Upload your sequencing data
              for instant, actionable pharmacogenomics insights.
            </p>

            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
              <FileScanner />
              <DrugInput />
            </div>
          </motion.div>
        </div>

        {/* Global Atmosphere */}
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-neon-blue/20 blur-[120px] rounded-full pointer-events-none animate-pulse" />
        <div className="absolute top-[10%] left-[-5%] w-[400px] h-[400px] bg-neon-purple/20 blur-[100px] rounded-full pointer-events-none" />
      </section>

      {/* Feature Section */}
      <section className="py-24 relative z-10 glass mx-4 my-20 rounded-[40px] border-white/5">
        <div className="container mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-neon-blue/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-neon-blue">🧬</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 font-outfit text-white">VCF Analysis</h3>
              <p className="text-zinc-400 leading-relaxed">Advanced star-allele calling and genotype mapping from standard VCF sequences.</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-neon-purple/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-neon-purple">💊</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 font-outfit text-white">Drug Interaction</h3>
              <p className="text-zinc-400 leading-relaxed">Interactive drug-phenotype mapping powered by CPIC and PharmGKB guidelines.</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-risk-red/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-risk-red">🛡️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 font-outfit text-white">Clinical Safety</h3>
              <p className="text-zinc-400 leading-relaxed">Automated risk detection and prescribing recommendations for safer healthcare.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
