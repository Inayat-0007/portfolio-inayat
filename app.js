class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null, retryCount: 0 };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  handleRetry = () => {
    if (this.state.retryCount < 3) {
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null,
        retryCount: this.state.retryCount + 1
      });
    } else {
      window.location.reload();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-purple-900 text-white p-4">
          <div className="text-center max-w-md">
            <div className="icon-alert-circle text-6xl text-red-400 mb-6"></div>
            <h2 className="text-2xl font-bold mb-4">Oops! Something went wrong</h2>
            <p className="text-gray-300 mb-6">
              {this.state.retryCount < 3 
                ? "Don't worry, we can try to fix this." 
                : "Multiple attempts failed. Refreshing the page might help."}
            </p>
            <button 
              onClick={this.handleRetry}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
            >
              {this.state.retryCount < 3 ? 'Try Again' : 'Refresh Page'}
            </button>
            <details className="mt-6 text-left">
              <summary className="cursor-pointer text-gray-400 text-sm">Technical Details</summary>
              <pre className="mt-2 text-xs text-gray-500 overflow-auto">
                {this.state.error && this.state.error.toString()}
              </pre>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [activeSection, setActiveSection] = React.useState('home');
  const [isLoading, setIsLoading] = React.useState(true);
  const [performanceMetrics, setPerformanceMetrics] = React.useState({});

  React.useEffect(() => {
    try {
      // Performance monitoring
      if ('performance' in window && 'getEntriesByType' in performance) {
        const navigation = performance.getEntriesByType('navigation')[0];
        if (navigation) {
          setPerformanceMetrics({
            loadTime: Math.round(navigation.loadEventEnd - navigation.fetchStart),
            domReady: Math.round(navigation.domContentLoadedEventEnd - navigation.fetchStart)
          });
        }
      }

      // Intersection Observer for active section
      const observerOptions = {
        rootMargin: '-20% 0px -80% 0px',
        threshold: 0
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      }, observerOptions);

      // Observe sections with error handling
      const sections = ['home', 'about', 'skills', 'projects', 'resume', 'contact'];
      sections.forEach(sectionId => {
        try {
          const element = document.getElementById(sectionId);
          if (element) observer.observe(element);
        } catch (error) {
          console.error(`Failed to observe section ${sectionId}:`, error);
        }
      });

      setIsLoading(false);

      return () => {
        try {
          observer.disconnect();
        } catch (error) {
          console.error('Failed to disconnect observer:', error);
        }
      };
    } catch (error) {
      console.error('App initialization error:', error);
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  try {
    return (
      <React.StrictMode>
        <ErrorBoundary>
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <Navigation activeSection={activeSection} />
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Resume />
              <Contact />
            </main>
          </div>
        </ErrorBoundary>
      </React.StrictMode>
    );
  } catch (error) {
    console.error('App render error:', error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-900 text-white p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Application Error</h1>
          <p>Please refresh the page or contact support.</p>
        </div>
      </div>
    );
  }
}

// Mount app with error handling
try {
  const container = document.getElementById('root');
  if (container && typeof ReactDOM !== 'undefined' && ReactDOM.createRoot) {
    const root = ReactDOM.createRoot(container);
    root.render(React.createElement(App));
  } else {
    throw new Error('Required dependencies not loaded');
  }
} catch (error) {
  console.error('Failed to mount app:', error);
  const fallbackHTML = `
    <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; background: linear-gradient(135deg, #0f172a, #581c87); color: white; text-align: center; padding: 20px;">
      <div>
        <h1 style="font-size: 2rem; margin-bottom: 1rem;">Inayat Hussain</h1>
        <p style="margin-bottom: 2rem;">MERN Stack Developer & AI Expert</p>
        <a href="mailto:inayatinayat552000@gmail.com" style="color: #60a5fa; text-decoration: underline;">Contact Me</a>
      </div>
    </div>
  `;
  document.getElementById('root').innerHTML = fallbackHTML;
}