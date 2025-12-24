'use client';

const skills = [
  { name: 'React & Next.js', level: 95, color: 'from-blue-500 to-cyan-500' },
  { name: 'TypeScript', level: 90, color: 'from-blue-600 to-blue-800' },
  { name: 'Tailwind CSS', level: 95, color: 'from-teal-500 to-cyan-500' },
  { name: 'UI/UX Design', level: 85, color: 'from-purple-500 to-pink-500' },
  { name: 'Node.js', level: 80, color: 'from-green-500 to-emerald-500' },
  { name: 'Figma', level: 90, color: 'from-purple-600 to-purple-800' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I use to bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-2 flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-800">{skill.name}</span>
                <span className="text-sm font-medium text-gray-500">{skill.level}%</span>
              </div>
              <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional skills badges */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Also Familiar With</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Docker', 'AWS', 'PostgreSQL', 'GraphQL', 'Git', 'Vercel', 'Animation', 'Testing'].map(
              (tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 glass rounded-full text-gray-700 font-medium hover:shadow-lg transition-shadow"
                >
                  {tool}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
