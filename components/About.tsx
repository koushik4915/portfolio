'use client'

import { motion } from 'framer-motion'
import { User, Code, Target, Award } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Modern Technologies",
      description: "Expert in React, Next.js, and modern JavaScript frameworks"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Problem Solver",
      description: "Passionate about creating efficient, user-friendly solutions"
    },
    {
      icon: <User className="h-6 w-6" />,
      title: "User-Centric",
      description: "Focused on delivering exceptional user experiences"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Quality Driven",
      description: "Committed to writing clean, maintainable code"
    }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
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
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full shadow-lg"></div>
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Motivated and detail-oriented Frontend Developer
            </h3>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                I am a passionate Frontend Developer with a solid foundation in HTML, CSS, and JavaScript, 
                and hands-on experience in React, Next.js, and Node.js. Currently pursuing a BSc (Hons) 
                in Agriculture at Teerthanker Mahaveer University.
              </p>
              
              <p>
                My journey in web development started with a curiosity to build things that make a difference. 
                I believe in creating applications that are not only functional but also provide an exceptional 
                user experience.
              </p>
              
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source 
                projects, or working on personal projects that challenge my skills and creativity.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-3 p-6 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-white/95 dark:hover:bg-slate-800/95 border border-white/20 dark:border-slate-700/50"
                >
                  <div className="text-primary-600 mt-1">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Stats/Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Personal Info */}
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-white/20 dark:border-slate-700/50">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Personal Information</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Name:</span>
                  <span className="font-medium text-gray-900 dark:text-white">Gantyada Koushik</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Email:</span>
                  <span className="font-medium text-gray-900 dark:text-white">gantyadakoushik@gmail.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Phone:</span>
                  <span className="font-medium text-gray-900 dark:text-white">+91 7456027939</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Location:</span>
                  <span className="font-medium text-gray-900 dark:text-white">India</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Education:</span>
                  <span className="font-medium text-gray-900 dark:text-white">BSc (Hons) Agriculture</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
                          <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-blue-500 to-purple-500 text-white p-6 rounded-xl text-center shadow-lg"
                >
                  <div className="text-3xl font-bold mb-2">2+</div>
                  <div className="text-sm opacity-90">Years Experience</div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 rounded-xl text-center shadow-lg"
                >
                  <div className="text-3xl font-bold mb-2">10+</div>
                  <div className="text-sm opacity-90">Projects Completed</div>
                </motion.div>
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About 