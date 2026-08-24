const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const getModel = () => {
  return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
};

const languageInstructions = {
  english: 'Respond in English.',
  hindi: 'Respond in Hindi (Devanagari script).',
  marathi: 'Respond in Marathi (Devanagari script).'
};

// Generate business analysis
async function generateBusinessAnalysis(business, language = 'english') {
  const model = getModel();
  
  const prompt = `You are a business consultant AI for local businesses in India. Analyze the following business and provide actionable insights.

Business Details:
- Name: ${business.name}
- Category: ${business.category}
- Location: ${business.location.city}, ${business.location.area}, ${business.location.state}
- Description: ${business.description || 'Not provided'}
- Target Customers: ${business.targetCustomers || 'Not specified'}
- Monthly Revenue Range: ${business.monthlyRevenue || 'Not provided'}
- Employees: ${business.employeeCount || 1}
- Years in Business: ${business.yearsInBusiness || 0}
- Products/Services: ${business.products?.map(p => p.name).join(', ') || 'Not listed'}
- Challenges: ${business.challenges?.join(', ') || 'Not specified'}
- Online Presence: Website: ${business.onlinePresence?.website || 'None'}, Instagram: ${business.onlinePresence?.instagram || 'None'}, Facebook: ${business.onlinePresence?.facebook || 'None'}

Provide analysis in this JSON format:
{
  "overview": "Brief business health overview (2-3 sentences)",
  "strengths": ["strength1", "strength2", "strength3"],
  "opportunities": ["opportunity1", "opportunity2", "opportunity3"],
  "recommendations": [
    {"title": "recommendation title", "description": "detailed description", "priority": "high/medium/low"}
  ],
  "marketingTips": ["tip1", "tip2", "tip3"],
  "growthScore": 7
}

${languageInstructions[language] || languageInstructions.english}
Return ONLY valid JSON, no markdown formatting.`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  
  // Parse JSON from response
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error('Failed to parse AI response');
}

// Generate SWOT analysis
async function generateSWOT(business, language = 'english') {
  const model = getModel();
  
  const competitorInfo = business.competitors?.length > 0
    ? `Competitors: ${business.competitors.map(c => `${c.name} (${c.strengths?.join(', ')})`).join('; ')}`
    : 'No competitor data provided';

  const prompt = `You are a business analyst. Generate a SWOT analysis for this local business in India.

Business: ${business.name}
Category: ${business.category}
Location: ${business.location.city}, ${business.location.area}
Products: ${business.products?.map(p => p.name).join(', ') || 'Not listed'}
Years: ${business.yearsInBusiness || 0}
Revenue: ${business.monthlyRevenue || 'Not provided'}
Online Presence: ${business.onlinePresence?.website ? 'Has website' : 'No website'}, ${business.onlinePresence?.instagram ? 'Has Instagram' : 'No Instagram'}
${competitorInfo}
Challenges: ${business.challenges?.join(', ') || 'None specified'}

Provide SWOT in this JSON format:
{
  "strengths": ["item1", "item2", "item3", "item4"],
  "weaknesses": ["item1", "item2", "item3", "item4"],
  "opportunities": ["item1", "item2", "item3", "item4"],
  "threats": ["item1", "item2", "item3", "item4"],
  "summary": "A brief summary paragraph about overall position"
}

${languageInstructions[language] || languageInstructions.english}
Return ONLY valid JSON, no markdown formatting.`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error('Failed to parse AI response');
}

// Generate competitor analysis
async function generateCompetitorAnalysis(business, language = 'english') {
  const model = getModel();
  
  if (!business.competitors || business.competitors.length === 0) {
    return { message: 'No competitors added yet. Add competitors to get analysis.' };
  }

  const prompt = `You are a competitive intelligence analyst for local businesses in India.

My Business: ${business.name} (${business.category})
Location: ${business.location.city}, ${business.location.area}
My Products: ${business.products?.map(p => `${p.name} - ₹${p.price}`).join(', ') || 'Not listed'}

Competitors:
${business.competitors.map(c => `- ${c.name}: Products: ${c.products?.join(', ') || 'Unknown'}, Pricing: ${c.pricing || 'Unknown'}, Strengths: ${c.strengths?.join(', ') || 'Unknown'}, Weaknesses: ${c.weaknesses?.join(', ') || 'Unknown'}`).join('\n')}

Provide competitive analysis in JSON format:
{
  "competitivePosition": "Your position relative to competitors (2-3 sentences)",
  "advantages": ["your advantage1", "your advantage2"],
  "disadvantages": ["your disadvantage1", "your disadvantage2"],
  "strategies": [
    {"competitor": "name", "strategy": "how to compete against them"}
  ],
  "pricingInsights": "Pricing comparison and suggestions",
  "differentiators": ["what makes you unique1", "what makes you unique2"]
}

${languageInstructions[language] || languageInstructions.english}
Return ONLY valid JSON, no markdown formatting.`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error('Failed to parse AI response');
}

// Generate marketing ideas
async function generateMarketingIdeas(business, language = 'english') {
  const model = getModel();
  
  const prompt = `You are a digital marketing expert for local businesses in India.

Business: ${business.name}
Category: ${business.category}
Location: ${business.location.city}, ${business.location.area}
Target Customers: ${business.targetCustomers || 'General public'}
Products: ${business.products?.map(p => p.name).join(', ') || 'Not listed'}
Online Presence: Website: ${business.onlinePresence?.website ? 'Yes' : 'No'}, Instagram: ${business.onlinePresence?.instagram ? 'Yes' : 'No'}

Generate marketing ideas in JSON format:
{
  "socialMediaPosts": [
    {"platform": "Instagram/Facebook", "idea": "post idea", "caption": "suggested caption"}
  ],
  "promotionalOffers": [
    {"title": "offer name", "description": "details", "duration": "suggested duration"}
  ],
  "festivalCampaigns": [
    {"festival": "festival name", "idea": "campaign idea"}
  ],
  "customerEngagement": ["idea1", "idea2", "idea3"],
  "contentCalendar": [
    {"day": "Monday", "content": "what to post"}
  ]
}

${languageInstructions[language] || languageInstructions.english}
Return ONLY valid JSON, no markdown formatting.`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error('Failed to parse AI response');
}

// AI Chat assistant
async function chatWithAssistant(business, message, language = 'english') {
  const model = getModel();
  
  const prompt = `You are LocalLens AI, a friendly and helpful business assistant for local businesses in India. You help business owners with advice on marketing, competitors, pricing, customer engagement, and growth strategies.

Context about the business you're helping:
- Name: ${business.name}
- Category: ${business.category}
- Location: ${business.location.city}, ${business.location.area}, ${business.location.state}
- Products: ${business.products?.map(p => p.name).join(', ') || 'Not listed'}
- Target Customers: ${business.targetCustomers || 'Not specified'}

User's question: ${message}

${languageInstructions[language] || languageInstructions.english}
Provide helpful, practical and specific advice. Keep response concise but informative (under 300 words).`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}

module.exports = {
  generateBusinessAnalysis,
  generateSWOT,
  generateCompetitorAnalysis,
  generateMarketingIdeas,
  chatWithAssistant
};
