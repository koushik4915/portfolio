'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Globe, Zap, MessageSquare, Music } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: "AI News Agent",
      description: "Built an AI-powered news platform integrating Gemini API for summarization and NewsAPI for fetching articles. Features include user personalization, real-time updates via web scraping, and a news scheduler to email selected categories at user-defined times. Emphasizes responsive UI and efficient state handling.",
      technologies: ["Next.js", "Gemini API", "NewsAPI", "Node.js", "Web Scraping", "MongoDB"],
      features: [
        "AI-powered news summarization",
        "Real-time news updates",
        "Personalized news categories",
        "Email scheduling system",
        "Responsive design"
      ],
      github: "https://github.com/koushik4915/News-ai-agent",
      live: "#",
      icon: <Globe className="h-6 w-6" />
    },
    {
      title: "AI Chat Bot",
      description: "Developed a full-stack AI chatbot website with four AI assistants (Story Generator, Video Prompt Generator, Animated Character Generator, Song Lyric Designer) integrating Google's Gemini API. Features real-time streaming responses via Socket.IO, user authentication, and chat history management. Highlights real-time communication using Socket.IO for dynamic AI responses and a scalable, modular architecture for future growth.",
      technologies: ["Next.js", "Tailwind CSS", "Node.js", "MongoDB", "Socket.IO", "Gemini API"],
      features: [
        "Four specialized AI assistants",
        "Real-time streaming responses",
        "User authentication system",
        "Chat history management",
        "Scalable architecture"
      ],
      github: "https://github.com/koushik4915/ai-chatbot",
      live: "#",
      icon: <MessageSquare className="h-6 w-6" />
    }
  ]

  return (
    <section id="projects" className="section-padding bg-gradient-to-br from-red-50 via-pink-50 to-purple-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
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
              <span className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                Personal Projects
              </span>
            </h2>
            <div className="w-44 h-2 bg-gradient-to-r from-red-500 to-pink-500 mx-auto rounded-full shadow-lg"></div>
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl shadow-xl border border-white/20 dark:border-slate-700/50 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-red-200 dark:hover:border-red-400"
            >
              {/* Project Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="text-primary-600">
                    {project.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex space-x-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    <Github className="h-5 w-5" />
                    <span className="font-medium">Code</span>
                  </motion.a>
                </div>
              </div>

              {/* Project Features */}
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {project.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-2 text-gray-600 dark:text-gray-300"
                    >
                      <Zap className="h-4 w-4 text-primary-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
                      <div className="bg-gradient-to-r from-red-50 via-pink-50 to-purple-50 dark:from-red-900/20 dark:via-pink-900/20 dark:to-purple-900/20 rounded-xl p-8 border border-red-200 dark:border-red-400/30 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              More Projects Coming Soon!
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              I'm constantly working on new projects and learning new technologies. 
              Check out my GitHub for the latest updates and contributions.
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/koushik4915"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              <Github className="h-5 w-5" />
              <span>View All Projects</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects 