"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    alert("Message sent! (This is a demo)")
  }

  return (
    <section id="contact" className="py-32 relative" ref={ref}>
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
              {"<CONTACT_INTERFACE>"}
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold neon-text">GET_IN_TOUCH</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <p className="text-lg text-muted-foreground leading-relaxed font-mono">
                {">"} I'm always interested in hearing about new projects and opportunities. Whether you have a question
                or just want to say hi, feel free to reach out!
              </p>

              <div className="space-y-6">
                <motion.div whileHover={{ x: 10 }} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-none glass border border-primary/30 neon-border flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-mono">EMAIL</p>
                    <a
                      href="mailto:nisatbaba2@gmail.com"
                      className="text-foreground hover:text-primary transition-colors font-mono"
                    >
                      nisatbaba2@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div whileHover={{ x: 10 }} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-none glass border border-primary/30 neon-border flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-mono">LOCATION</p>
                    <p className="text-foreground font-mono">San Francisco, CA</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <form
                onSubmit={handleSubmit}
                className="space-y-6 glass p-8 rounded-none border border-primary/30 neon-border holographic"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 font-mono text-primary">
                    NAME
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name..."
                    required
                    className="bg-background/50 border-primary/30 rounded-none font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 font-mono text-primary">
                    EMAIL
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    required
                    className="bg-background/50 border-primary/30 rounded-none font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 font-mono text-primary">
                    MESSAGE
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Your message..."
                    rows={5}
                    required
                    className="bg-background/50 border-primary/30 rounded-none font-mono"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-none cyber-button font-mono tracking-wider"
                >
                  {isSubmitting ? (
                    "[TRANSMITTING...]"
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      {"[SEND_MESSAGE]"}
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
