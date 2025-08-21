import React from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import {
  Crown,
  Mail,
  Phone,
  MapPin,
  Globe,
  Shield,
  Star,
  ArrowUp,
  Linkedin,
  Twitter,
  Instagram,
  Youtube } from &#39;lucide-react&#39;;

const Footer = ($2) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: &#39;smooth&#39; });
  };

  const footerSections = [
    {
      title: &#39;SUGGESTLY ELITE&#39;,
      items: [
        { label: &#39;About Us&#39;, href: &#39;#&#39; },
        { label: &#39;Our Mission&#39;, href: &#39;#&#39; },
        { label: &#39;Leadership&#39;, href: &#39;#&#39; },
        { label: &#39;Careers&#39;, href: &#39;#&#39; },
        { label: &#39;Press&#39;, href: &#39;#&#39; },
      ],
    },
    {
      title: &#39;Services&#39;,
      items: [
        { label: &#39;AI Strategy&#39;, href: &#39;#&#39; },
        { label: &#39;Quantum Computing&#39;, href: &#39;#&#39; },
        { label: &#39;Neural Networks&#39;, href: &#39;#&#39; },
        { label: &#39;Custom Development&#39;, href: &#39;#&#39; },
        { label: &#39;Executive Advisory&#39;, href: &#39;#&#39; },
      ],
    },
    {
      title: &#39;Solutions&#39;,
      items: [
        { label: &#39;Enterprise AI&#39;, href: &#39;#&#39; },
        { label: &#39;Financial Services&#39;, href: &#39;#&#39; },
        { label: &#39;Healthcare&#39;, href: &#39;#&#39; },
        { label: &#39;Manufacturing&#39;, href: &#39;#&#39; },
        { label: &#39;Retail&#39;, href: &#39;#&#39; },
      ],
    },
    {
      title: &#39;Resources&#39;,
      items: [
        { label: &#39;Documentation&#39;, href: &#39;#&#39; },
        { label: &#39;API Reference&#39;, href: &#39;#&#39; },
        { label: &#39;Case Studies&#39;, href: &#39;#&#39; },
        { label: &#39;White Papers&#39;, href: &#39;#&#39; },
        { label: &#39;Blog&#39;, href: &#39;#&#39; },
      ],
    },
  ];

  const socialLinks = [
    { icon: Linkedin, href: &#39;#&#39;, label: &#39;LinkedIn&#39; },
    { icon: Twitter, href: &#39;#&#39;, label: &#39;Twitter&#39; },
    { icon: Instagram, href: &#39;#&#39;, label: &#39;Instagram&#39; },
    { icon: Youtube, href: &#39;#&#39;, label: &#39;YouTube&#39; },
  ];

  const contactInfo = [
    {
      icon: Mail,
      text: &#39;tyrone.mitchell76@hotmail.com&#39;,
      href: &#39;mailto:tyrone.mitchell76@hotmail.com&#39;,
    },
    { icon: Phone, text: &#39;+1 (555) ELITE-AI&#39;, href: &#39;tel:+1555ELITEAI&#39; },
    { icon: Globe, text: &#39;suggestlyelite.io&#39;, href: &#39;https://suggestlyelite.io&#39; },
  ];

  return (
    <footer className=&quot;bg-luxury-darker border-t border-luxury-gold/20 relative overflow-hidden&quot;>
      {/* Background Effects */}
      <div className=&quot;absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_100%,rgba(255,215,0,0.03),transparent)]&quot; />

      <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10&quot;>
        {/* Main Footer Content */}
        <div className=&quot;py-16&quot;>
          <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8&quot;>
            {/* Brand Section */}
            <div className=&quot;lg:col-span-2&quot;>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className=&quot;mb-6&quot;
              >
                <div className=&quot;flex items-center space-x-3 mb-4&quot;>
                  <div className=&quot;w-12 h-12 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center&quot;>
                    <Crown className=&quot;w-6 h-6 text-black&quot; />
                  </div>
                  <h3 className=&quot;text-2xl font-display font-bold text-luxury-gold&quot;>
                    SUGGESTLY ELITE
                  </h3>
                </div>
                <p className=&quot;text-luxury-gray mb-6 leading-relaxed&quot;>
                  The premier AI platform for UHNWI and global executives. Delivering quantum-level
                  intelligence and strategic advantage through cutting-edge artificial intelligence.
                </p>
                <div className=&quot;flex items-center space-x-4&quot;>
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className=&quot;w-10 h-10 bg-luxury-gold/10 border border-luxury-gold/20 rounded-lg flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-black transition-all duration-300&quot;
                    >
                      <social.icon className=&quot;w-5 h-5&quot; />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Footer Sections */}
            {footerSections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
              >
                <h4 className=&quot;text-lg font-display font-bold text-luxury-light mb-4&quot;>
                  {section.title}
                </h4>
                <ul className=&quot;space-y-3&quot;>
                  {section.items.map((item, itemIndex) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className=&quot;text-luxury-gray hover:text-luxury-gold transition-colors duration-300 text-sm&quot;
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className=&quot;mt-12 pt-8 border-t border-luxury-gold/10&quot;
          >
            <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8&quot;>
              <div>
                <h4 className=&quot;text-lg font-display font-bold text-luxury-light mb-4&quot;>
                  Contact Information
                </h4>
                <div className=&quot;space-y-3&quot;>
                  {contactInfo.map((contact, index) => (
                    <a
                      key={index}
                      href={contact.href}
                      className=&quot;flex items-center space-x-3 text-luxury-gray hover:text-luxury-gold transition-colors duration-300&quot;
                    >
                      <contact.icon className=&quot;w-4 h-4&quot; />
                      <span className=&quot;text-sm&quot;>{contact.text}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className=&quot;text-lg font-display font-bold text-luxury-light mb-4&quot;>
                  Security & Compliance
                </h4>
                <div className=&quot;space-y-3&quot;>
                  <div className=&quot;flex items-center space-x-3 text-luxury-gray&quot;>
                    <Shield className=&quot;w-4 h-4&quot; />
                    <span className=&quot;text-sm&quot;>Bank-Grade Security</span>
                  </div>
                  <div className=&quot;flex items-center space-x-3 text-luxury-gray&quot;>
                    <Star className=&quot;w-4 h-4&quot; />
                    <span className=&quot;text-sm&quot;>ISO 27001 Certified</span>
                  </div>
                  <div className=&quot;flex items-center space-x-3 text-luxury-gray&quot;>
                    <Crown className=&quot;w-4 h-4&quot; />
                    <span className=&quot;text-sm&quot;>Elite Client Protocol</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className=&quot;text-lg font-display font-bold text-luxury-light mb-4&quot;>
                  Global Presence
                </h4>
                <div className=&quot;space-y-3&quot;>
                  <div className=&quot;flex items-center space-x-3 text-luxury-gray&quot;>
                    <MapPin className=&quot;w-4 h-4&quot; />
                    <span className=&quot;text-sm&quot;>New York • London • Singapore</span>
                  </div>
                  <div className=&quot;flex items-center space-x-3 text-luxury-gray&quot;>
                    <Globe className=&quot;w-4 h-4&quot; />
                    <span className=&quot;text-sm&quot;>24/7 Global Support</span>
                  </div>
                  <div className=&quot;flex items-center space-x-3 text-luxury-gray&quot;>
                    <Crown className=&quot;w-4 h-4&quot; />
                    <span className=&quot;text-sm&quot;>Elite Network Access</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className=&quot;py-6 border-t border-luxury-gold/10&quot;
        >
          <div className=&quot;flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0&quot;>
            <div className=&quot;flex items-center space-x-6 text-sm text-luxury-gray&quot;>
              <span>&copy; 2024 SUGGESTLY ELITE. All rights reserved.</span>
              <div className=&quot;flex space-x-4&quot;>
                <button className=&quot;text-luxury-gray hover:text-luxury-gold transition-colors duration-300&quot;>
                  Privacy Policy
                </button>
                <button className=&quot;text-luxury-gray hover:text-luxury-gold transition-colors duration-300&quot;>
                  Terms of Service
                </button>
                <button className=&quot;text-luxury-gray hover:text-luxury-gold transition-colors duration-300&quot;>
                  Cookie Policy
                </button>
              </div>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className=&quot;w-10 h-10 bg-luxury-gold/10 border border-luxury-gold/20 rounded-lg flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-black transition-all duration-300&quot;
            >
              <ArrowUp className=&quot;w-5 h-5&quot; />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Elite Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className=&quot;absolute top-8 right-8 hidden lg:block&quot;
      >
        <div className=&quot;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold shadow-lg&quot;>
          ELITE CERTIFIED
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
