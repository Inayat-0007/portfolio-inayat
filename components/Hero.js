function Hero() {
  try {
    const [isVisible, setIsVisible] = React.useState(false);
    
    React.useEffect(() => {
      const timer = setTimeout(() => setIsVisible(true), 100);
      return () => clearTimeout(timer);
    }, []);

    const scrollToSection = React.useCallback((sectionId) => {
      try {
        const element = document.getElementById(sectionId);
        if (element && typeof element.scrollIntoView === 'function') {
          element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start',
            inline: 'nearest'
          });
        } else {
          console.warn(`Section not found: ${sectionId}`);
          window.location.hash = `#${sectionId}`;
        }
      } catch (error) {
        console.error(`Failed to scroll to ${sectionId}:`, error);
        window.location.hash = `#${sectionId}`;
      }
    }, []);

    const scrollToContact = () => scrollToSection('contact');
    const scrollToProjects = () => scrollToSection('projects');
    const scrollToAbout = () => scrollToSection('about');

    return (
      <section 
        id="home" 
        className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20"
        data-name="hero" 
        data-file="components/Hero.js"
      >
        {/* Background Elements - Mobile Optimized */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute top-1/4 left-1/4 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-10 sm:opacity-15 blur-2xl sm:blur-3xl"
            style={{ 
              transform: 'translateZ(0)',
              willChange: 'transform',
              animation: 'float 6s ease-in-out infinite'
            }}
          ></div>
          <div 
            className="absolute bottom-1/4 right-1/4 w-40 sm:w-56 md:w-80 h-40 sm:h-56 md:h-80 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 opacity-10 sm:opacity-15 blur-2xl sm:blur-3xl"
            style={{ 
              transform: 'translateZ(0)',
              willChange: 'transform',
              animation: 'float 6s ease-in-out infinite 2s'
            }}
          ></div>
        </div>

        <div className="text-center z-10 max-w-5xl mx-auto">
          <h1 className="mobile-hero-text font-bold mb-4 sm:mb-6 leading-tight">
            <span className="gradient-text block">MERN Stack</span>
            <span className="text-white block">Developer</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 leading-relaxed max-w-4xl mx-auto mobile-padding">
            <span className="block sm:inline">AI Automation & Workflows Expert</span>
            <span className="block mt-2 sm:mt-0 sm:ml-2">Building modern web applications with cutting-edge technologies.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mobile-padding">
            <button 
              onClick={scrollToContact}
              className="btn-primary w-full sm:w-auto min-h-[48px] touch-manipulation"
              aria-label="Contact Inayat Hussain"
            >
              Get In Touch
            </button>
            
            <button 
              onClick={scrollToProjects}
              className="flex items-center gap-2 text-white hover:text-[var(--accent-color)] transition-colors duration-300 w-full sm:w-auto justify-center py-3 px-4 rounded-lg hover:bg-white hover:bg-opacity-10 min-h-[48px] touch-manipulation"
              aria-label="View portfolio projects"
            >
              <span>View My Work</span>
              <div className="icon-arrow-right text-sm"></div>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={() => {
            const element = document.getElementById('about');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }}
          className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:opacity-80 transition-opacity"
          aria-label="Scroll to about section"
        >
          <div className="icon-chevron-down text-xl text-white opacity-60"></div>
        </button>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}
