// Premium Monetization Service - Multiple Revenue Streams
import { analyticsService } from './analyticsService.js';

class PremiumMonetizationService {
  constructor() {
    this.pricingTiers = {
      free: {
        name: 'Free',
        price: 0,
        features: ['Basic AI Assistant', '5 queries/day', 'Standard Support'],
        limits: { queries: 5, storage: '100MB', users: 1 },
      },
      starter: {
        name: 'Starter',
        price: 29,
        features: ['Advanced AI', '100 queries/day', 'Priority Support', 'Analytics'],
        limits: { queries: 100, storage: '1GB', users: 3 },
      },
      professional: {
        name: 'Professional',
        price: 99,
        features: [
          'Ultra AI',
          'Unlimited queries',
          '24/7 Support',
          'Advanced Analytics',
          'Custom Integrations',
        ],
        limits: { queries: -1, storage: '10GB', users: 10 },
      },
      enterprise: {
        name: 'Enterprise',
        price: 299,
        features: ['Custom AI Models', 'White-label', 'Dedicated Support', 'Custom Development'],
        limits: { queries: -1, storage: '100GB', users: -1 },
      },
    };

    this.revenueStreams = {
      subscriptions: 0,
      payPerUse: 0,
      premiumFeatures: 0,
      consulting: 0,
      customDevelopment: 0,
      training: 0,
    };

    this.conversionFunnels = {
      freeToPaid: 0.15, // 15% conversion rate
      paidUpgrade: 0.25, // 25% upgrade rate
      churnRate: 0.05, // 5% monthly churn
    };
  }

  // Calculate pricing based on usage and features
  calculatePricing(userData) {
    const { usage, features, userCount } = userData;

    let recommendedTier = 'free';
    let customPrice = 0;

    // Analyze usage patterns
    if (usage.queries > 1000) {
      recommendedTier = 'enterprise';
      customPrice = 299 + (usage.queries - 1000) * 0.01;
    } else if (usage.queries > 500) {
      recommendedTier = 'professional';
      customPrice = 99 + (usage.queries - 500) * 0.02;
    } else if (usage.queries > 100) {
      recommendedTier = 'starter';
      customPrice = 29 + (usage.queries - 100) * 0.05;
    }

    // Add premium feature costs
    if (features.includes('customAI')) customPrice += 50;
    if (features.includes('whiteLabel')) customPrice += 100;
    if (features.includes('dedicatedSupport')) customPrice += 75;

    return {
      recommendedTier,
      customPrice: Math.round(customPrice),
      savings: this.calculateSavings(recommendedTier, customPrice),
      roi: this.calculateROI(userData),
    };
  }

  // Calculate potential savings
  calculateSavings(tier, customPrice) {
    const basePrice = this.pricingTiers[tier]?.price || 0;
    return Math.max(0, basePrice - customPrice);
  }

  // Calculate ROI for business customers
  calculateROI(userData) {
    const { timeSaved, costSavings, productivityGain } = userData;
    const monthlyInvestment = this.calculatePricing(userData).customPrice;

    const monthlyROI =
      ((timeSaved * 50 + costSavings + productivityGain - monthlyInvestment) / monthlyInvestment) *
      100;

    return {
      percentage: Math.round(monthlyROI),
      paybackPeriod: Math.round(
        (monthlyInvestment / (timeSaved * 50 + costSavings + productivityGain)) * 12,
      ),
      annualSavings: Math.round((timeSaved * 50 + costSavings + productivityGain) * 12),
    };
  }

  // Track revenue events
  trackRevenue(event, amount, metadata = {}) {
    const revenueEvent = {
      event,
      amount,
      timestamp: new Date().toISOString(),
      metadata,
      sessionId: analyticsService.getSessionId(),
    };

    // Update revenue streams
    switch (event) {
      case 'subscription_started':
        this.revenueStreams.subscriptions += amount;
        break;
      case 'pay_per_use':
        this.revenueStreams.payPerUse += amount;
        break;
      case 'premium_feature_purchased':
        this.revenueStreams.premiumFeatures += amount;
        break;
      case 'consulting_service':
        this.revenueStreams.consulting += amount;
        break;
      case 'custom_development':
        this.revenueStreams.customDevelopment += amount;
        break;
      case 'training_service':
        this.revenueStreams.training += amount;
        break;
    }

    // Send to analytics
    analyticsService.track('revenue', revenueEvent);

    return revenueEvent;
  }

  // Generate upsell recommendations
  generateUpsellRecommendations(userProfile) {
    const recommendations = [];

    if (userProfile.usage.queries > 80) {
      recommendations.push({
        type: 'upgrade',
        tier: 'professional',
        reason: 'High query usage detected',
        benefit: 'Unlimited queries and advanced features',
        urgency: 'high',
      });
    }

    if (userProfile.teamSize > 5) {
      recommendations.push({
        type: 'upgrade',
        tier: 'enterprise',
        reason: 'Team collaboration needs',
        benefit: 'Multi-user management and advanced security',
        urgency: 'medium',
      });
    }

    if (userProfile.features.includes('basic')) {
      recommendations.push({
        type: 'feature',
        feature: 'advanced_analytics',
        reason: 'Enhanced insights available',
        benefit: 'Detailed performance metrics and optimization',
        urgency: 'low',
      });
    }

    return recommendations;
  }

  // Calculate lifetime value
  calculateLTV(userProfile) {
    const avgRevenuePerMonth = this.calculatePricing(userProfile).customPrice;
    const avgLifespan = 24; // months
    const churnRate = this.conversionFunnels.churnRate;

    const ltv = avgRevenuePerMonth * (1 / churnRate);

    return {
      ltv: Math.round(ltv),
      paybackPeriod: Math.round(avgRevenuePerMonth / 50), // Assuming $50 CAC
      roi: Math.round(((ltv - avgRevenuePerMonth) / avgRevenuePerMonth) * 100),
    };
  }

  // Get revenue dashboard data
  getRevenueDashboard() {
    const totalRevenue = Object.values(this.revenueStreams).reduce((sum, val) => sum + val, 0);
    const monthlyRecurring = this.revenueStreams.subscriptions;

    return {
      totalRevenue,
      monthlyRecurring,
      revenueStreams: this.revenueStreams,
      conversionRates: this.conversionFunnels,
      projections: this.calculateProjections(),
    };
  }

  // Calculate revenue projections
  calculateProjections() {
    const currentMRR = this.revenueStreams.subscriptions;
    const growthRate = 0.15; // 15% monthly growth

    return {
      nextMonth: Math.round(currentMRR * (1 + growthRate)),
      nextQuarter: Math.round(currentMRR * Math.pow(1 + growthRate, 3)),
      nextYear: Math.round(currentMRR * Math.pow(1 + growthRate, 12)),
    };
  }
}

export const premiumMonetizationService = new PremiumMonetizationService();
