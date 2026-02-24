"use client";

import { CTAButton } from "@/components/CTAButton";
import { FeatureCard } from "@/components/FeatureCard";
import { features } from "@/content/data";
import { Download, ChevronRight, Zap } from "lucide-react";
import Image from "next/image";
import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-black min-h-screen selection:bg-white selection:text-black">
      {/* Hero Section - Bolted Yashin */}
      <section className="w-full min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 pt-20">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-50" />
        
        {/* The Bolt */}
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "150%", opacity: 0.1 }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="absolute top-[-25%] left-1/2 w-[2px] bg-white -rotate-45 origin-top"
        />
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "150%", opacity: 0.05 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "circOut" }}
          className="absolute top-[-25%] left-[52%] w-[1px] bg-white -rotate-45 origin-top"
        />

        <div className="relative z-10 flex flex-col items-center text-center w-full max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-3 px-4 py-2 bg-[#111] border border-[#333] text-xs font-bold uppercase tracking-widest text-gray-300 mb-12"
          >
            <Zap className="w-4 h-4 fill-white text-white" />
            <span>Yashin v1.0 is live</span>
          </motion.div>
          
          <motion.div className="relative overflow-hidden mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-7xl md:text-[12rem] font-black tracking-tighter text-white leading-none uppercase"
            >
              Yashin
            </motion.h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-12 leading-relaxed font-light"
          >
            The uncompromising Minecraft launcher. Pure performance. Zero bloat. Total control.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
          >
            <CTAButton href="/download" size="lg" icon={<Download className="w-5 h-5" />} className="w-full sm:w-auto">
              Download
            </CTAButton>
            <CTAButton href="/features" variant="outline" size="lg" icon={<ChevronRight className="w-5 h-5" />} className="w-full sm:w-auto">
              Features
            </CTAButton>
          </motion.div>
        </div>
      </section>

      {/* App Preview Image */}
      <motion.section 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-7xl px-6 mb-40 -mt-20 relative z-20"
      >
        <div className="relative aspect-[16/9] border border-[#333] bg-[#0a0a0a] p-2 md:p-4">
          <div className="absolute inset-0 flex items-center justify-center text-gray-600 z-10">
            <span className="font-mono text-sm uppercase tracking-widest">Interface Preview</span>
          </div>
          <div className="relative w-full h-full bg-black border border-[#222] overflow-hidden">
            <Image
              src="https://picsum.photos/1920/1080?grayscale&blur=2"
              alt="Yashin Interface"
              fill
              className="object-cover opacity-30 mix-blend-luminosity"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </motion.section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl px-6 py-32">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="font-display text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase">Engineered <br/>for speed.</h2>
          <p className="text-xl text-gray-400 max-w-2xl font-light">
            Every line of code is optimized. Yashin strips away the unnecessary to deliver the raw performance you demand.
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <FeatureCard
                title={feature.title}
                description={feature.description}
                iconName={feature.icon}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Bottom CTA */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-5xl px-6 py-32 text-center"
      >
        <div className="bg-[#0a0a0a] border border-[#333] p-16 md:p-24 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-in-out" />
          <div className="relative z-10">
            <h2 className="font-display text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase">Initialize.</h2>
            <p className="text-gray-400 mb-12 max-w-xl mx-auto text-lg font-light">
              Join the players who demand more from their tools. Experience Minecraft without limits.
            </p>
            <CTAButton href="/download" size="lg">
              Get Yashin Now
            </CTAButton>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
