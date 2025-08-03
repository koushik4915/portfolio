'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Building } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      company: "Growstack AI",
      position: "Full Stack Engineer",
      duration: "April 2023 – Present",
      location: "Remote",
      type: "Full-time",
      achievements: [
        "Developed and maintained browser extensions across Chrome, Firefox, and Edge platforms with seamless AI integration",
        "Architected and implemented microservices backend solutions handling complex data processing and API integrations",
        "Built and deployed AI agents and workflow automation solutions for enhanced user productivity",
        "Designed intelligent chatbot assistants within browser extensions for real-time, context-aware support",
        "Optimized extension performance and resolved cross-browser compatibility issues ensuring consistent user experience",
        "Collaborated with UI/UX teams to enhance interface responsiveness and user interaction workflows",
        "Led cross-platform deployment strategies addressing platform-specific challenges and requirements",
        "Implemented scalable microservices architecture supporting high-traffic applications and real-time data processing"
      ],
      technologies: ["JavaScript", "TypeScript", "React", "Node.js", "Microservices", "Chrome Extensions", "Firefox Extensions", "Edge Extensions", "AI/ML", "API Development", "Docker", "AWS"]
    }
  ]

  return (
    <section id="experience" className="section-padding bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-600 bg-clip-text text-transparent">
                Work Experience
              </span>
            </h2>
            <div className="w-40 h-2 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full shadow-lg"></div>
          </motion.div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200"></div>
              
              {/* Timeline Dot */}
              <div className="absolute left-6 top-8 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>

              <div className="ml-16 mb-12">
                {/* Company Header */}
                <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-300 hover:border-purple-200 dark:hover:border-purple-400">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {exp.position}
                      </h3>
                      <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-300 mb-2">
                        <div className="flex items-center space-x-1">
                          <Building className="h-4 w-4" />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-primary-600 font-medium">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <motion.li
                          key={achievementIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: achievementIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start space-x-2 text-gray-600 dark:text-gray-300"
                        >
                          <span className="text-primary-600 mt-1.5">•</span>
                          <span className="leading-relaxed">{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Future Opportunity */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="bg-gradient-to-r from-purple-50 via-pink-50 to-yellow-50 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-yellow-900/20 rounded-xl p-8 border border-purple-200 dark:border-purple-400/30 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Looking for New Opportunities
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                I'm always open to new challenges and opportunities to grow my skills and contribute to exciting projects.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const element = document.querySelector('#contact')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200"
              >
                Let's Connect
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Experience 