import { useState, useCallback, useEffect } from &#39;react&#39;;

// Google Analytics configuration
const GA_TRACKING_ID = &#39;G-TEST123456&#39;;

// Declare gtag function globally
const gtag = typeof window !==&#39;undefined&#39; ? window.gtag : undefined;

export const useAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState({
    pageViews: 0,
    interactions: 0,
    conversions: 0,
    revenue: 0,
    leads: [],
  });

  const trackPageView = useCallback((pageTitle, pagePath) => {
    if (typeof gtag !==&#39;undefined&#39;) {
      gtag(&#39;config&#39;, GA_TRACKING_ID, {
        page_title: pageTitle,
        page_location: pagePath,
        custom_map: {
          custom_parameter_1: &#39;service_tier&#39;,
          custom_parameter_2: &#39;lead_quality&#39;,
          custom_parameter_3: &#39;user_type&#39;,
        } });
    }
  }, []);

  const initializeAnalytics = useCallback(() => {
    // Initialize Google Analytics
    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;config&#39;, &#39;G-TEST123456&#39;, {
        page_title: &#39;SUGGESTLY ELITE - Advanced AI Platform&#39;,
        page_location: window.location.href,
        custom_map: {
          custom_parameter_1: &#39;service_tier&#39;,
          custom_parameter_2: &#39;lead_quality&#39;,
          custom_parameter_3: &#39;user_type&#39;,
        } });
    }

    // Track page view
    trackPageView();
  }, [trackPageView]);

  const trackEvent = useCallback((action, category, label, value) => {
    if (typeof gtag !==&#39;undefined&#39;) {
      gtag(&#39;event&#39;, action, {
        event_category: category,
        event_label: label,
        value: value,
      });
    }
  }, []);

  const trackConversion = useCallback((conversionData) => {
    setAnalyticsData((prev) => ({
      ...prev,
      conversions: prev.conversions + 1,
      revenue: prev.revenue + (conversionData.amount || 0),
      leads: [
        ...prev.leads,
        {
          id: Date.now(),
          timestamp: new Date().toISOString(),
          ...conversionData,
        },
      ],
    }));

    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;event&#39;, &#39;conversion&#39;, {
        value: conversionData.amount,
        currency: &#39;USD&#39;,
        transaction_id: conversionData.transactionId,
        ...conversionData,
      });
    }
  }, []);

  const trackLead = useCallback((leadData) => {
    setAnalyticsData((prev) => ({
      ...prev,
      leads: [
        ...prev.leads,
        {
          id: Date.now(),
          timestamp: new Date().toISOString(),
          quality: calculateLeadQuality(leadData),
          ...leadData,
        },
      ],
    }));

    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;event&#39;, &#39;generate_lead&#39;, {
        value: leadData.estimatedValue || 0,
        currency: &#39;USD&#39;,
        ...leadData,
      });
    }
  }, []);

  const calculateLeadQuality = (leadData) => {
    let score = 0;

    // Company size scoring
    if (leadData.companySize === &#39;enterprise&#39;) score += 30;
    else if (leadData.companySize === &#39;large&#39;) score += 20;
    else if (leadData.companySize === &#39;medium&#39;) score += 10;

    // Budget scoring
    if (leadData.budget === &#39;high&#39;) score += 25;
    else if (leadData.budget === &#39;medium&#39;) score += 15;
    else if (leadData.budget === &#39;low&#39;) score += 5;

    // Timeline scoring
    if (leadData.timeline === &#39;immediate&#39;) score += 20;
    else if (leadData.timeline === &#39;quarter&#39;) score += 15;
    else if (leadData.timeline === &#39;year&#39;) score += 10;

    // Role scoring
    if (leadData.role === &#39;executive&#39;) score += 25;
    else if (leadData.role === &#39;manager&#39;) score += 15;
    else if (leadData.role === &#39;individual&#39;) score += 5;

    return Math.min(score, 100);
  };

  const getAnalyticsSummary = useCallback(() => {
    const totalLeads = analyticsData.leads.length;
    const highQualityLeads = analyticsData.leads.filter((lead) => lead.quality >= 70).length;
    const conversionRate = totalLeads > 0 ? (analyticsData.conversions / totalLeads) * 100 : 0;
    const averageLeadValue = totalLeads > 0 ? analyticsData.revenue / totalLeads : 0;

    return {
      totalLeads,
      highQualityLeads,
      conversionRate: conversionRate.toFixed(2),
      averageLeadValue: averageLeadValue.toFixed(2),
      totalRevenue: analyticsData.revenue.toFixed(2),
      pageViews: analyticsData.pageViews,
      interactions: analyticsData.interactions,
    };
  }, [analyticsData]);

  // Track page views on route changes
  useEffect(() => {
    trackPageView();
  }, [trackPageView]);

  return {
    analyticsData,
    initializeAnalytics,
    trackPageView,
    trackEvent,
    trackConversion,
    trackLead,
    getAnalyticsSummary,
  };
};
