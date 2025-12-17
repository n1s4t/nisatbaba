"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const projects = [
  {
    title: "E-COMMERCE_PLATFORM",
    description:
      "Full-stack e-commerce solution with payment integration, admin dashboard, and real-time inventory management.",
    image: "/modern-ecommerce-interface.png",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "AI_CONTENT_GENERATOR",
    description:
      "AI-powered content creation tool using OpenAI API with custom prompts and content optimization features.",
    image: "/ai-content-dashboard.png",
    tags: ["React", "OpenAI", "Node.js", "MongoDB"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "TASK_MANAGEMENT_APP",
    description:
      "Collaborative task management platform with real-time updates, team workspaces, and analytics dashboard.",
    image: "/task-management-app.png",
    tags: ["Next.js", "Supabase", "WebSocket", "TypeScript"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "SOCIAL_MEDIA_DASHBOARD",
    description:
      "Analytics dashboard aggregating data from multiple social media platforms with custom reporting features.",
    image: "/social-media-analytics-dashboard.png",
    tags: ["React", "Chart.js", "Express", "Redis"],
    github: "https://github.com",
    demo: "https://example.com",
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-32 relative" ref={ref}>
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
              {"<PROJECT_ARCHIVE>"}
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold neon-text">FEATURED_WORK</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass rounded-none overflow-hidden group border border-primary/20 neon-border holographic"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-300" />
                  <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-balance font-mono neon-text">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-pretty font-mono text-sm">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-none bg-primary/10 text-primary border border-primary/30 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-none bg-transparent border-primary/50 hover:bg-primary/10 font-mono neon-border"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        CODE
                      </a>
                    </Button>
                    <Button size="sm" className="rounded-none cyber-button font-mono" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        DEMO
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
