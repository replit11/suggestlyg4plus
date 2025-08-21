import React, { useState, useEffect } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import { Menu, X, ChevronDown, Search, Bell, User } from &#39;lucide-react&#39;;

const NavBar = ($2) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener(&#39;scroll&#39;, handleScroll);
    return () => window.removeEventListener(&#39;scroll&#39;, handleScroll);
  }, []);

  const navItems = [
    {
      label: &#39;Products&#39;,
      href: &#39;#products&#39;,
      dropdown: [
        { label: &#39;AI Content Studio&#39;, href: &#39;#ai-content&#39; },
        { label: &#39;Audio Equalizer&#39;, href: &#39;#audio-eq&#39; },
        { label: &#39;Video Production&#39;, href: &#39;#video-production&#39; },
        { label: &#39;Quantum Computing&#39;, href: &#39;#quantum&#39; },
      ],
    },
    { label: &#39;Features&#39;, href: &#39;#features&#39; },
    { label: &#39;Pricing&#39;, href: &#39;#pricing&#39; },
    { label: &#39;About&#39;, href: &#39;#about&#39; },
    { label: &#39;Contact&#39;, href: &#39;#contact&#39; },
  ];

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? &#39;bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200&#39;
          : &#39;bg-transparent&#39;
      }`}
    >
      <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8&quot;>
        <div className=&quot;flex justify-between items-center h-16&quot;>
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className=&quot;flex-shrink-0&quot;
          >
            <a href=&quot;/&quot; className=&quot;flex items-center space-x-2&quot;>
              <div className=&quot;w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center&quot;>
                <span className=&quot;text-white font-bold text-sm&quot;>S</span>
              </div>
              <span className=&quot;text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent&quot;>
                Suggestly
              </span>
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <div className=&quot;hidden md:flex items-center space-x-8&quot;>
            {navItems.map((item, index) => (
              <div key={index} className=&quot;relative&quot;>
                {item.dropdown ? (
                  <div>
                    <button
                      onClick={() => toggleDropdown(index)}
                      className=&quot;flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium&quot;
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === index ? &#39;rotate-180&#39; : &#39;&#39;
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {activeDropdown === index && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className=&quot;absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2&quot;
                        >
                          {item.dropdown.map((dropdownItem, dropdownIndex) => (
                            <a
                              key={dropdownIndex}
                              href={dropdownItem.href}
                              className=&quot;block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200&quot;
                            >
                              {dropdownItem.label}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className=&quot;text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium&quot;
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Right side actions */}
          <div className=&quot;hidden md:flex items-center space-x-4&quot;>
            <button className=&quot;p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200&quot;>
              <Search className=&quot;w-5 h-5&quot; />
            </button>
            <button className=&quot;p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 relative&quot;>
              <Bell className=&quot;w-5 h-5&quot; />
              <span className=&quot;absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full&quot;></span>
            </button>
            <button className=&quot;p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200&quot;>
              <User className=&quot;w-5 h-5&quot; />
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className=&quot;bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200&quot;
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className=&quot;md:hidden&quot;>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className=&quot;p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200&quot;
            >
              {isOpen ? <X className=&quot;w-6 h-6&quot; /> : <Menu className=&quot;w-6 h-6&quot; />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: &#39;auto&#39; }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className=&quot;md:hidden bg-white border-t border-gray-200&quot;
          >
            <div className=&quot;px-4 py-2 space-y-1&quot;>
              {navItems.map((item, index) => (
                <div key={index}>
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(index)}
                        className=&quot;w-full flex items-center justify-between px-3 py-2 text-left text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-200&quot;
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            activeDropdown === index ? &#39;rotate-180&#39; : &#39;&#39;
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {activeDropdown === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: &#39;auto&#39; }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className=&quot;ml-4 space-y-1&quot;
                          >
                            {item.dropdown.map((dropdownItem, dropdownIndex) => (
                              <a
                                key={dropdownIndex}
                                href={dropdownItem.href}
                                className=&quot;block px-3 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition-colors duration-200&quot;
                              >
                                {dropdownItem.label}
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className=&quot;block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-200&quot;
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              ))}

              <div className=&quot;pt-4 border-t border-gray-200&quot;>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className=&quot;w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium&quot;
                >
                  Get Started
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavBar;
