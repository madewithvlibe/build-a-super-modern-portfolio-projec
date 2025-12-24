'use client';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce solution with real-time inventory and seamless checkout experience.',
    tags: ['Next.js', 'Stripe', 'Tailwind'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'SaaS Dashboard',
    description: 'Analytics dashboard with interactive charts and real-time data visualization.',
    tags: ['React', 'TypeScript', 'D3.js'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Mobile App Design',
    description: 'Complete UI/UX design for a fitness tracking mobile application.',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    gradient: 'from-green-500 to-teal-500',
  },
  {
    title: 'Portfolio Website',
    description: 'Clean and modern portfolio site with smooth animations and transitions.',
    tags: ['Next.js', 'Framer Motion', 'CSS'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'AI Chat Interface',
    description: 'Conversational AI interface with natural language processing capabilities.',
    tags: ['React', 'OpenAI', 'Node.js'],
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task management tool with drag-and-drop functionality.',
    tags: ['React', 'DnD Kit', 'Firebase'],
    gradient: 'from-pink-500 to-rose-500',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A selection of my recent work and personal projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>

              {/* Content */}
              <div className="relative z-10">
                <div className={`w-12 h-12 bg-gradient-to-br ${project.gradient} rounded-lg mb-4 flex items-center justify-center`}>
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>

                <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:gradient-text transition-all">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="mt-4 text-sm font-semibold text-gray-800 group-hover:gradient-text flex items-center gap-1">
                  View Project
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
