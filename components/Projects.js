function Projects() {
  try {
    const projects = [
      {
        title: 'MemeGenius',
        description: 'AI-powered meme generator with custom templates, text styling, and canvas editing. Features Drake memes, trending topics, and local storage for meme history.',
        image: 'https://app.trickle.so/storage/public/images/usr_159d3f4d60000001/6839321c-afdd-4ee2-9e82-28371342f4f5.png',
        tech: ['JavaScript', 'HTML5', 'CSS3', 'Canvas API', 'Bootstrap'],
        link: 'https://meme-genius-inayat.netlify.app/',
        github: 'https://github.com/Inayat-0007/MemeGenius.git'
      },
      {
        title: 'Serenity Sphere',
        description: 'Digital oasis for mindful relaxation with personalized experiences, gentle animations, soothing sounds, and calming visuals tailored to your mood.',
        image: 'https://app.trickle.so/storage/public/images/usr_159d3f4d60000001/c318e7fb-752f-4f00-aabd-660f8a561e21.png',
        tech: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind'],
        link: 'https://serenityshpere-by-inayat.netlify.app/',
        github: 'https://github.com/Inayat-0007/serenity-sphere-By-INAYAT-HUSSAIN.git'
      },
      {
        title: 'Jai K Bio Agritake',
        description: 'Comprehensive corporate website for agricultural company specializing in premium bio fertilizers and organic products. Modern design with complete digital presence and customer engagement.',
        image: 'https://app.trickle.so/storage/public/images/usr_159d3f4d60000001/3c94bbcf-bbcb-4a9e-9d1e-5b89ac960fbd.png',
        tech: ['React.js', 'TypeScript', 'Tailwind', 'Node.js', 'RESTful APIs'],
        link: 'https://jai-k-bio-agritake.netlify.app/',
        github: 'https://github.com/Inayat-0007/Jai-K-Bio-Agritake.git'
      },
      {
        title: 'LNCT College Website',
        description: 'Modern, responsive college website with AI-powered chatbot using Hugging Face API. Built with MERN stack, styled with Tailwind CSS and animated with Framer Motion.',
        image: 'https://app.trickle.so/storage/public/images/usr_159d3f4d60000001/75fd224e-6cf5-4359-b7ca-85625126a874.png',
        tech: ['MERN Stack', 'Tailwind', 'MongoDB', 'Supabase', 'AI Chatbot'],
        link: 'https://lnctmcainayatproject.netlify.app/',
        github: 'https://github.com/Inayat-0007/LNCT_BHOPAL_FINAL_WEBSITE_PROTOTYPE_INAYAT.git'
      }
    ];

    return (
      <section 
        id="projects" 
        className="py-20 px-4"
        data-name="projects" 
        data-file="components/Projects.js"
      >
        <div className="max-w-7xl mx-auto mobile-padding">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="mobile-heading font-bold mb-4 sm:mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="mobile-text text-gray-300 max-w-4xl mx-auto">
              A showcase of my recent work, demonstrating expertise across 
              different technologies and industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="project-card group overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image}
                    alt={`${project.title} - Portfolio Project`}
                    className="w-full h-48 sm:h-56 md:h-64 object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    width="600"
                    height="400"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  
                  {/* Project Links Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center hover:bg-opacity-30 transition-all duration-300"
                      aria-label={`View ${project.title} project`}
                    >
                      <div className="icon-external-link text-xl text-white"></div>
                    </a>
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center hover:bg-opacity-30 transition-all duration-300"
                      aria-label={`View ${project.title} source code`}
                    >
                      <div className="icon-github text-xl text-white"></div>
                    </a>
                  </div>
                </div>
                
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-white">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm sm:text-base text-gray-300 mb-3 sm:mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="text-xs bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] text-white px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
            >
              Let's Work Together
            </button>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Projects component error:', error);
    return null;
  }
}
