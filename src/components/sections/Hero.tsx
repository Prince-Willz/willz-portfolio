"use client"
import { motion } from "framer-motion";


export default function Hero() {
  return (
    <section id="hero" className="h-screen flex flex-col items-center justify-center bg-background">
        <motion.p
            initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-sm text-gold tracking-widest uppercase">
            Hello I'm
        </motion.p>
        <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-[4rem] md:text-[7rem] lg:text-[10rem]  font-black font-display tracking-tighter text-gold">
            Willz
        </motion.h1>
        <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-2xl text-text-muted mb-2">
            Web Engineer
        </motion.h2>
        <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="text-base text-text-muted max-w-lg text-center mt-4 mb-4">
            Detail-driven. Solution-focused. Built for the complex.
        </motion.p>
        <motion.button 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="mt-6 px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-background transition-all cursor-pointer">View My Work</motion.button>
    </section>
  )
}