'use client'

import { motion } from 'framer-motion'
import { Code, Database, Settings, Globe } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code className="h-6 w-6" />,
      skills: [
        { name: "JavaScript", level: 90 },
        { name: "Python", level: 85 },
        { name: "C/C++", level: 80 },
        { name: "HTML/CSS", level: 95 }
      ]
    },
    {
      title: "Frameworks & Libraries",
      icon: <Globe className="h-6 w-6" />,
      skills: [
        { name: "React", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "Node.js", level: 80 },
        { name: "Express", level: 75 },
        { name: "Electron.js", level: 70 }
      ]
    },
    {
      title: "Databases & Tools",
      icon: <Database className="h-6 w-6" />,
      skills: [
        { name: "MongoDB", level: 80 },
        { name: "Git", level: 85 },
        { name: "DBMS", level: 75 },
        { name: "Web Development", level: 90 }
      ]
    },
    {
      title: "Core Concepts",
      icon: <Settings className="h-6 w-6" />,
      skills: [
        { name: "RESTful APIs", level: 85 },
        { name: "Responsive Design", level: 90 },
        { name: "State Management", level: 85 },
        { name: "Performance Optimization", level: 80 }
      ]
    }
  ]

  return (
    <section id="skills" className="section-padding bg-gradient-to-br from-emerald-50 via-cyan-50 to-blue-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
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
              <span className="bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Technical Skills
              </span>
            </h2>
            <div className="w-40 h-2 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full shadow-lg"></div>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-emerald-200 dark:hover:border-emerald-400"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-emerald-600 p-2 bg-emerald-100 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: skillIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                                        <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-sm text-emerald-600 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 shadow-inner">
                       <motion.div
                         initial={{ width: 0 }}
                         whileInView={{ width: `${skill.level}%` }}
                         transition={{ duration: 1, delay: 0.5 + skillIndex * 0.1 }}
                         viewport={{ once: true }}
                         className="bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 h-2 rounded-full shadow-sm"
                       ></motion.div>
                     </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12"
        >
                      <div className="bg-gradient-to-r from-emerald-50 via-cyan-50 to-blue-50 dark:from-emerald-900/20 dark:via-cyan-900/20 dark:to-blue-900/20 rounded-xl p-8 border border-emerald-200 dark:border-emerald-400/30 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Additional Skills & Expertise
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Browser Extensions",
                "AI Integration",
                "Chrome DevTools",
                "Cross-browser Testing",
                "UI/UX Design",
                "Performance Optimization",
                "Web Scraping",
                "Real-time Communication"
              ].map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-white/20 dark:border-slate-700/50 hover:border-emerald-200 dark:hover:border-emerald-400"
                >
                  <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills 