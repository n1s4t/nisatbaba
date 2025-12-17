"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const skills = [
  { name: "React / Next.js", level: 95, category: "FRONTEND" },
  { name: "TypeScript", level: 90, category: "FRONTEND" },
  { name: "Tailwind CSS", level: 92, category: "FRONTEND" },
  { name: "Node.js", level: 88, category: "BACKEND" },
  { name: "PostgreSQL", level: 85, category: "BACKEND" },
  { name: "MongoDB", level: 82, category: "BACKEND" },
  { name: "AWS / Vercel", level: 80, category: "DEVOPS" },
  { name: "Docker", level: 78, category: "DEVOPS" },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-32 relative" ref={ref}>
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
              {"<SKILL_MATRIX>"}
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold neon-text">EXPERTISE</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, rotate: 0.5 }}
                className="glass p-6 rounded-none border border-primary/20 neon-border holographic"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-lg font-mono">{skill.name}</h3>
                  <span className="text-sm text-primary font-mono neon-text">{skill.level}%</span>
                </div>
                <div className="relative h-2 bg-secondary/50 rounded-none overflow-hidden border border-primary/20">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: index * 0.1 + 0.5, ease: "easeOut" }}
                    className="absolute top-0 left-0 h-full rounded-none"
                    style={{
                      background: "linear-gradient(90deg, #00ffff, #ff00ff)",
                      boxShadow: "0 0 10px rgba(0, 255, 255, 0.5)",
                    }}
                  />
                </div>
                <div className="mt-2 text-xs text-muted-foreground font-mono">// {skill.category}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
