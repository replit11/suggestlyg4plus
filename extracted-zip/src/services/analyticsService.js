// Enterprise Analytics Service for SUGGESTLY ELITE
// Tracks leads, conversions, user behavior, and business intelligence

class AnalyticsService {
  constructor() {
    this.isInitialized = false;
    this.sessionId = this.generateSessionId();
    this.userId = this.getUserId();
    this.events = [];
    this.leadData = {};
  }

  // Initialize analytics
  async initialize() {
    if (this.isInitialized) return;

    try {
      // Initialize Google Analytics
      if (window.gtag) {
        window.gtag(&#39;config&#39;, process.env.REACT_APP_GA_MEASUREMENT_ID, {
          page_title: &#39;SUGGESTLY ELITE&#39;,
          page_location: window.location.href,
          custom_map: {
            custom_parameter_1: &#39;lead_score&#39;,
            custom_parameter_2: &#39;inquiry_type&#39;,
            custom_parameter_3: &#39;revenue_range&#39;,
          } });
      }

      // Initialize other analytics providers
      await this.initializeProviders();

      this.isInitialized = true;
      } catch (error) {
      }
  }

  // Track page views
  trackPageView(pageName, customData = {}) {
    const eventData = {
      event: &#39;page_view&#39;,
      page_name: pageName,
      page_url: window.location.href,
      referrer: document.referrer,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
      ...customData,
    };

    this.trackEvent(eventData);
  }

  // Track lead generation
  trackLeadGeneration(leadData) {
    const eventData = {
      event: &#39;lead_generation&#39;,
      lead_id: leadData.leadId,
      lead_score: leadData.leadScore,
      inquiry_type: leadData.inquiryType,
      revenue_range: leadData.revenue,
      priority: leadData.priority,
      timeline: leadData.timeline,
      source: leadData.source,
      campaign: leadData.campaign,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
      utm_params: leadData.utmParams,
      user_agent: leadData.userAgent,
      ip_address: leadData.ipAddress,
    };

    this.trackEvent(eventData);
    this.storeLeadData(leadData);
  }

  // Track form interactions
  trackFormInteraction(formName, action, fieldData = {}) {
    const eventData = {
      event: &#39;form_interaction&#39;,
      form_name: formName,
      action: action, // &#39;start&#39;, &#39;field_change&#39;, &#39;validation_error&#39;, &#39;submit&#39;
      field_data: fieldData,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
    };

    this.trackEvent(eventData);
  }

  // Track lead scoring
  trackLeadScoreChange(oldScore, newScore, factors) {
    const eventData = {
      event: &#39;lead_score_change&#39;,
      old_score: oldScore,
      new_score: newScore,
      score_change: newScore - oldScore,
      factors: factors,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
    };

    this.trackEvent(eventData);
  }

  // Track email interactions
  trackEmailInteraction(emailType, recipient, status, metadata = {}) {
    const eventData = {
      event: &#39;email_interaction&#39;,
      email_type: emailType, // &#39;consultation_request&#39;, &#39;auto_response&#39;, &#39;trial_credentials&#39;
      recipient: recipient,
      status: status, // &#39;sent&#39;, &#39;delivered&#39;, &#39;opened&#39;, &#39;clicked&#39;, &#39;bounced&#39;
      metadata: metadata,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
    };

    this.trackEvent(eventData);
  }

  // Track SMS notifications
  trackSMSNotification(recipient, message, status) {
    const eventData = {
      event: &#39;sms_notification&#39;,
      recipient: recipient,
      message_length: message.length,
      status: status, // &#39;sent&#39;, &#39;delivered&#39;, &#39;failed&#39;
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
    };

    this.trackEvent(eventData);
  }

  // Track user engagement
  trackEngagement(action, duration = null, metadata = {}) {
    const eventData = {
      event: &#39;user_engagement&#39;,
      action: action, // &#39;scroll&#39;, &#39;click&#39;, &#39;hover&#39;, &#39;time_on_page&#39;
      duration: duration,
      metadata: metadata,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
    };

    this.trackEvent(eventData);
  }

  // Track conversion funnel
  trackConversionFunnel(stage, data = {}) {
    const eventData = {
      event: &#39;conversion_funnel&#39;,
      stage: stage, // &#39;awareness&#39;, &#39;interest&#39;, &#39;consideration&#39;, &#39;intent&#39;, &#39;purchase&#39;
      data: data,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
    };

    this.trackEvent(eventData);
  }

  // Track business intelligence
  trackBusinessIntelligence(metric, value, context = {}) {
    const eventData = {
      event: &#39;business_intelligence&#39;,
      metric: metric, // &#39;lead_quality&#39;, &#39;conversion_rate&#39;, &#39;revenue_potential&#39;
      value: value,
      context: context,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
    };

    this.trackEvent(eventData);
  }

  // Track error events
  trackError(error, context = {}) {
    const eventData = {
      event: &#39;error&#39;,
      error_message: error.message,
      error_stack: error.stack,
      context: context,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId,
      user_id: this.userId,
    };

    this.trackEvent(eventData);
  }

  // Core tracking function trackEvent($2) {
    // Add to local events array
    this.events.push(eventData);

    // Send to Google Analytics
    if (window.gtag) {
      window.gtag(&#39;event&#39;, eventData.event, {
        event_category: &#39;suggestly_elite&#39;,
        event_label: eventData.event,
        custom_parameter_1: eventData.lead_score,
        custom_parameter_2: eventData.inquiry_type,
        custom_parameter_3: eventData.revenue_range,
        value: eventData.value || 1,
      });
    }

    // Send to internal analytics
    this.sendToInternalAnalytics(eventData);

    // Send to external services
    this.sendToExternalServices(eventData);

    }

  // Send to internal analytics
  async sendToInternalAnalytics(eventData) {
    try {
      const response = await fetch(&#39;/api/analytics&#39;, {
        method: &#39;POST&#39;,
        headers: {
          &#39;Content-Type&#39;: &#39;application/json&#39;,
        },
        body: JSON.stringify(eventData),
      });

      if (!response.ok) {
        throw new Error(&#39;Failed to send analytics data&#39;);
      }
    } catch (error) {
      }
  }

  // Send to external services
  async sendToExternalServices(eventData) {
    // Send to Mixpanel
    if (window.mixpanel) {
      window.mixpanel.track(eventData.event, eventData);
    }

    // Send to Amplitude
    if (window.amplitude) {
      window.amplitude.getInstance().logEvent(eventData.event, eventData);
    }

    // Send to Segment
    if (window.analytics) {
      window.analytics.track(eventData.event, eventData);
    }
  }

  // Store lead data locally
  storeLeadData(leadData) {
    this.leadData[leadData.leadId] = {
      ...leadData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Store in localStorage for persistence
    try {
      const storedLeads = JSON.parse(localStorage.getItem(&#39;suggestly_leads&#39;) || &#39;{}&#39;);
      storedLeads[leadData.leadId] = this.leadData[leadData.leadId];
      localStorage.setItem(&#39;suggestly_leads&#39;, JSON.stringify(storedLeads));
    } catch (error) {
      }
  }

  // Get analytics dashboard data
  getDashboardData() {
    const events = this.events;
    const leads = Object.values(this.leadData);

    return {
      totalEvents: events.length,
      totalLeads: leads.length,
      leadScoreDistribution: this.calculateLeadScoreDistribution(leads),
      inquiryTypeDistribution: this.calculateInquiryTypeDistribution(leads),
      conversionRate: this.calculateConversionRate(leads),
      averageLeadScore: this.calculateAverageLeadScore(leads),
      topSources: this.calculateTopSources(leads),
      recentActivity: events.slice(-10),
      performanceMetrics: this.calculatePerformanceMetrics(events, leads),
    };
  }

  // Calculate lead score distribution
  calculateLeadScoreDistribution(leads) {
    const distribution = {
      &#39;0-20&#39;: 0,
      &#39;21-40&#39;: 0,
      &#39;41-60&#39;: 0,
      &#39;61-80&#39;: 0,
      &#39;81-100&#39;: 0,
    };

    leads.forEach((lead) => {
      const score = lead.leadScore || 0;
      if (score <= 20) distribution[&#39;0-20&#39;]++;
      else if (score <= 40) distribution[&#39;21-40&#39;]++;
      else if (score <={60} ) distribution[&#39;41-60&#39;]++;
      else if (score <= 80) distribution[&#39;61-80&#39;]++;
      else distribution[&#39;81-100&#39;]++;
    });

    return distribution;
  }

  // Calculate inquiry type distribution
  calculateInquiryTypeDistribution(leads) {
    const distribution = {};

    leads.forEach((lead) => {
      const type = lead.inquiryType || &#39;unknown&#39;;
      distribution[type] = (distribution[type] || 0) + 1;
    });

    return distribution;
  }

  // Calculate conversion rate
  calculateConversionRate(leads) {
    const totalLeads = leads.length;
    const convertedLeads = leads.filter((lead) => lead.status === &#39;converted&#39;).length;

    return totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0;
  }

  // Calculate average lead score
  calculateAverageLeadScore(leads) {
    if (leads.length === 0) return 0;

    const totalScore = leads.reduce((sum, lead) => sum + (lead.leadScore || 0), 0);
    return Math.round(totalScore / leads.length);
  }

  // Calculate top sources
  calculateTopSources(leads) {
    const sources = {};

    leads.forEach((lead) => {
      const source = lead.source || &#39;unknown&#39;;
      sources[source] = (sources[source] || 0) + 1;
    });

    return Object.entries(sources)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([source, count]) => ({ source, count }));
  }

  // Calculate performance metrics
  calculatePerformanceMetrics(events, leads) {
    const now = new Date();
    const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const recentEvents = events.filter((event) => new Date(event.timestamp) > last24Hours);
    const recentLeads = leads.filter((lead) => new Date(lead.created_at) > last24Hours);

    return {
      eventsLast24Hours: recentEvents.length,
      leadsLast24Hours: recentLeads.length,
      averageResponseTime: this.calculateAverageResponseTime(leads),
      leadQualityScore: this.calculateLeadQualityScore(leads),
      revenuePotential: this.calculateRevenuePotential(leads),
    };
  }

  // Calculate average response time
  calculateAverageResponseTime(leads) {
    const responseTimes = leads
      .filter((lead) => lead.firstResponseTime)
      .map((lead) => {
        const created = new Date(lead.created_at);
        const responded = new Date(lead.firstResponseTime);
        return responded.getTime() - created.getTime();
      });

    if (responseTimes.length === 0) return 0;

    const averageMs = responseTimes.reduce((sum, time) => sum + time, 0) / responseTimes.length;
    return Math.round(averageMs / (1000 * 60)); // Convert to minutes
  }

  // Calculate lead quality score
  calculateLeadQualityScore(leads) {
    if (leads.length === 0) return 0;

    const qualityScores = leads.map((lead) => {
      let score = 0;

      // Revenue scoring
      const revenueScore =
        {
          &#39;under-100k&#39;: 10,
          &#39;100k-500k&#39;: 25,
          &#39;500k-1m&#39;: 50,
          &#39;1m-10m&#39;: 75,
          &#39;10m-50m&#39;: 90,
          &#39;50m+&#39;: 100,
        }[lead.revenue] || 0;

      // Priority scoring
      const priorityScore =
        {
          low: 10,
          medium: 30,
          high: 60,
          urgent: 100,
        }[lead.priority] || 0;

      score = (revenueScore + priorityScore) / 2;
      return score;
    });

    const totalScore = qualityScores.reduce((sum, score) => sum + score, 0);
    return Math.round(totalScore / qualityScores.length);
  }

  // Calculate revenue potential
  calculateRevenuePotential(leads) {
    const revenueMap = {
      &#39;under-100k&#39;: 50000,
      &#39;100k-500k&#39;: 300000,
      &#39;500k-1m&#39;: 750000,
      &#39;1m-10m&#39;: 5500000,
      &#39;10m-50m&#39;: 30000000,
      &#39;50m+&#39;: 100000000,
    };

    const totalPotential = leads.reduce((sum, lead) => {
      const baseRevenue = revenueMap[lead.revenue] || 0;
      const multiplier = (lead.leadScore || 50) / 100;
      return sum + baseRevenue * multiplier;
    }, 0);

    return Math.round(totalPotential);
  }

  // Initialize external providers
  async initializeProviders() {
    try {
      // Initialize Mixpanel
      if (window.mixpanel && typeof window.mixpanel.init === &#39;function&#39;) {
        window.mixpanel.init(process.env.REACT_APP_MIXPANEL_TOKEN);
      }

      // Initialize Amplitude
      if (
        window.amplitude &&
        window.amplitude.getInstance &&
        typeof window.amplitude.getInstance().init === &#39;function&#39;
      ) {
        window.amplitude.getInstance().init(process.env.REACT_APP_AMPLITUDE_API_KEY);
      }

      // Initialize Segment
      if (window.analytics && typeof window.analytics.load === &#39;function&#39;) {
        window.analytics.load(process.env.REACT_APP_SEGMENT_WRITE_KEY);
      }
    } catch (error) {
      }
  }

  // Utility functions
  generateSessionId() {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  getUserId() {
    let userId = localStorage.getItem(&#39;suggestly_user_id&#39;);
    if (!userId) {
      userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem(&#39;suggestly_user_id&#39;, userId);
    }
    return userId;
  }

  // Export analytics data
  exportAnalyticsData() {
    return {
      events: this.events,
      leads: this.leadData,
      dashboard: this.getDashboardData(),
      session: {
        sessionId: this.sessionId,
        userId: this.userId,
        initialized: this.isInitialized,
      } };
  }

  // Clear analytics data
  clearAnalyticsData() {
    this.events = [];
    this.leadData = {};
    localStorage.removeItem(&#39;suggestly_leads&#39;);
    localStorage.removeItem(&#39;suggestly_user_id&#39;);
  }
}

// Create singleton instance
const analyticsService = new AnalyticsService();

// Export functions
export const initializeAnalytics = () => analyticsService.initialize();
export const trackPageView = (pageName, customData) =>
  analyticsService.trackPageView(pageName, customData);
export const trackLeadGeneration = (leadData) => analyticsService.trackLeadGeneration(leadData);
export const trackFormInteraction = (formName, action, fieldData) =>
  analyticsService.trackFormInteraction(formName, action, fieldData);
export const trackLeadScoreChange = (oldScore, newScore, factors) =>
  analyticsService.trackLeadScoreChange(oldScore, newScore, factors);
export const trackEmailInteraction = (emailType, recipient, status, metadata) =>
  analyticsService.trackEmailInteraction(emailType, recipient, status, metadata);
export const trackSMSNotification = (recipient, message, status) =>
  analyticsService.trackSMSNotification(recipient, message, status);
export const trackEngagement = (action, duration, metadata) =>
  analyticsService.trackEngagement(action, duration, metadata);
export const trackConversionFunnel = (stage, data) =>
  analyticsService.trackConversionFunnel(stage, data);
export const trackBusinessIntelligence = (metric, value, context) =>
  analyticsService.trackBusinessIntelligence(metric, value, context);
export const trackError = (error, context) => analyticsService.trackError(error, context);
export const getDashboardData = () => analyticsService.getDashboardData();
export const exportAnalyticsData = () => analyticsService.exportAnalyticsData();
export const clearAnalyticsData = () => analyticsService.clearAnalyticsData();

export default analyticsService;
