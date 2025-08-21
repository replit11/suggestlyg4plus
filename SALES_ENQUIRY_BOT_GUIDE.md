# Sales Enquiry Bot System - Complete Guide

## Overview

The Sales Enquiry Bot System is a comprehensive solution for handling sales enquiries through AI-powered conversations. It includes intelligent lead scoring, automated responses, and seamless integration with your existing sales workflow.

## Components

### 1. SalesEnquiryService (`src/services/salesEnquiryService.js`)

The core service that handles all sales enquiry processing, lead scoring, and response generation.

**Key Features:**

- Intelligent enquiry classification
- Dynamic lead scoring (0-100%)
- Automated response generation
- Lead storage and management
- High-value lead notifications

**Usage:**

```javascript
import salesEnquiryService from '../services/salesEnquiryService.js';

// Handle a sales enquiry
const response = await salesEnquiryService.handleSalesEnquiry(
  'What are your pricing plans for enterprise solutions?',
  { userType: 'enterprise', source: 'website' },
);

console.log(response);
// {
//   message: "Our Enterprise Plan offers custom pricing...",
//   actions: ['view_pricing', 'schedule_consultation'],
//   leadScore: 85,
//   nextSteps: ['Schedule immediate consultation', 'Receive custom proposal']
// }
```

### 2. AIUltraPremiumAssistant (`src/components/AIUltraPremiumAssistant.jsx`)

Enhanced AI assistant with integrated sales enquiry handling.

**Features:**

- Automatic sales enquiry detection
- Interactive action buttons
- Lead score visualization
- Next steps recommendations
- Voice and text input support

**Integration:**
The assistant automatically detects sales-related keywords and routes enquiries to the sales service.

### 3. SalesEnquiryBot (`src/components/SalesEnquiryBot.jsx`)

Standalone, embeddable sales bot component.

**Props:**

- `position`: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
- `theme`: 'dark' | 'light'
- `autoOpen`: boolean
- `onLeadGenerated`: callback function

**Usage:**

```jsx
import SalesEnquiryBot from '../components/SalesEnquiryBot.jsx';

function App() {
  const handleLeadGenerated = (lead) => {
    console.log('High-value lead:', lead);
    // Handle lead notification
  };

  return (
    <div>
      <h1>Your Website</h1>
      <SalesEnquiryBot
        position="bottom-right"
        theme="dark"
        autoOpen={false}
        onLeadGenerated={handleLeadGenerated}
      />
    </div>
  );
}
```

### 4. SalesEnquiryDashboard (`src/components/SalesEnquiryDashboard.jsx`)

Comprehensive dashboard for managing and tracking sales enquiries.

**Features:**

- Real-time enquiry tracking
- Lead score analytics
- Status management
- Export functionality
- Advanced filtering and search

## Sales Enquiry Types

The bot can handle various types of sales enquiries:

### 1. Pricing Enquiries

**Keywords:** price, cost, pricing, how much
**Response:** Detailed pricing information with plan comparisons

### 2. Plan Enquiries

**Keywords:** plan, package, basic, professional, enterprise
**Response:** Specific plan details and recommendations

### 3. Feature Enquiries

**Keywords:** feature, what, include, capabilities
**Response:** Feature descriptions and demonstrations

### 4. Platform Enquiries

**Keywords:** platform, hosting, deploy, vercel, netlify
**Response:** Platform-specific information and pricing

### 5. Timeline Enquiries

**Keywords:** timeline, how long, when, urgent
**Response:** Project timelines and urgency handling

### 6. Support Enquiries

**Keywords:** support, help, assistance
**Response:** Support options and contact information

## Lead Scoring System

The system uses an intelligent scoring algorithm (0-100%) based on:

### Revenue Indicators

- Enterprise/Large corporation: +30 points
- Business/Company: +20 points
- Startup/Small: +10 points

### Urgency Indicators

- Urgent/ASAP/Immediate: +25 points
- Soon/Quick: +15 points

### Budget Indicators

- Budget/Cost/Price mentioned: +10 points
- Custom/Enterprise: +20 points

### Technical Indicators

- Integration/API/Custom: +15 points
- Platform/Hosting: +10 points

### Context-Based Scoring

- User type: +20 points (enterprise)
- Has budget: +15 points
- Is urgent: +25 points

## Response Actions

The bot provides interactive action buttons for each response:

### Primary Actions

- **View Pricing**: Navigate to pricing page
- **Schedule Consultation**: Open consultation booking
- **Compare Plans**: Show plan comparison
- **View Features**: Display feature details
- **View Demo**: Open demo page
- **Get Quote**: Request custom quote
- **Get Proposal**: Request detailed proposal

### Support Actions

- **Contact Support**: Open support contact
- **View Documentation**: Access documentation
- **Learn More**: Additional information

## Integration Examples

### 1. Basic Integration

```jsx
import SalesEnquiryBot from './components/SalesEnquiryBot.jsx';

function HomePage() {
  return (
    <div>
      <h1>Welcome to Suggestly Elite</h1>
      <p>Your AI-powered website solution</p>

      <SalesEnquiryBot position="bottom-right" theme="dark" />
    </div>
  );
}
```

### 2. Advanced Integration with Lead Handling

```jsx
import SalesEnquiryBot from './components/SalesEnquiryBot.jsx';
import { sendLeadNotification } from './services/notificationService.js';

function App() {
  const handleLeadGenerated = async (lead) => {
    if (lead.leadScore >= 80) {
      // High-value lead - immediate action
      await sendLeadNotification({
        type: 'high_value_lead',
        leadScore: lead.leadScore,
        message: lead.message,
        priority: 'urgent',
      });

      // Show success message
      toast.success('🎯 High-value lead detected! Our team will contact you shortly.');
    } else if (lead.leadScore >= 60) {
      // Medium-value lead - follow up
      await sendLeadNotification({
        type: 'medium_value_lead',
        leadScore: lead.leadScore,
        message: lead.message,
        priority: 'normal',
      });
    }
  };

  return (
    <div>
      <SalesEnquiryBot onLeadGenerated={handleLeadGenerated} autoOpen={false} />
    </div>
  );
}
```

### 3. Custom Styling

```jsx
function CustomStyledBot() {
  return (
    <div className="custom-sales-bot">
      <SalesEnquiryBot theme="light" position="bottom-left" />
    </div>
  );
}
```

## Configuration

### Environment Variables

```env
# Email service configuration
REACT_APP_EMAIL_API_KEY=your_email_api_key
REACT_APP_EMAIL_DOMAIN=your_email_domain
REACT_APP_FROM_EMAIL=noreply@suggestly.com

# Sales team contacts
REACT_APP_SALES_EMAIL=sales@suggestly.com
REACT_APP_SALES_PHONE=+1-555-123-4567
```

### Pricing Configuration

Update pricing data in `salesEnquiryService.js`:

```javascript
this.pricingData = {
  plans: {
    basic: {
      name: 'Basic Plan',
      price: 99,
      period: 'month',
      features: [...]
    },
    professional: {
      name: 'Professional Plan',
      price: 299,
      period: 'month',
      features: [...]
    },
    enterprise: {
      name: 'Enterprise Plan',
      price: 'Custom',
      period: 'custom',
      features: [...]
    }
  },
  platforms: {
    vercel: { name: 'Vercel', basePrice: 20, features: [...] },
    netlify: { name: 'Netlify', basePrice: 19, features: [...] },
    // ... more platforms
  }
};
```

## Best Practices

### 1. Lead Response Times

- **High-value leads (80%+)**: Respond within 2 hours
- **Medium-value leads (60-79%)**: Respond within 24 hours
- **Low-value leads (<60%)**: Respond within 48 hours

### 2. Follow-up Sequence

1. Immediate auto-response with relevant information
2. Sales team notification for qualified leads
3. Personalized follow-up based on lead score
4. Regular nurturing for long-term prospects

### 3. Lead Qualification

- Use lead scoring to prioritize follow-up
- Segment leads by type and urgency
- Track conversion rates by lead score
- Optimize scoring algorithm based on results

### 4. Integration Tips

- Place the bot on high-traffic pages
- Use different themes for different page types
- Implement lead tracking analytics
- Set up automated follow-up sequences

## Troubleshooting

### Common Issues

1. **Bot not responding**
   - Check console for errors
   - Verify salesEnquiryService import
   - Ensure all dependencies are installed

2. **Lead scoring not working**
   - Verify keyword detection logic
   - Check user context parameters
   - Review scoring algorithm

3. **Actions not working**
   - Verify URL paths are correct
   - Check action mapping in handleActionClick
   - Ensure proper event handling

### Debug Mode

Enable debug logging in the sales service:

```javascript
// In salesEnquiryService.js
const DEBUG = process.env.NODE_ENV === 'development';

if (DEBUG) {
  console.log('Sales enquiry processed:', {
    input: userInput,
    response: response,
    leadScore: response.leadScore,
  });
}
```

## Analytics and Reporting

### Key Metrics to Track

- Total enquiries received
- Lead score distribution
- Conversion rates by score
- Response time metrics
- Action button click rates
- Bot engagement duration

### Dashboard Features

- Real-time enquiry tracking
- Lead score analytics
- Status management
- Export functionality
- Performance metrics

## Security Considerations

1. **Data Protection**
   - Encrypt sensitive lead data
   - Implement proper access controls
   - Follow GDPR compliance guidelines

2. **Input Validation**
   - Sanitize user inputs
   - Prevent injection attacks
   - Rate limit bot interactions

3. **API Security**
   - Use secure API endpoints
   - Implement authentication
   - Monitor for abuse

## Future Enhancements

### Planned Features

- Multi-language support
- Advanced AI personality customization
- Integration with CRM systems
- Predictive lead scoring
- Automated follow-up sequences
- Voice interaction support

### Customization Options

- Custom response templates
- Brand-specific styling
- Industry-specific knowledge base
- Custom action workflows

## Support

For technical support or questions about the Sales Enquiry Bot System:

- **Documentation**: Check this guide and inline code comments
- **Issues**: Review console logs and error messages
- **Enhancements**: Submit feature requests through the development team

---

**Version:** 2.0.0  
**Last Updated:** 2025-01-27  
**Author:** Tyron Mitchell  
**License:** MIT






