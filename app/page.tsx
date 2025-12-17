'use client'

import { motion } from 'framer-motion'
import { Code2, Briefcase, Mail, Github, Linkedin, ExternalLink, Award, Layers } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const skills = [
    { name: 'React', level: 90, category: 'Framework' },
    { name: 'Angular', level: 85, category: 'Framework' },
    { name: 'TypeScript', level: 88, category: 'Language' },
    { name: 'JavaScript', level: 92, category: 'Language' },
    { name: 'HTML/CSS', level: 95, category: 'Core' },
    { name: 'Tailwind CSS', level: 90, category: 'Styling' },
    { name: 'Next.js', level: 85, category: 'Framework' },
    { name: 'Redux/NgRx', level: 82, category: 'State Management' },
    { name: 'REST APIs', level: 88, category: 'Integration' },
    { name: 'Git', level: 87, category: 'Tools' },
  ]

  const projects = [
    {
      title: 'E-Commerce Platform',
      tech: 'React, Redux, Tailwind CSS',
      description: 'Built a scalable e-commerce platform with shopping cart, payment integration, and admin dashboard',
      highlights: ['50K+ monthly users', 'Reduced load time by 40%']
    },
    {
      title: 'Corporate Dashboard',
      tech: 'Angular, RxJS, Material UI',
      description: 'Developed enterprise dashboard for data visualization and real-time analytics',
      highlights: ['Real-time data updates', 'Complex state management']
    },
    {
      title: 'Social Media App',
      tech: 'Next.js, React, Firebase',
      description: 'Created a social networking platform with real-time messaging and content sharing',
      highlights: ['10K+ registered users', 'Real-time notifications']
    },
    {
      title: 'Project Management Tool',
      tech: 'Angular, TypeScript, Node.js',
      description: 'Built collaborative project management tool with task tracking and team collaboration features',
      highlights: ['Team collaboration', 'Drag-and-drop interface']
    }
  ]

  const experience = [
    {
      role: 'Frontend Developer',
      company: 'Tech Solutions Inc.',
      period: '2022 - Present',
      description: 'Leading frontend development for web applications using React and Angular',
      achievements: [
        'Architected and built 5+ production applications',
        'Improved application performance by 45%',
        'Mentored junior developers and conducted code reviews'
      ]
    },
    {
      role: 'Junior Frontend Developer',
      company: 'Digital Innovations Ltd.',
      period: '2021 - 2022',
      description: 'Developed responsive web applications and maintained existing codebases',
      achievements: [
        'Converted legacy jQuery code to modern React',
        'Implemented responsive designs for mobile devices',
        'Collaborated with UX team to improve user experience'
      ]
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Frontend Dev
            </motion.div>
            <div className="hidden md:flex gap-8">
              <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
              <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
              <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
              <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
              <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="mb-6">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Code2 size={64} className="text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Frontend Developer
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4">
              3 Years Experience in React & Angular
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              Passionate about building beautiful, responsive, and user-friendly web applications
              with modern frameworks and best practices
            </p>
            <div className="flex gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:shadow-lg transition-shadow"
              >
                <Mail size={20} />
                Get In Touch
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="bg-white dark:bg-slate-800 text-gray-800 dark:text-white px-8 py-3 rounded-full font-semibold border-2 border-gray-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                View Projects
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white dark:bg-slate-900">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                  I'm a dedicated Frontend Developer with 3 years of professional experience
                  crafting modern web applications. My expertise spans across React and Angular,
                  allowing me to build scalable and maintainable solutions.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                  I focus on writing clean, efficient code and creating intuitive user interfaces
                  that provide exceptional user experiences. I'm constantly learning and staying
                  updated with the latest frontend technologies and best practices.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 mb-2">3+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                  </div>
                  <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
                  </div>
                  <div className="p-4 bg-green-50 dark:bg-slate-800 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">50K+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Lines of Code</div>
                  </div>
                  <div className="p-4 bg-orange-50 dark:bg-slate-800 rounded-lg">
                    <div className="text-3xl font-bold text-orange-600 mb-2">100%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Client Satisfaction</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <Award className="text-blue-600 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold mb-2">Clean Code Advocate</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Strong believer in writing maintainable, documented, and testable code
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <Layers className="text-purple-600 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold mb-2">Modern Frameworks</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Expert in React, Angular, and modern JavaScript ecosystem
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <Briefcase className="text-green-600 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold mb-2">Team Collaboration</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Experienced in Agile methodologies and cross-functional team collaboration
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-4 text-center">Technical Skills</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              Proficient in modern frontend technologies and frameworks with hands-on experience
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md"
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{skill.category}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.05 }}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 h-2.5 rounded-full"
                    />
                  </div>
                  <div className="text-right mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {skill.level}%
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-white dark:bg-slate-900">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-4 text-center">Work Experience</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              Professional journey building enterprise-level applications
            </p>
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-800 p-8 rounded-lg shadow-md border border-gray-100 dark:border-slate-700"
                >
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                      <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">{exp.company}</p>
                    </div>
                    <span className="text-gray-600 dark:text-gray-400 font-medium mt-2 md:mt-0">{exp.period}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">▹</span>
                        <span className="text-gray-700 dark:text-gray-300">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-4 text-center">Featured Projects</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              A selection of projects showcasing my expertise in React and Angular
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden border border-gray-100 dark:border-slate-700"
                >
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <Code2 size={80} className="text-white opacity-50" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-blue-600 dark:text-blue-400 text-sm font-semibold mb-3">{project.tech}</p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                    <div className="space-y-2 mb-4">
                      {project.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                    <button className="flex items-center gap-2 text-blue-600 hover:text-purple-600 transition-colors font-semibold">
                      View Details
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white dark:bg-slate-900">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              I'm always open to discussing new projects, opportunities, or collaborations.
              Feel free to reach out!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:developer@example.com"
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                <Mail size={24} />
                developer@example.com
              </motion.a>
            </div>
            <div className="flex gap-6 justify-center">
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-gray-100 dark:bg-slate-800 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Github size={28} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-gray-100 dark:bg-slate-800 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Linkedin size={28} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-200 dark:border-slate-800">
        <div className="container mx-auto max-w-6xl text-center text-gray-600 dark:text-gray-400">
          <p>© 2024 Frontend Developer Portfolio. Built with React & Next.js</p>
        </div>
      </footer>
    </main>
  )
}
