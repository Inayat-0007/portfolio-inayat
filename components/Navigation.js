function Navigation({ activeSection }) {
  try {
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    const [scrollError, setScrollError] = React.useState(false);

    React.useEffect(() => {
      let ticking = false;
      let scrollHandler;
      
      try {
        scrollHandler = () => {
          if (!ticking) {
            requestAnimationFrame(() => {
              try {
                setIsScrolled(window.scrollY > 50);
              } catch (error) {
                console.error('Scroll state update error:', error);
                setScrollError(true);
              }
              ticking = false;
            });
            ticking = true;
          }
        };

        if (typeof window !== 'undefined' && window.addEventListener) {
          window.addEventListener('scroll', scrollHandler, { passive: true });
        }
      } catch (error) {
        console.error('Navigation scroll listener setup failed:', error);
        setScrollError(true);
      }

      return () => {
        if (scrollHandler && typeof window !== 'undefined' && window.removeEventListener) {
          window.removeEventListener('scroll', scrollHandler);
        }
      };
    }, []);

    const scrollToSection = React.useCallback((sectionId) => {
      try {
        if (!sectionId || typeof sectionId !== 'string') {
          console.error('Invalid section ID:', sectionId);
          return;
        }

        const element = document.getElementById(sectionId);
        if (element && typeof element.scrollIntoView === 'function') {
          element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start',
            inline: 'nearest'
          });
          setIsMobileMenuOpen(false);
        } else {
          console.warn(`Section element not found: ${sectionId}`);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } catch (error) {
        console.error('Scroll to section failed:', error);
        try {
          window.location.hash = `#${sectionId}`;
          setIsMobileMenuOpen(false);
        } catch (fallbackError) {
          console.error('Fallback scroll failed:', fallbackError);
        }
      }
    }, []);

    const navItems = [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'resume', label: 'Resume' },
      { id: 'contact', label: 'Contact' }
    ];

    return (
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'
        }`}
        data-name="navigation" 
        data-file="components/Navigation.js"
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <button
              onClick={() => scrollToSection('home')}
              className="text-lg sm:text-xl md:text-2xl font-bold gradient-text hover:opacity-80 transition-opacity py-2"
              aria-label="Go to homepage"
            >
              <span className="hidden sm:inline">Inayat Hussain</span>
              <span className="sm:hidden">IH</span>
            </button>
            
            <div className="hidden md:flex space-x-6 lg:space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-all duration-300 hover:text-[var(--accent-color)] px-2 py-1 rounded ${
                    activeSection === item.id ? 'text-[var(--accent-color)]' : 'text-white'
                  }`}
                  aria-label={`Navigate to ${item.label} section`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <button
              className="md:hidden p-3 rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors touch-manipulation"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <div className={`icon-${isMobileMenuOpen ? 'x' : 'menu'} text-xl text-white`}></div>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden glass-effect mt-2 rounded-lg border border-white border-opacity-20">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors hover:bg-white hover:bg-opacity-10 first:rounded-t-lg last:rounded-b-lg ${
                    activeSection === item.id ? 'text-[var(--accent-color)]' : 'text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </nav>
      </header>
    );
  } catch (error) {
    console.error('Navigation component error:', error);
    return null;
  }
}
