"use client";

import { FeatureCard } from "@/components/FeatureCard";
import { features } from "@/content/data";
import { CTAButton } from "@/components/CTAButton";
import { Download } from "lucide-react";
import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export default function FeaturesPage() {
  return (
    <div className="container mx-auto px-6 pt-32 pb-24 max-w-7xl">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-24"
      >
        <h1 className="font-display text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
          Pure <br className="hidden md:block" />
          Utility.
        </h1>
        <p className="text-2xl text-gray-400 max-w-2xl font-light">
          Yashin combines powerful tools with a brutalist, intuitive interface. 
          Manage your instances, mods, and accounts with absolute precision.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32"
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

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#0a0a0a] border border-[#333] p-12 md:p-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-12"
      >
        <div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">Experience <br/>the difference.</h2>
          <p className="text-gray-400 max-w-md font-light text-lg">
            Stop fighting with your launcher and start playing. Download Yashin today and see why players are switching.
          </p>
        </div>
        <CTAButton href="/download" size="lg" icon={<Download className="w-5 h-5" />}>
          Download Yashin
        </CTAButton>
      </motion.div>
    </div>
  );
}
