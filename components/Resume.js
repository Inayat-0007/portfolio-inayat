function Resume() {
  try {
    const [isResumeLoading, setIsResumeLoading] = React.useState(false);
    
    // Google Drive file ID extracted from the shared link
    const GOOGLE_DRIVE_FILE_ID = '1aXGHHyIkfPMbsUaA6ywQI9DsL5Jn9yCP';
    const resumeViewUrl = `https://drive.google.com/file/d/${GOOGLE_DRIVE_FILE_ID}/preview`;
    const resumeDownloadUrl = `https://drive.google.com/uc?export=download&id=${GOOGLE_DRIVE_FILE_ID}`;

    const handleDownload = () => {
      window.open(resumeDownloadUrl, '_blank');
    };

    const handleViewFullscreen = () => {
      window.open(`https://drive.google.com/file/d/${GOOGLE_DRIVE_FILE_ID}/view`, '_blank');
    };

    return (
      <section 
        id="resume" 
        className="py-20 px-4"
        data-name="resume" 
        data-file="components/Resume.js"
      >
        <div className="max-w-7xl mx-auto mobile-padding">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="mobile-heading font-bold mb-4 sm:mb-6">
              My <span className="gradient-text">Resume</span>
            </h2>
            <p className="mobile-text text-gray-300 max-w-4xl mx-auto mb-8">
              View my complete professional background, education, and achievements. 
              Download a copy for your records or open in fullscreen for detailed reading.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={handleDownload}
                className="btn-primary flex items-center gap-2 w-full sm:w-auto"
                aria-label="Download resume PDF"
              >
                <div className="icon-download text-lg"></div>
                Download Resume
              </button>
              
              <button 
                onClick={handleViewFullscreen}
                className="flex items-center gap-2 text-white hover:text-[var(--accent-color)] transition-colors duration-300 w-full sm:w-auto justify-center py-3 px-6 rounded-full border border-white border-opacity-20 hover:bg-white hover:bg-opacity-10"
                aria-label="View resume in fullscreen"
              >
                <div className="icon-maximize text-lg"></div>
                View Fullscreen
              </button>
            </div>
          </div>

          {/* Resume Viewer */}
          <div className="max-w-4xl mx-auto">
            <div className="project-card overflow-hidden">
              <div className="p-4 sm:p-6 bg-white bg-opacity-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">
                    Resume Preview
                  </h3>
                  <div className="flex gap-2">
                    <button 
                      onClick={handleViewFullscreen}
                      className="w-8 h-8 rounded bg-white bg-opacity-10 hover:bg-opacity-20 flex items-center justify-center transition-colors"
                      title="Open in fullscreen"
                    >
                      <div className="icon-external-link text-sm text-white"></div>
                    </button>
                    <button 
                      onClick={handleDownload}
                      className="w-8 h-8 rounded bg-white bg-opacity-10 hover:bg-opacity-20 flex items-center justify-center transition-colors"
                      title="Download PDF"
                    >
                      <div className="icon-download text-sm text-white"></div>
                    </button>
                  </div>
                </div>
                
                <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                  {GOOGLE_DRIVE_FILE_ID === 'YOUR_GOOGLE_DRIVE_FILE_ID_HERE' ? (
                    <div className="h-96 flex flex-col items-center justify-center text-center p-8">
                      <div className="icon-file-text text-4xl text-gray-400 mb-4"></div>
                      <h4 className="text-lg font-semibold text-gray-700 mb-2">
                        Resume Upload Required
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed max-w-md">
                        To display your resume here, please follow these steps:
                      </p>
                      <div className="mt-4 text-left text-sm text-gray-600 space-y-2 max-w-md">
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-[var(--primary-color)]">1.</span>
                          <span>Upload your resume PDF to Google Drive</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-[var(--primary-color)]">2.</span>
                          <span>Set sharing permissions to "Anyone with the link can view"</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-[var(--primary-color)]">3.</span>
                          <span>Copy the file ID from the Google Drive URL</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-[var(--primary-color)]">4.</span>
                          <span>Replace "YOUR_GOOGLE_DRIVE_FILE_ID_HERE" in Resume.js</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                      <iframe
                        src={resumeViewUrl}
                        className="w-full h-96 md:h-[600px] border-0"
                        title="Resume Preview"
                        loading="lazy"
                        onLoad={() => setIsResumeLoading(false)}
                        onError={() => setIsResumeLoading(false)}
                      />
                      {/* Fallback for iframe restrictions */}
                      <div className="absolute bottom-4 left-4 right-4 bg-blue-500 bg-opacity-90 text-white p-3 rounded-lg text-sm">
                        💡 If the resume doesn't display, click "View Fullscreen" or "Download" to access it directly from Google Drive.
                      </div>
                    </div>
                  )}
                  
                  {isResumeLoading && (
                    <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary-color)] mx-auto mb-2"></div>
                        <p className="text-gray-600 text-sm">Loading resume...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Resume Highlights */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center p-6 project-card">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] flex items-center justify-center mx-auto mb-4">
                <div className="icon-briefcase text-xl text-white"></div>
              </div>
              <h4 className="font-semibold text-white mb-2">Experience</h4>
              <p className="text-gray-300 text-sm">6 months internship experience</p>
            </div>
            
            <div className="text-center p-6 project-card">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] flex items-center justify-center mx-auto mb-4">
                <div className="icon-graduation-cap text-xl text-white"></div>
              </div>
              <h4 className="font-semibold text-white mb-2">Education</h4>
              <p className="text-gray-300 text-sm">MCA in progress, BCA with 8.46 CGPA</p>
            </div>
            
            <div className="text-center p-6 project-card">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] flex items-center justify-center mx-auto mb-4">
                <div className="icon-award text-xl text-white"></div>
              </div>
              <h4 className="font-semibold text-white mb-2">Achievements</h4>
              <p className="text-gray-300 text-sm">10+ projects, 3 certifications completed</p>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Resume component error:', error);
    return null;
  }
}