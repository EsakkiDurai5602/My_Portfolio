import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const { email, githubUrl, linkedinUrl } = portfolioData.personal;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validations
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ loading: false, success: false, error: 'Please fill in all fields.' });
      return;
    }

    if (formData.name.trim().length < 2) {
      setStatus({ loading: false, success: false, error: 'Name must be at least 2 characters.' });
      return;
    }

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ loading: false, success: false, error: 'Please enter a valid email address.' });
      return;
    }

    if (formData.message.trim().length < 10) {
      setStatus({ loading: false, success: false, error: 'Message must be at least 10 characters.' });
      return;
    }

    setStatus({ loading: true, success: false, error: null });

    try {
      // Use VITE_API_URL from environment variables if present, fallback to local proxy path
      const apiUrl = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      // Check if response is JSON to prevent "Unexpected token '<'" parsing crash
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Could not connect to the backend server. The backend API is not hosted or not reachable.');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong. Please try again.');
      }

      setStatus({
        loading: false,
        success: true,
        error: null
      });

      // Clear form
      setFormData({
        name: '',
        email: '',
        message: ''
      });

    } catch (err) {
      setStatus({
        loading: false,
        success: false,
        error: err.message || 'Failed to submit form. Please check if backend is running.'
      });
    }
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white sm:text-5xl">
            Contact Me
          </h2>
          <div className="h-1.5 w-16 bg-primary-600 dark:bg-primary-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-base sm:text-lg text-slate-500 dark:text-slate-400">
            Let's connect! I am actively looking for internships, entry-level opportunities, and interesting backend or full-stack projects to work on.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Direct Details Column (col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Get in Touch Directly
            </h3>
            
            <p className="text-slate-655 dark:text-slate-400 text-base leading-relaxed mb-6">
              Recruiters and hiring managers are welcome to email me, message me on LinkedIn, or inspect my repositories on GitHub. I typically respond to emails within 24 hours.
            </p>

            <div className="space-y-4">
              
              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-105 dark:bg-dark-card dark:hover:bg-slate-800 border border-gray-150 dark:border-dark-border/40 transition-colors"
              >
                <div className="p-2.5 bg-primary-50 dark:bg-primary-950/40 rounded-lg text-primary-600 dark:text-primary-400">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">
                    Email Me
                  </p>
                  <p className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-200 mt-1">
                    {email}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-105 dark:bg-dark-card dark:hover:bg-slate-800 border border-gray-150 dark:border-dark-border/40 transition-colors"
              >
                <div className="p-2.5 bg-primary-50 dark:bg-primary-950/40 rounded-lg text-primary-600 dark:text-primary-400">
                  <Linkedin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-455 dark:text-slate-500 uppercase tracking-wider">
                    LinkedIn Profile
                  </p>
                  <p className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-200 mt-1">
                    linkedin.com/in/esakki-durai-s
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-105 dark:bg-dark-card dark:hover:bg-slate-800 border border-gray-155 dark:border-dark-border/40 transition-colors"
              >
                <div className="p-2.5 bg-primary-50 dark:bg-primary-950/40 rounded-lg text-primary-600 dark:text-primary-400">
                  <Github className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-455 dark:text-slate-500 uppercase tracking-wider">
                    GitHub Profile
                  </p>
                  <p className="text-base sm:text-lg font-bold text-slate-855 dark:text-slate-200 mt-1">
                    github.com/EsakkiDurai5602
                  </p>
                </div>
              </a>

            </div>
          </div>

          {/* Form Column (col 7) */}
          <div className="lg:col-span-7 bg-gray-50 dark:bg-dark-card border border-gray-155 dark:border-dark-border/60 rounded-2xl p-6 sm:p-8">
            <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-semibold text-slate-550 dark:text-slate-450 uppercase tracking-wider mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3.5 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-bg text-slate-800 dark:text-white text-base focus:border-primary-500 transition-colors"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm font-semibold text-slate-550 dark:text-slate-450 uppercase tracking-wider mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="johndoe@example.com"
                  className="w-full px-4 py-3.5 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-bg text-slate-800 dark:text-white text-base focus:border-primary-500 transition-colors"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-semibold text-slate-550 dark:text-slate-450 uppercase tracking-wider mb-2"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  className="w-full px-4 py-3.5 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-bg text-slate-800 dark:text-white text-base focus:border-primary-500 transition-colors resize-none"
                  required
                ></textarea>
              </div>

              {/* Status Alert Panels */}
              {status.error && (
                <div className="flex items-center space-x-2.5 p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-rose-800 dark:text-rose-300 text-sm font-semibold">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <span>{status.error}</span>
                </div>
              )}

              {status.success && (
                <div className="flex items-center space-x-2.5 p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                  <span>Your message has been sent successfully. Thank you!</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status.loading}
                className="inline-flex items-center justify-center space-x-2 w-full bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white font-bold py-3.5 px-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 disabled:opacity-50 text-base sm:text-lg"
              >
                {status.loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
