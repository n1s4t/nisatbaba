"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, GraduationCap } from "lucide-react"

const experiences = [
  {
    type: "work",
    title: "Senior Full-Stack Developer",
    company: "Tech Solutions Inc.",
    period: "2022 - Present",
    description:
      "Leading development of scalable web applications, mentoring junior developers, and implementing best practices across the team.",
    achievements: [
      "Reduced page load time by 60% through optimization",
      "Led migration to Next.js 14 and React Server Components",
      "Mentored 5 junior developers",
    ],
  },
  {
    type: "work",
    title: "Full-Stack Developer",
    company: "Digital Agency Co.",
    period: "2020 - 2022",
    description:
      "Developed client projects ranging from e-commerce platforms to custom web applications using modern JavaScript frameworks.",
    achievements: [
      "Delivered 20+ client projects on time and under budget",
      "Implemented CI/CD pipelines reducing deployment time by 70%",
      "Built reusable component library used across projects",
    ],
  },
  {
    type: "education",
    title: "Bachelor of Computer Science",
    company: "University of Technology",
    period: "2016 - 2020",
    description: "Focused on software engineering, algorithms, and web development. Graduated with honors.",
    achievements: ["GPA: 3.8/4.0", "Dean's List all semesters", "Computer Science Club President"],
  },
  {
    type: "work",
    title: "Junior Web Developer",
    company: "Startup Labs",
    period: "2019 - 2020",
    description: "Built responsive web interfaces and worked on full-stack features for a SaaS platform.",
    achievements: [
      "Implemented responsive design system",
      "Reduced bug count by 40% through testing",
      "Collaborated with design team on UI/UX improvements",
    ],
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.div
              className="text-primary font-mono text-sm mb-2 neon-text"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              {"<TIMELINE_DATA>"}
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold neon-text">EXPERIENCE</h2>
          </div>

          <div className="relative">
            <div
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px"
              style={{
                background: "linear-gradient(to bottom, #00ffff, #ff00ff, #00ffff)",
                boxShadow: "0 0 10px rgba(0, 255, 255, 0.5)",
              }}
            />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className="absolute left-8 md:left-1/2 w-4 h-4 -ml-2 rounded-full border-2 border-primary"
                  style={{
                    background: "linear-gradient(135deg, #00ffff, #ff00ff)",
                    boxShadow: "0 0 20px rgba(0, 255, 255, 0.8), 0 0 40px rgba(255, 0, 255, 0.4)",
                  }}
                />

                <motion.div
                  whileHover={{ scale: 1.02, rotate: 0.5 }}
                  className={`glass p-6 rounded-none ml-20 md:ml-0 md:w-5/12 border border-primary/30 neon-border holographic ${
                    index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    {exp.type === "work" ? (
                      <Briefcase className="w-5 h-5 text-primary" />
                    ) : (
                      <GraduationCap className="w-5 h-5 text-accent" />
                    )}
                    <span className="text-sm text-muted-foreground font-mono">{exp.period}</span>
                  </div>

                  <h3 className="text-xl font-bold mb-1 text-balance font-mono">{exp.title}</h3>
                  <p className="text-primary font-medium mb-3 font-mono neon-text">{exp.company}</p>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-pretty text-sm">{exp.description}</p>

                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start font-mono">
                        <span className="text-accent mr-2">{">"}</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
