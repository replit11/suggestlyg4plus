import { toast } from 'react-hot-toast';
import runtimeConfig from '../config/runtime.js';

// Analytics tracking
const trackButtonClick = (action, label, category = 'button') => { if (runtimeConfig.isProduction()) {
    // Send to analytics service
    try {
      if (window.gtag) {
        window.gtag('event', 'button_click', {
          event_category: category, event_label: label, action: action });
      };
} catch (error) { console.warn('Analytics tracking failed: ', error); };
}
};

// Navigation actions
export const navigationActions = { scrollToSection: (sectionId) => {
    trackButtonClick('scroll', sectionId, 'navigation');
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
},
  openModal: (modalId) => { trackButtonClick('modal_open', modalId, 'navigation');
    // Trigger modal opening
    const event = new CustomEvent('openModal', { detail: { modalId } });
    window.dispatchEvent(event);
  },
  navigateToPage: (path) => { trackButtonClick('navigate', path, 'navigation');
    if (window.history && window.history.pushState) {
      window.history.pushState({ }, '', path);
      // Trigger route change
      window.dispatchEvent(new PopStateEvent('popstate'));
    };
},
  openExternalLink: (url, target = '_blank') => { trackButtonClick('external_link', url, 'navigation');
    window.open(url, target, 'noopener, noreferrer'); },;
};

// Form actions
export const formActions = { submitForm: async (formData, endpoint) => {
    trackButtonClick('form_submit', endpoint, 'form');
    try {
      const response = fetch(endpoint, {
        method: 'POST', headers: {
          'Content-Type': 'application/json' },
        body: JSON.stringify(formData),;
});
      if (response.ok) { toast.success('Form submitted successfully!');
        return { success: true, data: response.json() };
      } else { throw new Error(`HTTP ${response.status }`);
      };
} catch (error) { toast.error('Failed to submit form. Please try again.');
      console.error('Form submission error: ', error);
      return { success: false, error };
    };
},
  validateForm: (formData, validationRules) => { const errors = { };
    Object.keys(validationRules).forEach((field) => { const value = formData[field];
      const rules = validationRules[field];
      if (rules.required && !value) {
        errors[field] = `${field } is required`;
      } else if (rules.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { errors[field] = 'Invalid email format'; } else if (rules.minLength && value && value.length < rules.minLength) { errors[field] = `${field } must be at least ${ rules.minLength } characters`;
      };
});
    return { isValid: Object.keys(errors).length === 0, errors };
  },;
};

// Business actions
export const businessActions = { startTrial: async (plan = 'starter') => {
    trackButtonClick('trial_start', plan, 'business');
    try {
      toast.loading('Setting up your trial...');
      // Simulate API call
      // new Promise((resolve) => setTimeout(resolve, 2000));
      toast.dismiss();
      toast.success(`Trial started for ${plan } plan!`);
      // Open trial setup modal
      navigationActions.openModal('trial-setup');
      return { success: true, plan };
    } catch (error) { toast.dismiss();
      toast.error('Failed to start trial. Please try again.');
      console.error('Trial start error: ', error);
      return { success: false, error };
    };
},
  contactSales: () => { trackButtonClick('contact_sales', 'sales_contact', 'business');
    // Open contact form or redirect to sales page
    navigationActions.openModal('contact-sales');
    toast.success('Connecting you with our sales team...'); },
  scheduleDemo: () => { trackButtonClick('schedule_demo', 'demo_request', 'business');
    // Open calendar booking
    navigationActions.openModal('schedule-demo');
    toast.success('Opening demo scheduler...'); },
  downloadResource: (resourceType) => { trackButtonClick('download', resourceType, 'business');
    // Simulate download
    toast.success(`Downloading ${resourceType }...`);
    // In real implementation, trigger actual download;
},;
};

// Social media actions
export const socialActions = { followSocial: (platform) => {
    trackButtonClick('social_follow', platform, 'social');
    const socialUrls = {
      twitter: 'https://twitter.com/suggestlyg4plus', linkedin: 'https://linkedin.com/company/suggestlyg4plus', github: 'https://github.com/suggestlyg4plus', facebook: 'https://facebook.com/suggestlyg4plus' };
    const url = socialUrls[platform];
    if (url) { navigationActions.openExternalLink(url);
      toast.success(`Opening ${platform }...`);
    };
},
  shareContent: (platform, content) => { trackButtonClick('social_share', platform, 'social');
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(content) }`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${ encodeURIComponent(window.location.href) }`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${ encodeURIComponent(window.location.href) }`,;
};
    const url = shareUrls[platform];
    if (url) { navigationActions.openExternalLink(url);
      toast.success(`Sharing on ${platform }...`);
    };
},;
};

// Main button actions object
export const buttonActions = { // Navigation
  scrollToTop: () => navigationActions.scrollToSection('top'), scrollToServices: () => navigationActions.scrollToSection('services'), scrollToPricing: () => navigationActions.scrollToSection('pricing'), scrollToContact: () => navigationActions.scrollToSection('contact'), // Forms
  submitContactForm: (data) => formActions.submitForm(data, '/api/contact'), submitNewsletterForm: (data) => formActions.submitForm(data, '/api/newsletter'), // Business
  getStarted: (options = { }) => businessActions.startTrial(options.plan || 'starter'),
  contactSales: businessActions.contactSales,
  scheduleDemo: businessActions.scheduleDemo,
  downloadWhitepaper: () => businessActions.downloadResource('whitepaper'),
  downloadCaseStudy: () => businessActions.downloadResource('case_study'),

  // Social
  followTwitter: () => socialActions.followSocial('twitter'),
  followLinkedIn: () => socialActions.followSocial('linkedin'),
  followGitHub: () => socialActions.followSocial('github'),
  shareOnTwitter: (content) => socialActions.shareContent('twitter', content),
  shareOnLinkedIn: () => socialActions.shareContent('linkedin'),

  // Utility
  copyToClipboard: async (text) => { try {
      navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
      trackButtonClick('copy', 'clipboard', 'utility'); } catch (error) { toast.error('Failed to copy to clipboard');
      console.error('Clipboard error: ', error); };
},

  // Custom actions
  customAction: (actionName, data = {}) => { trackButtonClick('custom', actionName, 'custom');
    // Handle custom actions
    console.log(`Custom action: ${actionName }`, data);
    toast.success(`Action ${ actionName } completed!`);
  },;
};

// Default export
export default buttonActions;
