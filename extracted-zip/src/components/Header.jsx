import React, { useState, useEffect } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import { Link, useLocation } from &#39;react-router-dom&#39;;
import { Crown, Menu, X, ChevronDown, User, Shield, Zap } from &#39;lucide-react&#39;;
import UltraPremiumLogo from &#39;./UltraPremiumLogo&#39;;

const Header = ($2) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isQuantumDropdownOpen, setIsQuantumDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener(&#39;scroll&#39;, handleScroll);
    return () => window.removeEventListener(&#39;scroll&#39;, handleScroll);
  }, []);

  const navigation = [
    { name: &#39;Home&#39;, href: &#39;/&#39; },
    { name: &#39;Services&#39;, href: &#39;/services&#39; },
    { name: &#39;Features&#39;, href: &#39;/features&#39; },
    { name: &#39;Certifications&#39;, href: &#39;/certifications&#39; },
    { name: &#39;Pricing&#39;, href: &#39;/pricing&#39; },
    { name: &#39;Contact&#39;, href: &#39;/contact&#39; },
    { name: &#39;Dashboard&#39;, href: &#39;/dashboard&#39; },
    { name: &#39;Site Manager&#39;, href: &#39;/admin&#39; },
    { name: &#39;Performance&#39;, href: &#39;/performance&#39; },
    { name: &#39;External View&#39;, href: &#39;/external&#39; },
  ];

  const quantumFeatures = [
    { name: &#39;Audio EQ&#39;, href: &#39;/audio-eq&#39; },
    { name: &#39;G4 EQ&#39;, href: &#39;/g4-eq&#39; },
    { name: &#39;DAW Connector&#39;, href: &#39;/daw-connector&#39; },
    { name: &#39;Quantum DAW&#39;, href: &#39;/quantum-daw&#39; },
    { name: &#39;AI Studio&#39;, href: &#39;/ai-studio&#39; },
    { name: &#39;Video Suite&#39;, href: &#39;/video-suite&#39; },
    { name: &#39;Quantum Hub&#39;, href: &#39;/quantum-hub&#39; },
    { name: &#39;Quantum Bots&#39;, href: &#39;/quantum-bots&#39; },
    { name: &#39;Executive Dashboard&#39;, href: &#39;/dashboard&#39; },
    { name: &#39;Performance Dashboard&#39;, href: &#39;/performance&#39; },
    { name: &#39;External Content Loader&#39;, href: &#39;/external&#39; },
  ];

  const services = [
    { name: &#39;AI Strategy&#39;, href: &#39;/services#ai-strategy&#39;, icon: Crown },
    { name: &#39;Quantum Computing&#39;, href: &#39;/services#quantum&#39;, icon: Zap },
    { name: &#39;Neural Networks&#39;, href: &#39;/services#neural&#39;, icon: Shield },
    { name: &#39;Custom Development&#39;, href: &#39;/services#custom&#39;, icon: User },
  ];

  const handleContactClick = () => {
    const contactSection = document.getElementById(&#39;contact&#39;);
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: &#39;smooth&#39; });
    }
    setIsMobileMenuOpen(false);
  };

  const handleDashboardClick = () => {
    window.open(&#39;/dashboard&#39;, &#39;_blank&#39;);
    setIsMobileMenuOpen(false);
  };

  const handleNavigationClick = (href) => {
    if (href === &#39;/certifications&#39; && location.pathname === &#39;/&#39;) {
      // If we&#39;re on homepage and clicking certifications, scroll to section
      const certificationsSection = document.getElementById(&#39;certifications&#39;);
      if (certificationsSection) {
        certificationsSection.scrollIntoView({ behavior: &#39;smooth&#39; });
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? &#39;bg-luxury-darker/95 backdrop-blur-md border-b border-luxury-gold/20&#39;
          : &#39;bg-transparent&#39;
      }`}
    >
      <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8&quot;>
        <div className=&quot;flex items-center justify-between h-16 lg:h-20&quot;>
          {/* Ultra Premium Animated Logo */}
          <Link to=&quot;/&quot; className=&quot;group&quot;>
            <UltraPremiumLogo
              size=&quot;default&quot;
              animated={true}
              showText={true}
              className=&quot;group-hover:scale-105 transition-transform duration-300&quot;
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className=&quot;hidden lg:flex items-center space-x-8&quot;>
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => handleNavigationClick(item.href)}
                className={`text-luxury-light hover:text-luxury-gold transition-colors duration-300 font-medium ${
                  location.pathname === item.href ? &#39;text-luxury-gold&#39; : &#39;&#39;
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div className=&quot;relative&quot;>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className=&quot;flex items-center space-x-1 text-luxury-light hover:text-luxury-gold transition-colors duration-300 font-medium&quot;
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? &#39;rotate-180&#39; : &#39;&#39;}`}
                />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className=&quot;absolute top-full left-0 mt-2 w-64 bg-luxury-darker border border-luxury-gold/20 rounded-xl shadow-xl backdrop-blur-md&quot;
                  >
                    <div className=&quot;p-2&quot;>
                      {services.map((service) => (
                        <Link
                          key={service.name}
                          to={service.href}
                          className=&quot;flex items-center space-x-3 p-3 rounded-lg text-luxury-gray hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300&quot;
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <service.icon className=&quot;w-5 h-5&quot; />
                          <span>{service.name}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quantum Features Dropdown */}
            <div className=&quot;relative&quot;>
              <button
                onClick={() => setIsQuantumDropdownOpen(!isQuantumDropdownOpen)}
                className=&quot;flex items-center space-x-1 text-luxury-light hover:text-luxury-gold transition-colors duration-300 font-medium&quot;
              >
                <span>Quantum Features</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${isQuantumDropdownOpen ? &#39;rotate-180&#39; : &#39;&#39;}`}
                />
              </button>

              <AnimatePresence>
                {isQuantumDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className=&quot;absolute top-full left-0 mt-2 w-64 bg-luxury-darker border border-luxury-gold/20 rounded-xl shadow-xl backdrop-blur-md&quot;
                  >
                    <div className=&quot;p-2&quot;>
                      {quantumFeatures.map((feature) => (
                        <Link
                          key={feature.name}
                          to={feature.href}
                          className=&quot;flex items-center space-x-3 p-3 rounded-lg text-luxury-gray hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300&quot;
                          onClick={() => setIsQuantumDropdownOpen(false)}
                        >
                          <Zap className=&quot;w-5 h-5&quot; />
                          <span>{feature.name}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className=&quot;hidden lg:flex items-center space-x-4&quot;>
            <button
              onClick={handleDashboardClick}
              className=&quot;px-4 py-2 border border-luxury-gold/30 text-luxury-gold rounded-xl font-medium hover:bg-luxury-gold/10 transition-colors duration-300&quot;
            >
              Dashboard
            </button>
            <button
              onClick={handleContactClick}
              className=&quot;px-6 py-2 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black rounded-xl font-bold hover:scale-105 transition-transform duration-300&quot;
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className=&quot;lg:hidden p-2 text-luxury-gold hover:bg-luxury-gold/10 rounded-lg transition-colors duration-300&quot;
          >
            {isMobileMenuOpen ? <X className=&quot;w-6 h-6&quot; /> : <Menu className=&quot;w-6 h-6&quot; />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: &#39;auto&#39; }}
            exit={{ opacity: 0, height: 0 }}
            className=&quot;lg:hidden bg-luxury-darker border-t border-luxury-gold/20 backdrop-blur-md&quot;
          >
            <div className=&quot;px-4 py-6 space-y-4&quot;>
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block py-3 text-lg font-medium transition-colors duration-300 ${
                    location.pathname === item.href
                      ? &#39;text-luxury-gold&#39;
                      : &#39;text-luxury-light hover:text-luxury-gold&#39;
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Services */}
              <div className=&quot;border-t border-luxury-gold/20 pt-4&quot;>
                <h4 className=&quot;text-luxury-gold font-semibold mb-3&quot;>Services</h4>
                <div className=&quot;space-y-2&quot;>
                  {services.map((service) => (
                    <Link
                      key={service.name}
                      to={service.href}
                      className=&quot;flex items-center space-x-3 py-2 text-luxury-gray hover:text-luxury-gold transition-colors duration-300&quot;
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <service.icon className=&quot;w-5 h-5&quot; />
                      <span>{service.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile CTA Buttons */}
              <div className=&quot;border-t border-luxury-gold/20 pt-4 space-y-3&quot;>
                <button
                  onClick={handleDashboardClick}
                  className=&quot;w-full px-4 py-3 border border-luxury-gold/30 text-luxury-gold rounded-xl font-medium hover:bg-luxury-gold/10 transition-colors duration-300&quot;
                >
                  Dashboard
                </button>
                <button
                  onClick={handleContactClick}
                  className=&quot;w-full px-6 py-3 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black rounded-xl font-bold hover:scale-105 transition-transform duration-300&quot;
                >
                  Get Started
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
