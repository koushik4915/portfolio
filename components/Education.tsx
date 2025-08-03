'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react'

const Education = () => {
  const education = [
    {
      institution: "Teerthanker Mahaveer University",
      degree: "Bachelor of Agriculture Sciences",
      duration: "July 2021 – May 2025",
      location: "Moradabad, U.P, India",
      cgpa: "8.5",
      description: "Currently pursuing BSc (Hons) in Agriculture while actively developing web applications and contributing to technology projects."
    },
    {
      institution: "Sri Sai Gayatri Junior College",
      degree: "Intermediate",
      duration: "July 2017 – May 2019",
      location: "Vizianagaram, A.P, India",
      cgpa: "8.77",
      description: "Completed intermediate education with strong academic performance, laying the foundation for higher studies."
    }
  ]

  return (
    <section id="education" className="section-padding bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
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
              <span className="bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <div className="w-24 h-2 bg-gradient-to-r from-green-500 to-teal-500 mx-auto rounded-full shadow-lg"></div>
          </motion.div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative mb-8"
            >
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200"></div>
              
              {/* Timeline Dot */}
              <div className="absolute left-6 top-8 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>

              <div className="ml-16">
                <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-300 hover:border-green-200 dark:hover:border-green-400">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <div className="flex items-center space-x-3 mb-4 lg:mb-0">
                      <GraduationCap className="h-6 w-6 text-primary-600" />
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {edu.institution}
                        </h3>
                        <p className="text-lg font-semibold text-primary-600">
                          {edu.degree}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-primary-600 font-medium">
                      <Award className="h-4 w-4" />
                      <span>CGPA: {edu.cgpa}</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                      <Calendar className="h-4 w-4" />
                      <span>{edu.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                      <MapPin className="h-4 w-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Additional Information */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="bg-gradient-to-r from-green-50 via-teal-50 to-blue-50 dark:from-green-900/20 dark:via-teal-900/20 dark:to-blue-900/20 rounded-xl p-8 border border-green-200 dark:border-green-400/30 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Continuous Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-3xl mx-auto">
                While pursuing my degree in Agriculture, I've maintained a strong focus on technology and web development. 
                This unique combination allows me to bring diverse perspectives to problem-solving and innovation.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold gradient-text mb-2">4+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Years of Learning</div>
                </div>
                <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold gradient-text mb-2">8.5+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Average CGPA</div>
                </div>
                <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold gradient-text mb-2">2</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Fields of Study</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Education 