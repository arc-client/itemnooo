"use client";

import { Card } from "@/components/Card";
import { Zap, Shield, Code } from "lucide-react";
import { motion } from "motion/react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-6 pt-32 pb-24 max-w-5xl">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-24"
      >
        <div className="inline-flex items-center justify-center p-6 bg-white text-black mb-10">
          <Zap className="w-12 h-12 fill-black" />
        </div>
        <h1 className="font-display text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
          About <br/>Yashin.
        </h1>
        <p className="text-2xl text-gray-400 max-w-2xl font-light">
          We&apos;re building the Minecraft launcher we always wanted to use. No compromises.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="h-full">
            <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-tighter">Our Mission</h2>
            <p className="text-gray-400 font-light leading-relaxed text-lg">
              Minecraft is a beautiful, creative game, but getting into it can sometimes feel like a chore. 
              Our mission is to remove the friction between you and your game. We want to make managing instances, 
              installing mods, and tweaking settings as simple and fast as possible.
            </p>
          </Card>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="h-full">
            <Shield className="w-8 h-8 text-white mb-8" />
            <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-tighter">Privacy & Security</h2>
            <p className="text-gray-400 font-light leading-relaxed text-lg">
              We believe that gaming software shouldn&apos;t be spyware. Yashin is built with a strict privacy-first 
              approach. We don&apos;t track what you play, we don&apos;t serve ads, and your authentication tokens never 
              leave your device.
            </p>
          </Card>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card className="p-16 md:p-24">
          <Code className="w-12 h-12 text-white mb-10" />
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 uppercase tracking-tighter">Open Source</h2>
          <p className="text-gray-400 font-light max-w-2xl mb-12 text-lg leading-relaxed">
            Yashin is proudly open source. We believe that community-driven software is better software. 
            Anyone can inspect our code, suggest improvements, or contribute new features.
          </p>
          <a 
            href="https://github.com/yashin" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center justify-center h-14 px-8 font-bold uppercase tracking-widest text-xs bg-white text-black hover:bg-gray-200 transition-colors"
          >
            View Source on GitHub
          </a>
        </Card>
      </motion.div>
    </div>
  );
}
