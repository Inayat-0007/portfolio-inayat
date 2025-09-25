function Skills() {
  try {
    const skillCategories = [
      {
        title: 'Frontend Development',
        icon: 'code',
        skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind']
      },
      {
        title: 'Backend & Database',
        icon: 'server',
        skills: ['Node.js', 'Express.js', 'MongoDB', 'Supabase', 'Python', 'APIs']
      },
      {
        title: 'AI & Automation',
        icon: 'bot',
        skills: ['n8n AI Agents', 'ChatGPT', 'DeepSeek', 'Grok', 'AI Workflows', 'Automation']
      },
      {
        title: 'Tools & Platforms',
        icon: 'wrench',
        skills: ['GitHub', 'VSCode', 'Replit', 'LeetCode', 'Netlify', 'TypeScript']
      }
    ];

    return (
      <section 
        id="skills" 
        className="py-20 px-4 bg-black bg-opacity-20"
        data-name="skills" 
        data-file="components/Skills.js"
      >
        <div className="max-w-7xl mx-auto mobile-padding">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="mobile-heading font-bold mb-4 sm:mb-6">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="mobile-text text-gray-300 max-w-4xl mx-auto">
              A diverse toolkit of technologies and design principles that enable 
              me to create exceptional digital experiences from concept to deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="project-card p-4 sm:p-6 text-center group hover:bg-white hover:bg-opacity-5"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <div className={`icon-${category.icon} text-lg sm:text-2xl text-white`}></div>
                </div>
                
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">
                  {category.title}
                </h3>
                
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex}
                      className="text-sm text-gray-300 bg-white bg-opacity-5 rounded-full py-2 px-3 hover:bg-opacity-10 transition-all duration-300"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills Bar */}
          <div className="mt-12 sm:mt-16 text-center">
            <h3 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8 text-white">
              Core Competencies
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
              {[
                { skill: 'MERN Stack Development', level: '90%' },
                { skill: 'AI Automation', level: '85%' },
                { skill: 'Problem Solving', level: '95%' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-lg font-medium text-white mb-2">
                    {item.skill}
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] h-2 rounded-full transition-all duration-1000"
                      style={{ width: item.level }}
                    ></div>
                  </div>
                  <div className="text-sm text-gray-400 mt-1">
                    {item.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Skills component error:', error);
    return null;
  }
}
