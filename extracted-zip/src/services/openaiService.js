import OpenAI from &#39;openai&#39;;
import advancedAIService from &#39;./advancedAIService&#39;;

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // Note: In production, use a backend proxy
});

export const openaiService = {
  // Generate AI response for chat
  async generateChatResponse(messages, model = &#39;gpt-3.5-turbo&#39;) {
    try {
      const completion = await openai.chat.completions.create({
        model: model,
        messages: messages,
        max_tokens: 1000,
        temperature: 0.7,
      });

      return {
        success: true,
        response: completion.choices[0].message.content,
        usage: completion.usage,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  // Generate content for different sections
  async generateContent(prompt, type = &#39;general&#39;, model = &#39;gpt-3.5-turbo&#39;) {
    const systemPrompts = {
      hero: &#39;You are an expert copywriter for luxury AI platforms. Create compelling, sophisticated content that appeals to high-net-worth individuals and enterprise clients.&#39;,
      features:
        &#39;You are a technical writer specializing in AI and enterprise solutions. Create clear, professional descriptions of advanced features.&#39;,
      pricing:
        &#39;You are a sales copywriter for premium services. Create persuasive, value-focused content for high-end pricing tiers.&#39;,
      general:
        &#39;You are an AI assistant for a luxury AI platform. Provide helpful, professional responses.&#39;,
    };

    const messages = [
      { role: &#39;system&#39;, content: systemPrompts[type] || systemPrompts.general },
      { role: &#39;user&#39;, content: prompt },
    ];

    return await this.generateChatResponse(messages, model);
  },

  // Analyze business requirements and provide AI insights
  async analyzeBusinessRequirements(requirements) {
    const prompt = `Analyze the following business requirements and provide strategic AI recommendations:

Requirements: ${requirements}

Please provide:
1. Key AI opportunities
2. Implementation strategy
3. Expected ROI
4. Risk assessment
5. Timeline recommendations

Format as a professional business analysis.`;

    return await this.generateContent(prompt, &#39;general&#39;, &#39;gpt-4&#39;);
  },

  // Generate personalized consultation responses
  async generateConsultationResponse(clientData, inquiryType) {
    const prompt = `Generate a personalized consultation response for a potential client:

Client Information:
- Name: ${clientData.firstName} ${clientData.lastName}
- Company: ${clientData.company}
- Position: ${clientData.position}
- Annual Revenue: ${clientData.revenue}
- Inquiry Type: ${inquiryType}
- Requirements: ${clientData.requirements}

Create a professional, personalized response that:
1. Acknowledges their specific needs
2. Demonstrates understanding of their business
3. Outlines relevant AI solutions
4. Includes next steps
5. Maintains luxury brand voice`;

    return await this.generateContent(prompt, &#39;general&#39;, &#39;gpt-4&#39;);
  },

  // Advanced AI Analysis with Quantum and Predictive Features
  async performAdvancedAnalysis(prompt, options = {}) {
    try {
      return await advancedAIService.performAdvancedAnalysis(prompt, {
        includeQuantum: true,
        includePredictive: true,
        ...options,
      });
    } catch (error) {
      return this.generateContent(prompt, &#39;general&#39;, &#39;gpt-4&#39;);
    }
  },

  // Quantum-Inspired Analysis
  async performQuantumAnalysis(data) {
    try {
      return await advancedAIService.performQuantumAnalysis(data);
    } catch (error) {
      return {
        success: false,
        error: &#39;Quantum analysis unavailable&#39;,
        fallback: await this.generateContent(
          &#39;Analyze this data: &#39; + JSON.stringify(data),
          &#39;general&#39;,
          &#39;gpt-4&#39;
        ),
      };
    }
  },

  // Predictive Modeling
  async performPredictiveModeling(historicalData, timeframe = &#39;1y&#39;) {
    try {
      return await advancedAIService.performPredictiveModeling(historicalData, timeframe);
    } catch (error) {
      return {
        success: false,
        error: &#39;Predictive modeling unavailable&#39;,
        fallback: await this.generateContent(
          &#39;Analyze historical trends: &#39; + JSON.stringify(historicalData),
          &#39;general&#39;,
          &#39;gpt-4&#39;
        ),
      };
    }
  },

  // AI Health Check
  async healthCheck() {
    try {
      return await advancedAIService.healthCheck();
    } catch (error) {
      return { status: &#39;unhealthy&#39;, error: error.message };
    }
  },

  // Enhanced Content Generation with Advanced Features
  async generateAdvancedContent(prompt, type = &#39;general&#39;, options = {}) {
    try {
      const enhancedPrompt = `Generate advanced ${type} content with quantum-inspired insights and predictive analysis:

${prompt}

Apply:
- Multi-dimensional analysis
- Future scenario modeling
- Risk assessment
- Confidence metrics
- Actionable recommendations`;

      return await this.performAdvancedAnalysis(enhancedPrompt, options);
    } catch (error) {
      return this.generateContent(prompt, type, &#39;gpt-4&#39;);
    }
  } };
