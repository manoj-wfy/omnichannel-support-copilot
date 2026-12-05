import OpenAI from 'openai';

export async function generateSupportReply(ticketMessage: string) {
  // 1. Hamesha ke liye Mock Mode ON kar rahe hain (Abhi testing ke liye)
  const USE_MOCK_MODE = true; 

  if (USE_MOCK_MODE) {
    console.log(">>> MOCK MODE ACTIVE: Generating smart demo response.");
    await new Promise((resolve) => setTimeout(resolve, 1000)); 
    
    const isAngry = ticketMessage.toLowerCase().match(/not working|bad|worst|angry|refund|error|fail|broken|delay/);
    const sentiment = isAngry ? 'Negative' : 'Neutral';
    
    return {
      sentiment: sentiment,
      suggestedReply: `Hi there, thank you for reaching out. We understand your concern regarding "${ticketMessage.substring(0, 30)}...". Our team has been notified and we are looking into this on priority. We will get back to you with a resolution shortly.`,
    };
  }

  // 2. Real AI Call (Sirf tab chalega jab aap upar USE_MOCK_MODE ko false karenge)
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) throw new Error("No API Key");

    const openai = new OpenAI({
      apiKey: apiKey,
      baseURL: 'https://openrouter.ai/api/v1',
    });

    const response = await openai.chat.completions.create({
      model: 'meta-llama/llama-3-8b-instruct:free',
      messages: [
        {
          role: 'system',
          content: `You are an expert customer support agent. Analyze the customer message. Return a JSON object with two fields: "sentiment" (Positive, Neutral, or Negative) and "suggestedReply" (a professional, empathetic response).`,
        },
        { role: 'user', content: ticketMessage },
      ],
      response_format: { type: 'json_object' }, 
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    return {
      sentiment: result.sentiment || 'Neutral',
      suggestedReply: result.suggestedReply || 'Could not generate reply.',
    };
  } catch (error) {
    console.error('Real API Error (But app will not crash):', error);
    // Agar asli API fail ho jaye, toh bhi ye error nahi dega, balki ye reply dega
    return {
      sentiment: 'Neutral',
      suggestedReply: `Hi there, we have received your message: "${ticketMessage.substring(0, 30)}...". A support agent will review this and reply to you shortly.`,
    };
  }
}   