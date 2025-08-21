import React, { useMemo } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { Helmet } from &#39;react-helmet-async&#39;;
import {
  Award,
  Shield,
  CheckCircle,
  Star,
  Crown,
  Zap,
  Brain,
  Globe,
  Lock,
  Users,
  TrendingUp,
  Target } from &#39;lucide-react&#39;;

const Certifications = React.memo(() => {
  const certifications = useMemo(
    () => [
      {
        id: 1,
        name: &#39;ISO 27001&#39;,
        issuer: &#39;International Organization for Standardization&#39;,
        description: &#39;Information Security Management System&#39;,
        category: &#39;Security&#39;,
        icon: Shield,
        color: &#39;text-blue-400&#39;,
        bgColor: &#39;bg-blue-400/10&#39;,
        borderColor: &#39;border-blue-400/30&#39;,
      },
      {
        id: 2,
        name: &#39;SOC 2 Type II&#39;,
        issuer: &#39;AICPA&#39;,
        description: &#39;Service Organization Control 2 Compliance&#39;,
        category: &#39;Compliance&#39;,
        icon: Lock,
        color: &#39;text-green-400&#39;,
        bgColor: &#39;bg-green-400/10&#39;,
        borderColor: &#39;border-green-400/30&#39;,
      },
      {
        id: 3,
        name: &#39;AWS Advanced Consulting Partner&#39;,
        issuer: &#39;Amazon Web Services&#39;,
        description: &#39;Cloud Infrastructure & AI Solutions&#39;,
        category: &#39;Technology&#39;,
        icon: Globe,
        color: &#39;text-orange-400&#39;,
        bgColor: &#39;bg-orange-400/10&#39;,
        borderColor: &#39;border-orange-400/30&#39;,
      },
      {
        id: 4,
        name: &#39;Microsoft Gold Partner&#39;,
        issuer: &#39;Microsoft Corporation&#39;,
        description: &#39;AI & Cloud Solutions Provider&#39;,
        category: &#39;Technology&#39;,
        icon: Crown,
        color: &#39;text-purple-400&#39;,
        bgColor: &#39;bg-purple-400/10&#39;,
        borderColor: &#39;border-purple-400/30&#39;,
      },
      {
        id: 5,
        name: &#39;Google Cloud Partner&#39;,
        issuer: &#39;Google Cloud&#39;,
        description: &#39;AI & Machine Learning Solutions&#39;,
        category: &#39;Technology&#39;,
        icon: Brain,
        color: &#39;text-red-400&#39;,
        bgColor: &#39;bg-red-400/10&#39;,
        borderColor: &#39;border-red-400/30&#39;,
      },
      {
        id: 6,
        name: &#39;Forrester Wave Leader&#39;,
        issuer: &#39;Forrester Research&#39;,
        description: &#39;AI & Analytics Services&#39;,
        category: &#39;Recognition&#39;,
        icon: Star,
        color: &#39;text-yellow-400&#39;,
        bgColor: &#39;bg-yellow-400/10&#39;,
        borderColor: &#39;border-yellow-400/30&#39;,
      },
    ],
    []
  );

  const achievements = useMemo(
    () => [
      {
        number: &#39;500+&#39;,
        label: &#39;Enterprise Clients&#39;,
        icon: Users,
        color: &#39;text-blue-400&#39;,
      },
      {
        number: &#39;99.9%&#39;,
        label: &#39;Uptime SLA&#39;,
        icon: CheckCircle,
        color: &#39;text-green-400&#39;,
      },
      {
        number: &#39;24/7&#39;,
        label: &#39;Elite Support&#39;,
        icon: Zap,
        color: &#39;text-luxury-gold&#39;,
      },
      {
        number: &#39;50+&#39;,
        label: &#39;Industry Awards&#39;,
        icon: Award,
        color: &#39;text-purple-400&#39;,
      },
    ],
    []
  );

  // Structured data for SEO
  const structuredData = {
    &#39;@context&#39;: &#39;https://schema.org&#39;,
    &#39;@type&#39;: &#39;Organization&#39;,
    name: &#39;SUGGESTLY ELITE&#39;,
    description: &#39;Advanced AI Platform & Multi-Site Hosting for UHNWI & Business Executives&#39;,
    url: &#39;https://suggestly-elite.com&#39;,
    award: [
      &#39;ISO 27001 Certification&#39;,
      &#39;SOC 2 Type II Compliance&#39;,
      &#39;AWS Advanced Consulting Partner&#39;,
      &#39;Microsoft Gold Partner&#39;,
      &#39;Google Cloud Partner&#39;,
      &#39;Forrester Wave Leader&#39;,
    ],
    hasOfferCatalog: {
      &#39;@type&#39;: &#39;OfferCatalog&#39;,
      name: &#39;Professional Certifications&#39;,
      itemListElement: certifications.map((cert) => ({
        &#39;@type&#39;: &#39;Offer&#39;,
        itemOffered: {
          &#39;@type&#39;: &#39;EducationalCredential&#39;,
          name: cert.name,
          description: cert.description,
          educationalLevel: &#39;Professional&#39;,
          credentialCategory: cert.category,
        } })),
    } };

  return (
    <>
      <Helmet>
        <title>Professional Certifications - SUGGESTLY ELITE</title>
        <meta
          name=&quot;description&quot;
          content=&quot;Trusted by Fortune 500 companies worldwide. Our elite certifications and industry recognition demonstrate our commitment to excellence, security, and innovation.&quot;
        />
        <meta
          name=&quot;keywords&quot;
          content=&quot;ISO 27001, SOC 2, AWS Partner, Microsoft Gold Partner, Google Cloud Partner, Forrester Wave, enterprise certifications, security compliance&quot;
        />
        <meta property=&quot;og:title&quot; content=&quot;Professional Certifications - SUGGESTLY ELITE&quot; />
        <meta
          property=&quot;og:description&quot;
          content=&quot;Trusted by Fortune 500 companies worldwide. Our elite certifications and industry recognition demonstrate our commitment to excellence, security, and innovation.&quot;
        />
        <meta property=&quot;og:type&quot; content=&quot;website&quot; />
        <meta property=&quot;og:url&quot; content=&quot;https://suggestly-elite.com/certifications&quot; />
        <script type=&quot;application/ld+json&quot;>{JSON.stringify(structuredData)}</script>
      </Helmet>

      <section
        id=&quot;certifications&quot;
        className=&quot;py-20 bg-gradient-to-br from-luxury-darker via-luxury-dark to-luxury-darker&quot;
        aria-labelledby=&quot;certifications-heading&quot;
      >
        <div className=&quot;max-w-7xl mx-auto px-6&quot;>
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className=&quot;text-center mb-16&quot;
          >
            <div className=&quot;flex items-center justify-center space-x-2 mb-4&quot;>
              <Award className=&quot;w-8 h-8 text-luxury-gold&quot; aria-hidden=&quot;true&quot; />
              <h1
                id=&quot;certifications-heading&quot;
                className=&quot;text-4xl font-display font-bold text-luxury-light&quot;
              >
                Professional Certifications
              </h1>
            </div>
            <p className=&quot;text-xl text-luxury-gray max-w-3xl mx-auto&quot;>
              Trusted by Fortune 500 companies worldwide. Our elite certifications and industry
              recognition demonstrate our commitment to excellence, security, and innovation.
            </p>
          </motion.header>

          {/* Certifications Grid */}
          <motion.main
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16&quot;
            role=&quot;region&quot;
            aria-labelledby=&quot;certifications-heading&quot;
          >
            {certifications.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`p-6 rounded-2xl border ${cert.borderColor} ${cert.bgColor} backdrop-blur-sm hover:shadow-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-luxury-gold focus-within:ring-opacity-50`}
                tabIndex={0}
                role=&quot;article&quot;
                aria-labelledby={`cert-${cert.id}-title`}
              >
                <div className=&quot;flex items-start justify-between mb-4&quot;>
                  <div className={`p-3 rounded-xl ${cert.bgColor}`}>
                    <cert.icon className={`w-6 h-6 ${cert.color}`} aria-hidden=&quot;true&quot; />
                  </div>
                  <span className=&quot;text-xs font-medium text-luxury-gray bg-luxury-dark/50 px-2 py-1 rounded-full&quot;>
                    {cert.category}
                  </span>
                </div>

                <h2
                  id={`cert-${cert.id}-title`}
                  className=&quot;text-xl font-display font-bold text-luxury-light mb-2&quot;
                >
                  {cert.name}
                </h2>
                <p className=&quot;text-luxury-gray text-sm mb-3&quot;>{cert.description}</p>
                <p className=&quot;text-xs text-luxury-gold font-medium&quot;>Issued by: {cert.issuer}</p>
              </motion.article>
            ))}
          </motion.main>

          {/* Achievements */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8&quot;
            aria-labelledby=&quot;achievements-heading&quot;
          >
            <header className=&quot;text-center mb-8&quot;>
              <h2
                id=&quot;achievements-heading&quot;
                className=&quot;text-2xl font-display font-bold text-luxury-light mb-2&quot;
              >
                Elite Achievements
              </h2>
              <p className=&quot;text-luxury-gray&quot;>Proven track record of excellence and innovation</p>
            </header>

            <div
              className=&quot;grid grid-cols-2 md:grid-cols-4 gap-6&quot;
              role=&quot;list&quot;
              aria-label=&quot;Achievement statistics&quot;
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className=&quot;text-center group&quot;
                  role=&quot;listitem&quot;
                  tabIndex={0}
                >
                  <div className=&quot;flex items-center justify-center space-x-2 mb-3&quot;>
                    <achievement.icon
                      className={`w-6 h-6 ${achievement.color} group-hover:scale-110 transition-transform duration-300`}
                      aria-hidden=&quot;true&quot;
                    />
                    <div className=&quot;text-3xl font-display font-bold text-luxury-light group-hover:text-luxury-gold transition-colors duration-300&quot;>
                      {achievement.number}
                    </div>
                  </div>
                  <div className=&quot;text-sm text-luxury-gray group-hover:text-luxury-gold transition-colors duration-300&quot;>
                    {achievement.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Trust Indicators */}
          <motion.footer
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className=&quot;mt-16 text-center&quot;
            aria-label=&quot;Trust indicators and credentials&quot;
          >
            <div className=&quot;flex items-center justify-center space-x-8 flex-wrap&quot; role=&quot;list&quot;>
              <div className=&quot;flex items-center space-x-2&quot; role=&quot;listitem&quot;>
                <Target className=&quot;w-5 h-5 text-luxury-gold&quot; aria-hidden=&quot;true&quot; />
                <span className=&quot;text-luxury-gray&quot;>Fortune 500 Trusted</span>
              </div>
              <div className=&quot;flex items-center space-x-2&quot; role=&quot;listitem&quot;>
                <TrendingUp className=&quot;w-5 h-5 text-luxury-gold&quot; aria-hidden=&quot;true&quot; />
                <span className=&quot;text-luxury-gray&quot;>Industry Leader</span>
              </div>
              <div className=&quot;flex items-center space-x-2&quot; role=&quot;listitem&quot;>
                <Shield className=&quot;w-5 h-5 text-luxury-gold&quot; aria-hidden=&quot;true&quot; />
                <span className=&quot;text-luxury-gray&quot;>Enterprise Security</span>
              </div>
              <div className=&quot;flex items-center space-x-2&quot; role=&quot;listitem&quot;>
                <Crown className=&quot;w-5 h-5 text-luxury-gold&quot; aria-hidden=&quot;true&quot; />
                <span className=&quot;text-luxury-gray&quot;>Elite Service</span>
              </div>
            </div>
          </motion.footer>
        </div>
      </section>
    </>
  );
});

Certifications.displayName = &#39;Certifications&#39;;

export default Certifications;
