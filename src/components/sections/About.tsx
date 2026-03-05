"use client"
import { motion } from "framer-motion";
import { aboutData } from "@/data/about";

export default function About() {
  return (
    <section id="about" className="py-32 max-w-7xl mx-auto px-6">
    <motion.p
        initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      viewport={{ once: true }} 
      className="text-gold tracking-widest uppercase text-sm mb-4">{aboutData.label}</motion.p>

    <motion.h2 
        initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-black font-display mb-12 text-text-primary">{aboutData.headline}</motion.h2>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      viewport={{ once: true }} 
      className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

      <motion.div
          initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}>
        {aboutData.paragraphs.map((paragraph, index) => (
          <p key={index} className="text-text-muted mb-4 leading-relaxed">{paragraph}</p>
        ))}

        <button className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-background transition-all cursor-pointer mt-8">Download CV</button>
      </motion.div>

      <motion.div 
          initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="h-80 bg-surface border border-gold/30 flex items-center justify-center text-[8rem] font-black font-display text-gold"> 
        W
      </motion.div>
    </motion.div>
  </section>)
}