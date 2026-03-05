"use client"
import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-gold/20">

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 ">
        <a href="#" className="text-gold font-bold font-display text-xl">Willz</a>
        <ul className="hidden md:flex items-center gap-8" >
        
          <li><a href="#about" className="text-text-muted hover:text-gold transition-colors"  onClick={() => setIsOpen(false)}>About</a></li>

          <li><a href="#skills" className="text-text-muted hover:text-gold transition-colors"  onClick={() => setIsOpen(false)}>Skills</a></li>

          <li><a href="#projects" className="text-text-muted hover:text-gold transition-colors"  onClick={() => setIsOpen(false)}>Projects</a></li>

          <li><a href="#contact" className="text-text-muted hover:text-gold transition-colors" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
        <button className="md:hidden text-gold cursor-pointer" onClick={() => setIsOpen(!isOpen)}>Menu</button>
      </div>
      {isOpen && (
        <div className="md:hidden px-6 py-4 flex flex-col gap-4 border-t border-gold/20">
          <a href="#about" className="text-text-muted hover:text-gold transition-colors" onClick={() => setIsOpen(false)}>About</a>
          <a href="#skills" className="text-text-muted hover:text-gold transition-colors" onClick={() => setIsOpen(false)}>Skills</a>
          <a href="#projects" className="text-text-muted hover:text-gold transition-colors" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#contact" className="text-text-muted hover:text-gold transition-colors" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </motion.nav>
  )
}