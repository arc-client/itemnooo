"use client";

import { FAQItem } from "@/components/FAQItem";
import { faqs } from "@/content/data";
import { motion } from "motion/react";

export default function FAQPage() {
  return (
    <div className="container mx-auto px-6 pt-32 pb-24 max-w-4xl">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <h1 className="font-display text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
          FAQ.
        </h1>
        <p className="text-2xl text-gray-400 font-light">
          Got questions? We&apos;ve got answers. If you can&apos;t find what you&apos;re looking for, reach out on Discord.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="bg-[#0a0a0a] border border-[#333] p-8 md:p-12"
      >
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-16"
      >
        <p className="text-gray-500 font-light">
          Still have questions?{" "}
          <a href="#" className="text-white hover:underline font-bold uppercase tracking-widest text-xs ml-2">
            Join Discord
          </a>
        </p>
      </motion.div>
    </div>
  );
}
