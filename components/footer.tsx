"use client"

import { Github, Mail, Twitter, Instagram } from "lucide-react"
import { motion } from "framer-motion"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-primary/20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          style={{ boxShadow: "0 0 100px rgba(0, 255, 255, 0.2)" }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          style={{ boxShadow: "0 0 100px rgba(255, 0, 255, 0.2)" }}
        />
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground font-mono">
              <span className="text-primary">{">"}</span> © {currentYear} Adib Al Noman Tasin. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground mt-1 font-mono">
              Built with Next.js, Tailwind CSS, and Framer Motion
            </p>
          </div>

          <div className="flex gap-4">
            <motion.a
              href="https://github.com/n1s4t"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-none glass border border-primary/30 neon-border hover:bg-primary/20 transition-colors"
              aria-label="GitHub"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github className="w-5 h-5 text-primary" />
            </motion.a>
            <motion.a
              href="https://twitter.com/n1s4t"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-none glass border border-primary/30 neon-border hover:bg-primary/20 transition-colors"
              aria-label="Twitter"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Twitter className="w-5 h-5 text-primary" />
            </motion.a>
            <motion.a
              href="https://instagram.com/n1s4t"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-none glass border border-primary/30 neon-border hover:bg-primary/20 transition-colors"
              aria-label="Instagram"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Instagram className="w-5 h-5 text-primary" />
            </motion.a>
            <motion.a
              href="mailto:nisatbaba2@gmail.com"
              className="p-2 rounded-none glass border border-primary/30 neon-border hover:bg-primary/20 transition-colors"
              aria-label="Email"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Mail className="w-5 h-5 text-primary" />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  )
}
