import React from &#39;react&#39;;
import { Helmet } from &#39;react-helmet-async&#39;;
import { ArrowLeft, Settings } from &#39;lucide-react&#39;;

const SiteViewer = ($2) => {
  const { content, settings, theme } = site;

  // Apply theme-specific styles
  const getThemeStyles = () => {
    const baseStyles = {
      fontFamily: settings.fontFamily,
      &#39;--primary-color&#39;: settings.primaryColor,
      &#39;--secondary-color&#39;: settings.secondaryColor,
    };

    switch (theme) {
      case &#39;modern&#39;:
        return {
          ...baseStyles,
          background: &#39;linear-gradient(135deg, #667eea 0%, #764ba2 100%)&#39;,
          color: &#39;#ffffff&#39;,
        };
      case &#39;minimal&#39;:
        return {
          ...baseStyles,
          background: &#39;#ffffff&#39;,
          color: &#39;#1a1a1a&#39;,
        };
      case &#39;classic&#39;:
        return {
          ...baseStyles,
          background: &#39;#f8f9fa&#39;,
          color: &#39;#2c3e50&#39;,
        };
      case &#39;dark&#39;:
        return {
          ...baseStyles,
          background: &#39;#1a1a1a&#39;,
          color: &#39;#ffffff&#39;,
        };
      default:
        return baseStyles;
    }
  };

  const renderSection = (section, index) => {
    const sectionStyles = {
      padding: &#39;4rem 0&#39;,
      borderBottom: &#39;1px solid rgba(255,255,255,0.1)&#39;,
    };

    switch (section.type) {
      case &#39;hero&#39;:
        return (
          <section key={index} style={sectionStyles} className=&quot;text-center&quot;>
            <div className=&quot;max-w-4xl mx-auto px-4&quot;>
              <h1
                className=&quot;text-5xl md:text-7xl font-bold mb-6&quot;
                style={{ color: settings.primaryColor }}
              >
                {section.title}
              </h1>
              {section.subtitle && (
                <h2 className=&quot;text-2xl md:text-3xl font-light mb-8 opacity-90&quot;>
                  {section.subtitle}
                </h2>
              )}
              <p className=&quot;text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto&quot;>
                {section.content}
              </p>
            </div>
          </section>
        );

      case &#39;about&#39;:
        return (
          <section key={index} style={sectionStyles} className=&quot;bg-white bg-opacity-10&quot;>
            <div className=&quot;max-w-4xl mx-auto px-4&quot;>
              <h2
                className=&quot;text-4xl font-bold mb-8 text-center&quot;
                style={{ color: settings.primaryColor }}
              >
                {section.title}
              </h2>
              <div className=&quot;grid md:grid-cols-2 gap-12 items-center&quot;>
                <div>
                  <p className=&quot;text-lg leading-relaxed&quot;>{section.content}</p>
                </div>
                <div className=&quot;text-center&quot;>
                  <div
                    className=&quot;w-64 h-64 mx-auto rounded-full opacity-20&quot;
                    style={{ backgroundColor: settings.primaryColor }}
                  ></div>
                </div>
              </div>
            </div>
          </section>
        );

      case &#39;projects&#39;:
        return (
          <section key={index} style={sectionStyles}>
            <div className=&quot;max-w-6xl mx-auto px-4&quot;>
              <h2
                className=&quot;text-4xl font-bold mb-12 text-center&quot;
                style={{ color: settings.primaryColor }}
              >
                {section.title}
              </h2>
              <p className=&quot;text-xl text-center mb-12 max-w-3xl mx-auto&quot;>{section.content}</p>
              <div className=&quot;grid md:grid-cols-3 gap-8&quot;>
                {[1, 2, 3].map((project) => (
                  <div
                    key={project}
                    className=&quot;bg-white bg-opacity-10 rounded-lg p-6 hover:bg-opacity-20 transition-all&quot;
                  >
                    <div
                      className=&quot;w-full h-48 rounded-lg mb-4 opacity-30&quot;
                      style={{ backgroundColor: settings.secondaryColor }}
                    ></div>
                    <h3 className=&quot;text-xl font-semibold mb-2&quot;>Project {project}</h3>
                    <p className=&quot;opacity-80&quot;>Amazing project description goes here.</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case &#39;posts&#39;:
        return (
          <section key={index} style={sectionStyles}>
            <div className=&quot;max-w-4xl mx-auto px-4&quot;>
              <h2
                className=&quot;text-4xl font-bold mb-12 text-center&quot;
                style={{ color: settings.primaryColor }}
              >
                {section.title}
              </h2>
              <p className=&quot;text-xl text-center mb-12 max-w-3xl mx-auto&quot;>{section.content}</p>
              <div className=&quot;space-y-8&quot;>
                {[1, 2, 3].map((post) => (
                  <article
                    key={post}
                    className=&quot;bg-white bg-opacity-10 rounded-lg p-8 hover:bg-opacity-20 transition-all&quot;
                  >
                    <h3 className=&quot;text-2xl font-semibold mb-4&quot;>Blog Post {post}</h3>
                    <p className=&quot;text-lg leading-relaxed mb-4&quot;>
                      This is a sample blog post content. In a real application, this would contain
                      actual blog content with rich formatting and images.
                    </p>
                    <div className=&quot;flex items-center text-sm opacity-70&quot;>
                      <span>Published on {new Date().toLocaleDateString()}</span>
                      <span className=&quot;mx-2&quot;>•</span>
                      <span>5 min read</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );

      case &#39;contact&#39;:
        return (
          <section key={index} style={sectionStyles}>
            <div className=&quot;max-w-4xl mx-auto px-4&quot;>
              <h2
                className=&quot;text-4xl font-bold mb-12 text-center&quot;
                style={{ color: settings.primaryColor }}
              >
                {section.title}
              </h2>
              <div className=&quot;grid md:grid-cols-2 gap-12&quot;>
                <div>
                  <h3 className=&quot;text-2xl font-semibold mb-6&quot;>Get in Touch</h3>
                  <p className=&quot;text-lg leading-relaxed mb-8&quot;>{section.content}</p>
                  <div className=&quot;space-y-4&quot;>
                    <div className=&quot;flex items-center&quot;>
                      <div
                        className=&quot;w-4 h-4 rounded-full mr-3&quot;
                        style={{ backgroundColor: settings.primaryColor }}
                      ></div>
                      <span>contact@example.com</span>
                    </div>
                    <div className=&quot;flex items-center&quot;>
                      <div
                        className=&quot;w-4 h-4 rounded-full mr-3&quot;
                        style={{ backgroundColor: settings.primaryColor }}
                      ></div>
                      <span>+1 (555) 123-4567</span>
                    </div>
                    <div className=&quot;flex items-center&quot;>
                      <div
                        className=&quot;w-4 h-4 rounded-full mr-3&quot;
                        style={{ backgroundColor: settings.primaryColor }}
                      ></div>
                      <span>123 Main St, City, State 12345</span>
                    </div>
                  </div>
                </div>
                <div>
                  <form className=&quot;space-y-4&quot;>
                    <input
                      type=&quot;text&quot;
                      placeholder=&quot;Your Name&quot;
                      className=&quot;w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50&quot;
                    />
                    <input
                      type=&quot;email&quot;
                      placeholder=&quot;Your Email&quot;
                      className=&quot;w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50&quot;
                    />
                    <textarea
                      placeholder=&quot;Your Message&quot;
                      rows={5}
                      className=&quot;w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50&quot;
                    ></textarea>
                    <button
                      type=&quot;submit&quot;
                      className=&quot;w-full px-6 py-3 rounded-lg font-semibold transition-all&quot;
                      style={{
                        backgroundColor: settings.primaryColor,
                        color: &#39;#ffffff&#39;,
                      }}
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return (
          <section key={index} style={sectionStyles}>
            <div className=&quot;max-w-4xl mx-auto px-4&quot;>
              <h2 className=&quot;text-3xl font-bold mb-6&quot; style={{ color: settings.primaryColor }}>
                {section.title}
              </h2>
              <p className=&quot;text-lg leading-relaxed&quot;>{section.content}</p>
            </div>
          </section>
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>{content.title}</title>
        <meta name=&quot;description&quot; content={content.description} />
        <meta name=&quot;theme-color&quot; content={settings.primaryColor} />
        <link
          href={`https://fonts.googleapis.com/css2?family=${settings.fontFamily.replace(&#39; &#39;, &#39;+&#39;)}:wght@300;400;500;600;700&display=swap`}
          rel=&quot;stylesheet&quot;
        />
      </Helmet>

      <div style={getThemeStyles()} className=&quot;min-h-screen&quot;>
        {/* Navigation */}
        <nav className=&quot;fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-20 backdrop-blur-sm&quot;>
          <div className=&quot;max-w-7xl mx-auto px-4 py-4&quot;>
            <div className=&quot;flex items-center justify-between&quot;>
              <div className=&quot;flex items-center space-x-4&quot;>
                <a
                  href=&quot;/admin&quot;
                  className=&quot;flex items-center space-x-2 text-white hover:text-gray-300 transition-colors&quot;
                >
                  <ArrowLeft size={20} />
                  <span>Back to Admin</span>
                </a>
              </div>
              <div className=&quot;flex items-center space-x-4&quot;>
                <h1 className=&quot;text-xl font-semibold&quot;>{content.title}</h1>
                <button className=&quot;p-2 text-white hover:text-gray-300 transition-colors&quot;>
                  <Settings size={20} />
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className=&quot;pt-20&quot;>
          {content.sections.map((section, index) => renderSection(section, index))}
        </main>

        {/* Footer */}
        <footer className=&quot;bg-black bg-opacity-20 py-8 mt-16&quot;>
          <div className=&quot;max-w-4xl mx-auto px-4 text-center&quot;>
            <p className=&quot;opacity-70&quot;>
              © {new Date().getFullYear()} {content.title}. Powered by SuggestlyG4Plus.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default SiteViewer;
