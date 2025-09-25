function About() {
  try {
    const stats = [
      { number: '10+', label: 'Projects Completed' },
      { number: '6', label: 'Months Internship' },
      { number: '8.46', label: 'CGPA (BCA)' },
      { number: '3', label: 'Certifications' }
    ];

    return (
      <section 
        id="about" 
        className="py-20 px-4 relative"
        data-name="about" 
        data-file="components/About.js"
      >
        <div className="max-w-7xl mx-auto mobile-padding">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <h2 className="mobile-heading font-bold mb-4 sm:mb-6">
                <span className="gradient-text">About</span> Me
              </h2>
              
              <p className="mobile-text text-gray-300 mb-4 sm:mb-6 leading-relaxed">
                I'm a passionate MERN Stack Developer and AI Automation specialist with expertise 
                in building modern web applications. Currently pursuing Master's in Computer 
                Applications at LNCT Bhopal, I have hands-on experience in full-stack development, 
                AI workflows, and creating innovative digital solutions.
              </p>
              
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                With a Bachelor's degree in Computer Applications (CGPA: 8.46) and 6 months 
                internship experience at ATI Group of Technologies, I specialize in solving complex problems 
                using the latest web technologies. I'm passionate about AI automation, open-source 
                contributions, and continuous learning in emerging technologies.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="relative z-10">
                <img 
                  src="https://app.trickle.so/storage/public/images/usr_159d3f4d60000001/06a72743-67e3-4080-8b15-c69846d6c4b9.jpeg" 
                  alt="Inayat Hussain - MERN Stack Developer"
                  className="rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-sm lg:max-w-md mx-auto object-contain"
                  loading="lazy"
                  width="300"
                  height="400"
                  decoding="async"
                  sizes="(max-width: 640px) 300px, (max-width: 768px) 400px, 500px"
                />
              </div>
              
              {/* Decorative elements - smaller on mobile */}
              <div className="absolute top-2 -right-2 sm:top-4 sm:-right-4 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-40 sm:opacity-60 blur-xl"></div>
              <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 opacity-40 sm:opacity-60 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('About component error:', error);
    return null;
  }
}
