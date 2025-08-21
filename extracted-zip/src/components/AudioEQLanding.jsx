import React from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { Link } from &#39;react-router-dom&#39;;
import { Volume2, Zap, Crown, Shield, Play, Download, Users, Award, Star } from &#39;lucide-react&#39;;

const AudioEQLanding = ($2) => {
  const features = [
    {
      icon: Volume2,
      title: &#39;Professional Equalizer&#39;,
      description: &#39;10-band parametric equalizer with precise frequency control from 32Hz to 16kHz&#39;,
    },
    {
      icon: Zap,
      title: &#39;Real-time Processing&#39;,
      description: &#39;Instant audio processing with live visualization and dual mode support&#39;,
    },
    {
      icon: Crown,
      title: &#39;Elite Presets&#39;,
      description: &#39;Professional presets for vocals, music, podcast, and custom configurations&#39;,
    },
    {
      icon: Shield,
      title: &#39;Studio Quality&#39;,
      description: &#39;Enterprise-grade audio processing with 24-bit precision and lossless export&#39;,
    },
  ];

  const useCases = [
    {
      title: &#39;Podcast Production&#39;,
      description: &#39;Enhance voice clarity and reduce background noise for professional podcasts&#39;,
      icon: Users,
    },
    {
      title: &#39;Music Production&#39;,
      description: &#39;Professional mixing and mastering with precise frequency control&#39;,
      icon: Award,
    },
    {
      title: &#39;Content Creation&#39;,
      description: &#39;Optimize audio for YouTube, TikTok, and social media platforms&#39;,
      icon: Star,
    },
    {
      title: &#39;Business Presentations&#39;,
      description: &#39;Crystal clear audio for webinars, training, and corporate communications&#39;,
      icon: Crown,
    },
  ];

  return (
    <div className=&quot;min-h-screen bg-gradient-to-br from-luxury-darker via-luxury-dark to-luxury-darker text-luxury-light&quot;>
      {/* Header */}
      <div className=&quot;bg-glass backdrop-blur-md border-b border-luxury-gold/20&quot;>
        <div className=&quot;max-w-7xl mx-auto px-6 py-4&quot;>
          <div className=&quot;flex items-center justify-between&quot;>
            <Link to=&quot;/&quot; className=&quot;flex items-center space-x-4&quot;>
              <div className=&quot;w-12 h-12 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center&quot;>
                <Crown className=&quot;w-6 h-6 text-black&quot; />
              </div>
              <div>
                <h1 className=&quot;text-2xl font-display font-bold&quot;>SUGGESTLY ELITE</h1>
                <p className=&quot;text-luxury-gray text-sm&quot;>Professional Audio Equalizer</p>
              </div>
            </Link>

            <Link
              to=&quot;/audio-eq&quot;
              className=&quot;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black font-medium px-6 py-3 rounded-xl hover:scale-105 transition-transform&quot;
            >
              Launch EQ
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className=&quot;relative py-20 lg:py-32 overflow-hidden&quot;>
        <div className=&quot;max-w-7xl mx-auto px-6&quot;>
          <div className=&quot;grid grid-cols-1 lg:grid-cols-2 gap-12 items-center&quot;>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className=&quot;text-4xl lg:text-6xl font-display font-bold mb-6&quot;>
                Professional
                <span className=&quot;text-luxury-gold block&quot;>Audio Equalizer</span>
              </h1>
              <p className=&quot;text-xl text-luxury-gray mb-8 leading-relaxed&quot;>
                Experience studio-quality audio processing with our advanced equalizer. Perfect for
                podcasters, musicians, content creators, and audio professionals.
              </p>
              <div className=&quot;flex flex-col sm:flex-row gap-4&quot;>
                <Link
                  to=&quot;/audio-eq&quot;
                  className=&quot;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black font-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform flex items-center justify-center space-x-2&quot;
                >
                  <Play className=&quot;w-5 h-5&quot; />
                  <span>Start Processing</span>
                </Link>
                <button className=&quot;border border-luxury-gold/30 text-luxury-gold font-medium px-8 py-4 rounded-xl hover:bg-luxury-gold/10 transition-colors flex items-center justify-center space-x-2&quot;>
                  <Download className=&quot;w-5 h-5&quot; />
                  <span>Watch Demo</span>
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className=&quot;relative&quot;
            >
              <div className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8&quot;>
                <div className=&quot;space-y-4&quot;>
                  <div className=&quot;flex items-center justify-between&quot;>
                    <h3 className=&quot;text-lg font-bold&quot;>Audio Equalizer</h3>
                    <div className=&quot;flex items-center space-x-2&quot;>
                      <Zap className=&quot;w-4 h-4 text-luxury-gold&quot; />
                      <span className=&quot;text-sm text-luxury-gray&quot;>Live</span>
                    </div>
                  </div>

                  {/* Mock EQ Interface */}
                  <div className=&quot;grid grid-cols-10 gap-1&quot;>
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className=&quot;flex flex-col items-center space-y-1&quot;>
                        <div className=&quot;text-xs text-luxury-gray&quot;>
                          {
                            [
                              &#39;32Hz&#39;,
                              &#39;64Hz&#39;,
                              &#39;125Hz&#39;,
                              &#39;250Hz&#39;,
                              &#39;500Hz&#39;,
                              &#39;1kHz&#39;,
                              &#39;2kHz&#39;,
                              &#39;4kHz&#39;,
                              &#39;8kHz&#39;,
                              &#39;16kHz&#39;,
                            ][i]
                          }
                        </div>
                        <div className=&quot;relative h-20 w-4&quot;>
                          <div className=&quot;absolute inset-0 bg-luxury-dark rounded-full&quot;>
                            <div
                              className=&quot;absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-gradient-to-t from-luxury-gold to-yellow-500 rounded-full w-2&quot;
                              style={{
                                height: `${Math.random() * 60 + 20}%`,
                                minHeight: &#39;4px&#39;,
                              }}
                            />
                          </div>
                        </div>
                        <div className=&quot;text-xs font-mono&quot;>
                          {Math.random() > 0.5 ? &#39;+&#39; : &#39;&#39;}
                          {Math.floor(Math.random() * 8)}dB
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className=&quot;bg-luxury-dark rounded-lg p-4&quot;>
                    <div className=&quot;flex items-center justify-between mb-2&quot;>
                      <span className=&quot;text-sm font-medium&quot;>Spectrum Analyzer</span>
                      <span className=&quot;text-xs text-luxury-gray&quot;>Real-time</span>
                    </div>
                    <div className=&quot;h-16 bg-gradient-to-r from-luxury-gold/20 to-yellow-500/20 rounded flex items-end justify-between px-2&quot;>
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div
                          key={i}
                          className=&quot;bg-gradient-to-t from-luxury-gold to-yellow-500 rounded-sm&quot;
                          style={{
                            width: &#39;3px&#39;,
                            height: `${Math.random() * 60 + 10}%`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className=&quot;py-20 bg-luxury-dark/30&quot;>
        <div className=&quot;max-w-7xl mx-auto px-6&quot;>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className=&quot;text-center mb-16&quot;
          >
            <h2 className=&quot;text-3xl lg:text-4xl font-display font-bold mb-4&quot;>
              Professional Features
            </h2>
            <p className=&quot;text-xl text-luxury-gray max-w-3xl mx-auto&quot;>
              Everything you need for professional audio processing in one powerful tool
            </p>
          </motion.div>

          <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8&quot;>
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6 text-center hover:border-luxury-gold/40 transition-colors&quot;
              >
                <div className=&quot;w-16 h-16 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4&quot;>
                  <feature.icon className=&quot;w-8 h-8 text-black&quot; />
                </div>
                <h3 className=&quot;text-xl font-bold mb-3&quot;>{feature.title}</h3>
                <p className=&quot;text-luxury-gray&quot;>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className=&quot;py-20&quot;>
        <div className=&quot;max-w-7xl mx-auto px-6&quot;>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className=&quot;text-center mb-16&quot;
          >
            <h2 className=&quot;text-3xl lg:text-4xl font-display font-bold mb-4&quot;>Perfect For</h2>
            <p className=&quot;text-xl text-luxury-gray max-w-3xl mx-auto&quot;>
              Whether you&#39;re a professional or just getting started, our equalizer adapts to your
              needs
            </p>
          </motion.div>

          <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-8&quot;>
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8 hover:border-luxury-gold/40 transition-colors&quot;
              >
                <div className=&quot;flex items-start space-x-4&quot;>
                  <div className=&quot;w-12 h-12 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center flex-shrink-0&quot;>
                    <useCase.icon className=&quot;w-6 h-6 text-black&quot; />
                  </div>
                  <div>
                    <h3 className=&quot;text-xl font-bold mb-2&quot;>{useCase.title}</h3>
                    <p className=&quot;text-luxury-gray&quot;>{useCase.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className=&quot;py-20 bg-gradient-to-r from-luxury-gold/10 to-yellow-500/10&quot;>
        <div className=&quot;max-w-4xl mx-auto px-6 text-center&quot;>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className=&quot;text-3xl lg:text-4xl font-display font-bold mb-6&quot;>
              Ready to Transform Your Audio?
            </h2>
            <p className=&quot;text-xl text-luxury-gray mb-8&quot;>
              Join thousands of professionals who trust our equalizer for their audio processing
              needs
            </p>
            <Link
              to=&quot;/audio-eq&quot;
              className=&quot;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black font-bold px-12 py-4 rounded-xl hover:scale-105 transition-transform inline-flex items-center space-x-2&quot;
            >
              <Volume2 className=&quot;w-5 h-5&quot; />
              <span>Start Processing Now</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AudioEQLanding;
