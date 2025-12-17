"use client"

import { motion } from "framer-motion"
import { ArrowDown, Github, Mail, Twitter, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function Hero() {
  const words = ["Developer", "Designer", "Creator", "Innovator"]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden scanlines">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse"
          style={{ boxShadow: "0 0 100px rgba(0, 255, 255, 0.3)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse"
          style={{
            boxShadow: "0 0 100px rgba(255, 0, 255, 0.3)",
            animationDelay: "1s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-pulse"
          style={{
            boxShadow: "0 0 150px rgba(0, 200, 255, 0.2)",
            animationDelay: "0.5s",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            className="text-sm md:text-base text-primary mb-4 tracking-widest font-mono neon-text"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            {"<SYSTEM_ONLINE />"}
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6 neon-text text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            style={{
              background: "linear-gradient(135deg, #00ffff 0%, #ff00ff 50%, #00ffff 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              backgroundSize: "200% 200%",
              animation: "gradientShift 3s ease infinite",
            }}
          >
            ADIB AL NOMAN TASIN
          </motion.h1>

          <motion.div
            className="text-2xl md:text-4xl text-foreground/80 mb-8 h-12 flex items-center justify-center font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="mr-2 text-primary">&gt;</span>
            <AnimatedText words={words} />
            <span className="animate-pulse text-primary">_</span>
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Crafting next-generation digital experiences with cutting-edge technology. Building the future, one pixel at
            a time.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Button size="lg" className="rounded-none cyber-button font-mono tracking-wider" asChild>
              <a href="#contact">{"[INITIALIZE_CONTACT]"}</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-none border-2 border-primary/50 bg-transparent hover:bg-primary/10 font-mono tracking-wider neon-border"
              asChild
            >
              <a href="#projects">{"[VIEW_PROJECTS]"}</a>
            </Button>
          </motion.div>

          <motion.div
            className="flex gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <motion.a
              href="https://github.com/n1s4t"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 0 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-none glass hover:bg-primary/20 transition-all border border-primary/30 neon-border"
            >
              <Github className="w-6 h-6 text-primary" />
            </motion.a>
            <motion.a
              href="https://twitter.com/n1s4t"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 0 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-none glass hover:bg-primary/20 transition-all border border-primary/30 neon-border"
            >
              <Twitter className="w-6 h-6 text-primary" />
            </motion.a>
            <motion.a
              href="https://instagram.com/n1s4t"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 0 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-none glass hover:bg-primary/20 transition-all border border-primary/30 neon-border"
            >
              <Instagram className="w-6 h-6 text-primary" />
            </motion.a>
            <motion.a
              href="mailto:nisatbaba2@gmail.com"
              whileHover={{ scale: 1.1, rotate: 0 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-none glass hover:bg-primary/20 transition-all border border-primary/30 neon-border"
            >
              <Mail className="w-6 h-6 text-primary" />
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        >
          <ArrowDown className="w-6 h-6 text-primary neon-text" />
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </section>
  )
}

function AnimatedText({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [words.length])

  return (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="text-primary font-bold neon-text"
    >
      {words[index]}
    </motion.span>
  )
}
