"use client";

import { Card } from "@/components/Card";
import { CTAButton } from "@/components/CTAButton";
import { Monitor, Apple, Terminal } from "lucide-react";
import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

export default function DownloadPage() {
  return (
    <div className="container mx-auto px-6 pt-32 pb-24 max-w-6xl">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <h1 className="font-display text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
          Acquire <br/>Yashin.
        </h1>
        <p className="text-2xl text-gray-400 max-w-2xl font-light">
          Choose your platform below. Requires a valid Minecraft: Java Edition account.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24"
      >
        {/* Windows */}
        <motion.div variants={itemVariants}>
          <Card className="flex flex-col items-start h-full group">
            <div className="p-4 bg-white text-black mb-8 transition-transform duration-500 group-hover:scale-110">
              <Monitor className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">Windows</h2>
            <p className="text-gray-400 mb-12 flex-1 font-light">Windows 10/11 (64-bit)</p>
            <CTAButton href="#" className="w-full">
              Download .exe
            </CTAButton>
            <p className="text-xs text-gray-600 mt-6 uppercase tracking-widest font-bold">v1.0.0 • 45 MB</p>
          </Card>
        </motion.div>

        {/* macOS */}
        <motion.div variants={itemVariants}>
          <Card className="flex flex-col items-start h-full group">
            <div className="p-4 bg-white text-black mb-8 transition-transform duration-500 group-hover:scale-110">
              <Apple className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">macOS</h2>
            <p className="text-gray-400 mb-12 flex-1 font-light">macOS 11+ (Intel & Apple Silicon)</p>
            <CTAButton href="#" variant="secondary" className="w-full">
              Download .dmg
            </CTAButton>
            <p className="text-xs text-gray-600 mt-6 uppercase tracking-widest font-bold">v1.0.0 • 52 MB</p>
          </Card>
        </motion.div>

        {/* Linux */}
        <motion.div variants={itemVariants}>
          <Card className="flex flex-col items-start h-full group">
            <div className="p-4 bg-white text-black mb-8 transition-transform duration-500 group-hover:scale-110">
              <Terminal className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">Linux</h2>
            <p className="text-gray-400 mb-12 flex-1 font-light">AppImage for most distributions</p>
            <CTAButton href="#" variant="secondary" className="w-full">
              Download .AppImage
            </CTAButton>
            <p className="text-xs text-gray-600 mt-6 uppercase tracking-widest font-bold">v1.0.0 • 60 MB</p>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#0a0a0a] border border-[#333] p-12"
      >
        <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tighter">System Requirements</h3>
        <p className="text-gray-400 font-light max-w-3xl leading-relaxed">
          Yashin requires Java 17 or newer to run modern versions of Minecraft. 
          If you don&apos;t have Java installed, Yashin can automatically download and manage the correct version for you.
        </p>
      </motion.div>
    </div>
  );
}
