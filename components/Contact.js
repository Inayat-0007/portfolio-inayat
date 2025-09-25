function Contact() {
  try {
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [submitStatus, setSubmitStatus] = React.useState('');

    const handleSubmit = async (e) => {
      e.preventDefault();
      setIsSubmitting(true);
      setSubmitStatus('');

      try {
        const form = e.target;
        const formData = new FormData(form);
        
        // First attempt with FormSubmit
        const response = await fetch('https://formsubmit.co/inayatinayat552000@gmail.com', {
          method: 'POST',
          body: formData
        });

        if (response.ok) {
          setSubmitStatus('success');
          form.reset();
          
          // Also create a backup mailto link as fallback
          const name = formData.get('name');
          const email = formData.get('email');
          const subject = formData.get('subject');
          const message = formData.get('message');
          
          const mailtoBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
          const mailtoLink = `mailto:inayatinayat552000@gmail.com?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;
          
          console.log('Backup mailto link:', mailtoLink);
        } else {
          setSubmitStatus('error');
        }
      } catch (error) {
        console.error('Form submission error:', error);
        setSubmitStatus('error');
        
        // Fallback to mailto on error
        const form = e.target;
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email'); 
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        const mailtoBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
        const mailtoLink = `mailto:inayatinayat552000@gmail.com?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;
        
        window.location.href = mailtoLink;
      } finally {
        setIsSubmitting(false);
      }
    };

    const contactInfo = [
      {
        icon: 'mail',
        label: 'Email',
        value: 'inayatinayat552000@gmail.com',
        link: 'mailto:inayatinayat552000@gmail.com'
      },
      {
        icon: 'phone',
        label: 'Phone',
        value: '+91 8595260860',
        link: 'tel:+918595260860'
      },
      {
        icon: 'map-pin',
        label: 'Location',
        value: 'Bhopal, India',
        link: '#'
      }
    ];

    const socialLinks = [
      { icon: 'github', link: 'https://github.com/Inayat-0007', label: 'GitHub' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/inayat-hussain-105a8834b', label: 'LinkedIn' },
      { icon: 'code', link: 'https://leetcode.com/inayathussain', label: 'LeetCode' },
      { icon: 'globe', link: '#', label: 'Portfolio' }
    ];

    return (
      <section 
        id="contact" 
        className="py-20 px-4 bg-black bg-opacity-20"
        data-name="contact" 
        data-file="components/Contact.js"
      >
        <div className="max-w-7xl mx-auto mobile-padding">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="mobile-heading font-bold mb-4 sm:mb-6">
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <p className="mobile-text text-gray-300 max-w-4xl mx-auto">
              Ready to bring your ideas to life? Let's discuss your next project 
              and create something amazing together.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Contact Form */}
            <div className="project-card p-4 sm:p-6 lg:p-8">
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-white">
                Send Me a Message
              </h3>
              
              <form 
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="_subject" value="New Portfolio Contact - Inayat Hussain" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value="https://inayat-portfolio.netlify.app/#contact" />
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-5 border border-white border-opacity-20 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent-color)] transition-colors duration-300 disabled:opacity-50"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-5 border border-white border-opacity-20 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent-color)] transition-colors duration-300 disabled:opacity-50"
                    />
                  </div>
                </div>
                
                <div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-5 border border-white border-opacity-20 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent-color)] transition-colors duration-300 disabled:opacity-50"
                  />
                </div>
                
                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-5 border border-white border-opacity-20 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent-color)] transition-colors duration-300 resize-none disabled:opacity-50"
                  ></textarea>
                </div>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="p-4 rounded-lg bg-green-500 bg-opacity-20 border border-green-500 border-opacity-30">
                    <p className="text-green-400 text-sm">
                      ✓ Message sent successfully! I'll get back to you soon. 
                      <br />
                      <span className="text-xs opacity-80">
                        Note: If you don't receive a confirmation, please contact me directly at inayatinayat552000@gmail.com
                      </span>
                    </p>
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="p-4 rounded-lg bg-red-500 bg-opacity-20 border border-red-500 border-opacity-30">
                    <p className="text-red-400 text-sm">
                      ✗ Form submission failed. Your email client should open as backup. 
                      <br />
                      <span className="text-xs opacity-80">
                        Or contact me directly: inayatinayat552000@gmail.com
                      </span>
                    </p>
                  </div>
                )}
                
                <div className="p-3 rounded-lg bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-30">
                  <p className="text-blue-300 text-xs">
                    💡 First-time FormSubmit users need to verify their email. Check your spam folder for verification emails.
                  </p>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 sm:space-y-8 mt-8 lg:mt-0">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-white">
                  Get in Touch
                </h3>
                
                <div className="space-y-4 sm:space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors duration-300"
                    >
                      <div className="w-12 h-12 rounded-full bg-white bg-opacity-10 flex items-center justify-center">
                        <div className={`icon-${info.icon} text-xl text-[var(--accent-color)]`}></div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">{info.label}</div>
                        <div className="font-medium">{info.value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-xl font-semibold mb-4 text-white">
                  Follow Me
                </h4>
                
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-white bg-opacity-10 backdrop-blur-sm flex items-center justify-center hover:bg-opacity-20 transition-all duration-300 transform hover:scale-110"
                      title={social.label}
                    >
                      <div className={`icon-${social.icon} text-xl text-white`}></div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Additional Info */}
              <div className="project-card p-6">
                <h4 className="text-lg font-semibold mb-3 text-white">
                  Let's Collaborate
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  I'm always excited to work on new projects and collaborate with 
                  creative minds. Whether you have a specific project in mind or 
                  just want to explore possibilities, I'd love to hear from you.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-16 pt-8 border-t border-white border-opacity-10">
            <p className="text-gray-400 text-sm">
              © 2025 Inayat Hussain. All rights reserved. Built with passion and precision.
            </p>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Contact component error:', error);
    return null;
  }
}
