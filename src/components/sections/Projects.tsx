"use client"
import { projectsData } from "@/data/projects";
import Image from "next/image"
import { motion } from "framer-motion";


export default function Projects() {
  return (
  <section className="py-32 max-w-7xl mx-auto px-6" id="projects">
    <motion.p 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.1 }}
    viewport={{ once: true }}
    className="text-gold tracking-widest uppercase text-sm mb-4">Projects</motion.p>

    <motion.h2 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    viewport={{ once: true }}
    className="text-4xl md:text-5xl font-black font-display text-text-primary mb-12">Recent Projects</motion.h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projectsData.map((project, index) => (
          <motion.div 
          initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
            viewport={{ once: true }}
          className="bg-surface border border-gold/20 rounded-sm overflow-hidden" key={index}>
            <Image className="w-full object-cover"
              src={project.image}
              alt={project.name}
              width={600}
              height={400}
            />

            <div className="p-8">
            <h3 className="text-text-primary font-bold text-2xl font-display mb-3">{project.name}</h3>
            <p className="text-text-muted leading-relaxed mb-6">{project.description}</p>

            <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.4 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((tool, toolIndex) => (
                <span className="text-xs text-gold border border-gold/30 px-3 py-1" key={toolIndex}>{tool}</span>
              ))}
            </motion.div>

            <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
            viewport={{ once: true }}
            className="flex gap-4">
                <a className="px-6 py-3 bg-gold text-background font-bold hover:bg-gold-muted transition-all" href={project.liveUrl}>Live Demo</a>
                <a className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-background transition-all" href={project.githubUrl}>GitHub</a>
              </motion.div>
              </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}