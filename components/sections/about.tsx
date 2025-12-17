"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-32 relative scanlines" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.div
              className="text-primary font-mono text-sm mb-2 neon-text"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              {"<PROFILE_DATA>"}
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold neon-text">ABOUT_ME</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-none overflow-hidden glass border-2 border-primary/30 neon-border holographic">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                <Image
                  src="https://images.guns.lol/7e4f997207d5590e10a4f681e6b178fa69684458/9qr93K.jpg"
                  alt="Adib Al Noman Tasin"
                  width={500}
                  height={500}
                  className="object-cover w-full h-full mix-blend-lighten"
                  crossOrigin="anonymous"
                />
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />
              </div>
              <div
                className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/40 rounded-full blur-3xl"
                style={{ boxShadow: "0 0 60px rgba(0, 255, 255, 0.4)" }}
              />
              <div
                className="absolute -top-8 -left-8 w-32 h-32 bg-accent/40 rounded-full blur-3xl"
                style={{ boxShadow: "0 0 60px rgba(255, 0, 255, 0.4)" }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <p className="text-lg text-foreground/70 leading-relaxed font-mono">
                {">"} I'm a passionate full-stack developer with over 5 years of experience building modern web
                applications. I specialize in React, Next.js, and Node.js, creating seamless user experiences that
                combine beautiful design with robust functionality.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed font-mono">
                {">"} My journey in web development started with a curiosity about how things work on the internet.
                Today, I help businesses and individuals bring their ideas to life through clean, maintainable code and
                thoughtful design decisions.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed font-mono">
                {">"} When I'm not coding, you'll find me exploring new technologies, contributing to open-source
                projects, or sharing knowledge with the developer community.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="glass p-6 rounded-none border border-primary/30 neon-border holographic"
                >
                  <div className="text-5xl font-bold text-primary mb-2 neon-text font-mono">50+</div>
                  <div className="text-sm text-muted-foreground font-mono">PROJECTS_COMPLETED</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  className="glass p-6 rounded-none border border-accent/30 holographic"
                  style={{ boxShadow: "0 0 20px rgba(255, 0, 255, 0.2)" }}
                >
                  <div
                    className="text-5xl font-bold text-accent mb-2 font-mono"
                    style={{ textShadow: "0 0 10px rgba(255, 0, 255, 0.5)" }}
                  >
                    5+
                  </div>
                  <div className="text-sm text-muted-foreground font-mono">YEARS_EXPERIENCE</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
