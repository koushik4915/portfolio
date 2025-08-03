'use client'

import { motion } from 'framer-motion'
import { Download, Mail, Github, Linkedin, ArrowDown } from 'lucide-react'

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 sm:pt-0">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 overflow-hidden">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse-slow"></div>
        
        {/* Neon Glow Effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-primary-400/20 to-secondary-400/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-accent-400/20 to-primary-400/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        {/* Matrix-style Falling Characters */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-primary-400/60 dark:text-primary-300/60 font-mono text-sm"
              style={{
                left: `${10 + (i * 5) % 80}%`,
                top: '-20px',
              }}
              animate={{
                y: [0, 100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                delay: i * 0.2,
                ease: "linear"
              }}
            >
              {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'][i % 16]}
            </motion.div>
          ))}
        </div>

        {/* Glowing Orbs */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute rounded-full ${
                i % 3 === 0 ? 'bg-primary-400/40 shadow-lg shadow-primary-400/50' :
                i % 3 === 1 ? 'bg-secondary-400/40 shadow-lg shadow-secondary-400/50' :
                'bg-accent-400/40 shadow-lg shadow-accent-400/50'
              }`}
              style={{
                width: `${8 + i * 2}px`,
                height: `${8 + i * 2}px`,
                left: `${10 + i * 10}%`,
                top: `${20 + (i % 2) * 30}%`,
              }}
              animate={{
                y: [0, -30, 0],
                scale: [1, 1.2, 1],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3
              }}
            />
          ))}
        </div>

        {/* Electric Arcs */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-primary-400/60 to-transparent"
              style={{
                top: `${15 + i * 12}%`,
              }}
              animate={{
                x: [0, 100],
                opacity: [0, 1, 0],
                scaleY: [0.5, 2, 0.5],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5
              }}
            />
          ))}
        </div>

        {/* Floating Tech Icons */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-6 h-6 text-primary-400/30 dark:text-primary-300/30"
              style={{
                left: `${5 + (i * 8) % 90}%`,
                top: `${10 + (i * 7) % 80}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 8 + (i % 4),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </motion.div>
          ))}
        </div>

        {/* Pulsing Rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 border border-primary-400/20 rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-72 h-72 border border-secondary-400/20 rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeOut",
            delay: 1
          }}
        />

        {/* Glitch Effect Lines */}
        <div className="absolute inset-0">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-accent-400/40 to-transparent"
              style={{
                top: `${25 + i * 15}%`,
              }}
              animate={{
                x: [0, 100],
                opacity: [0, 1, 0],
                scaleY: [0.5, 3, 0.5],
              }}
              transition={{
                duration: 1.5 + i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.8
              }}
            />
          ))}
        </div>

        {/* Floating Particles with Glow */}
        <div className="absolute inset-0">
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute rounded-full ${
                i % 4 === 0 ? 'bg-primary-400/60 shadow-sm shadow-primary-400/50' :
                i % 4 === 1 ? 'bg-secondary-400/60 shadow-sm shadow-secondary-400/50' :
                i % 4 === 2 ? 'bg-accent-400/60 shadow-sm shadow-accent-400/50' :
                'bg-white/40 shadow-sm shadow-white/50'
              }`}
              style={{
                width: `${2 + (i % 3)}px`,
                height: `${2 + (i % 3)}px`,
                left: `${(i * 4) % 100}%`,
                top: `${(i * 3) % 100}%`,
              }}
              animate={{
                y: [0, -100, -200],
                x: [0, -20, 20],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 4 + (i % 3),
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeOut"
              }}
            />
          ))}
        </div>

        {/* Rotating Hexagons */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-12 h-12 border border-primary-400/30"
              style={{
                left: `${20 + i * 15}%`,
                top: `${40 + (i % 2) * 20}%`,
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              }}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        {/* Energy Waves */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-500/30 via-transparent to-transparent"
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scaleY: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-secondary-500/30 via-transparent to-transparent"
          animate={{
            opacity: [0.2, 0.6, 0.2],
            scaleY: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        {/* Animated Code Snippets */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Code Snippet 1 - React Component */}
          <motion.div
            className="absolute top-1/4 left-4 text-xs text-primary-400/30 dark:text-primary-300/30 font-mono opacity-60"
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <pre className="whitespace-pre">
{`const Hero = () => {
  return (
    <section>
      <h1>Developer</h1>
    </section>
  )
}`}
            </pre>
          </motion.div>

          {/* Code Snippet 2 - TypeScript Interface */}
          <motion.div
            className="absolute top-1/3 right-8 text-xs text-secondary-400/30 dark:text-secondary-300/30 font-mono opacity-60"
            animate={{
              y: [0, 15, 0],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          >
            <pre className="whitespace-pre">
{`interface Developer {
  name: string;
  skills: string[];
  experience: number;
}`}
            </pre>
          </motion.div>

          {/* Code Snippet 3 - JavaScript Function */}
          <motion.div
            className="absolute bottom-1/3 left-8 text-xs text-accent-400/30 dark:text-accent-300/30 font-mono opacity-60"
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4
            }}
          >
            <pre className="whitespace-pre">
{`function buildProject() {
  const tech = ['React', 'Node.js'];
  return tech.map(t => t);
}`}
            </pre>
          </motion.div>

          {/* Code Snippet 4 - CSS Animation */}
          <motion.div
            className="absolute bottom-1/4 right-4 text-xs text-purple-400/30 dark:text-purple-300/30 font-mono opacity-60"
            animate={{
              y: [0, 20, 0],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            <pre className="whitespace-pre">
{`.hero {
  animation: fadeIn 0.5s;
  background: linear-gradient();
}`}
            </pre>
          </motion.div>

          {/* Code Snippet 5 - API Call */}
          <motion.div
            className="absolute top-1/2 left-1/4 text-xs text-green-400/30 dark:text-green-300/30 font-mono opacity-60"
            animate={{
              y: [0, -15, 0],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3
            }}
          >
            <pre className="whitespace-pre">
{`fetch('/api/data')
  .then(res => res.json())
  .then(data => {
    console.log(data);
  });`}
            </pre>
          </motion.div>

          {/* Code Snippet 6 - Docker Config */}
          <motion.div
            className="absolute top-1/6 right-1/4 text-xs text-blue-400/30 dark:text-blue-300/30 font-mono opacity-60"
            animate={{
              y: [0, 10, 0],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 5
            }}
          >
            <pre className="whitespace-pre">
{`FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install`}
            </pre>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Greeting with Typewriter Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 sm:mb-6"
          >
            <span className="text-lg sm:text-xl text-primary-700 dark:text-primary-300 font-medium tracking-wider">Hello, I'm</span>
          </motion.div>

          {/* Name with Enhanced Gradient */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-8xl font-black mb-4 sm:mb-6"
          >
            <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 dark:from-primary-400 dark:via-secondary-400 dark:to-accent-400 bg-clip-text text-transparent drop-shadow-2xl">
              Gantyada Koushik
            </span>
          </motion.h1>

          {/* Animated Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-6 sm:mb-8"
          >
            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Full Stack Developer
            </h2>
            <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 mx-auto rounded-full"></div>
          </motion.div>

          {/* Enhanced Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-5xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light px-4"
          >
            Crafting digital experiences with modern technologies. 
            <span className="text-primary-700 dark:text-primary-300 font-medium"> React</span>, 
            <span className="text-secondary-700 dark:text-secondary-300 font-medium"> Next.js</span>, 
            <span className="text-accent-700 dark:text-accent-300 font-medium"> TypeScript</span>, and
            <span className="text-purple-600 dark:text-purple-400 font-medium"> Electron.js</span> enthusiast.
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            Completed BSc (Hons) in Agriculture while building cutting-edge web solutions.
          </motion.p>

          {/* Enhanced CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16 px-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#contact')}
              className="group relative bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-bold transition-all duration-300 flex items-center space-x-3 shadow-2xl hover:shadow-primary-500/25 w-full sm:w-auto"
            >
              <Mail className="h-5 w-5 sm:h-6 sm:w-6 group-hover:animate-bounce" />
              <span>Get In Touch</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://drive.google.com/file/d/1zE5wqxM6wWvw1cxZaLZZyszWKLzLHERS/view?usp=drive_link', '_blank')}
              className="group relative border-2 border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400 hover:bg-primary-600 hover:text-white px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-bold transition-all duration-300 flex items-center space-x-3 shadow-2xl hover:shadow-primary-400/25 w-full sm:w-auto"
            >
              <Download className="h-5 w-5 sm:h-6 sm:w-6 group-hover:animate-bounce" />
              <span>Download CV</span>
            </motion.button>
          </motion.div>

          {/* Enhanced Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex justify-center space-x-6 sm:space-x-8 mb-8 sm:mb-12"
          >
            <motion.a
              whileHover={{ scale: 1.2, y: -5, rotate: 360 }}
              href="https://github.com/koushik4915"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 dark:text-white hover:text-primary-400 transition-all duration-300 p-2 sm:p-3 rounded-full hover:bg-gray-100 dark:hover:bg-white/10"
            >
              <Github className="h-6 w-6 sm:h-7 sm:w-7" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, y: -5, rotate: 360 }}
              href="https://www.linkedin.com/in/koushik-gantyada-461009241/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 dark:text-white hover:text-primary-400 transition-all duration-300 p-2 sm:p-3 rounded-full hover:bg-gray-100 dark:hover:bg-white/10"
            >
              <Linkedin className="h-6 w-6 sm:h-7 sm:w-7" />
            </motion.a>
          </motion.div>

          {/* Enhanced Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2"
          >
            <motion.button
              onClick={() => scrollToSection('#about')}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-gray-900 dark:text-white hover:text-primary-400 transition-colors duration-300 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10"
            >
              <ArrowDown className="h-6 w-6 sm:h-8 sm:w-8" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero 