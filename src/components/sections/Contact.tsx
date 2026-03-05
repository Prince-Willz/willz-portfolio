"use client"
import { contactData } from "@/data/contact"
import { motion } from "framer-motion"

export default function Contact() {
  return (
  <section className="py-32 max-w-7xl mx-auto px-6" id="contact">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
      <div>
        <motion.p 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-gold tracking-widest uppercase text-sm mb-4" >{contactData.label}</motion.p>

      <motion.h2 
      initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      className="text-4xl md:text-5xl font-black font-display text-text-primary mb-4">{contactData.headline}</motion.h2>

        <motion.p 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-text-muted leading-relaxed mb-8">{contactData.subheadline}</motion.p>

        <motion.a 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="text-gold hover:text-gold-muted transition-colors text-lg block mb-8" href={`mailto:${contactData.email}`}>{contactData.email}</motion.a>

        <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="flex gap-4">
         {contactData.socials.map((social, index) => (
            <a className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-background transition-all" key={index} href={social.url}>{social.name}</a>
          ))}
        </motion.div>
      </div>

      <motion.div 
      initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      className="flex flex-col gap-4">
        <input className="bg-surface border border-gold/20 px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors" placeholder="Your Name" />
        <input className="bg-surface border border-gold/20 px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors" placeholder="Your Email" />
        <textarea 
          rows={6}
          placeholder="Your Message"
          className="resize-none bg-surface border border-gold/20 px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors"
        />
        <button className="px-8 py-4 bg-gold text-background font-bold hover:bg-gold-muted transition-all cursor-pointer">Send Message</button>
      </motion.div>
    </div>
  </section>
)
}