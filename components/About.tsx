'use client';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="animate-slideInLeft">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-gray-200 rounded-2xl h-96 flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <svg className="w-32 h-32 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="text-gray-500 mt-4">Your Photo Here</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="animate-slideInRight">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              About Me
            </h2>
            <div className="space-y-4 text-gray-600 text-lg">
              <p>
                I&apos;m a passionate creative developer with over 5 years of experience in crafting stunning digital experiences. My work combines clean code with beautiful design.
              </p>
              <p>
                I specialize in modern web technologies and love bringing ideas to life through thoughtful design and interactive experiences.
              </p>
              <p>
                When I&apos;m not coding, you can find me exploring new design trends, contributing to open-source projects, or sipping coffee while sketching new ideas.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 glass rounded-xl">
                <div className="text-3xl font-bold gradient-text-blue">50+</div>
                <div className="text-sm text-gray-600 mt-1">Projects</div>
              </div>
              <div className="text-center p-4 glass rounded-xl">
                <div className="text-3xl font-bold gradient-text-blue">5+</div>
                <div className="text-sm text-gray-600 mt-1">Years Exp</div>
              </div>
              <div className="text-center p-4 glass rounded-xl">
                <div className="text-3xl font-bold gradient-text-blue">30+</div>
                <div className="text-sm text-gray-600 mt-1">Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
