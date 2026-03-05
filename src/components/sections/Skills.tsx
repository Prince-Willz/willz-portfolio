"use client"
import { skillsData } from "@/data/skills";
import { motion } from "framer-motion";


export default function Skills() {
  return (
  <section id="skills" className="py-32 max-w-7xl mx-auto px-6">
    <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.1 }}
    viewport={{ once: true }} 
    className="text-gold tracking-widest uppercase text-sm mb-4">What i Work With</motion.p>

    <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    viewport={{ once: true }} 
    className="text-4xl md:text-5xl font-black font-display text-text-primary mb-12">The Stack Behind The Work</motion.h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillsData.map((group, index) => (
          <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
          viewport={{ once: true }}
          key={index} className="bg-surface border border-gold/20 p-8 rounded-sm">

            <motion.h3 className="text-gold font-bold text-xl mb-6 font-display">{group.category}</motion.h3>

            <motion.ul
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
            viewport={{ once: true }}
          >
              {group.items.map((skills, skillsIndex) => (
                <motion.li 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                viewport={{ once: true }}
                key={skillsIndex} className="text-text-muted py-2 border-b border-gold/10 last:border-0">{skills}</motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}