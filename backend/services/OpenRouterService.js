import { OpenRouter } from "@openrouter/sdk";

// TODO prompt engineering for better output
const SYSTEM_PROMPT = `You are a translation assistant that converts English
text into gloss for South African Sign Language (SASL). Given text input, you
will produce a gloss output that follows the guidelines for SASL glossing.`;

class OpenRouterService {
  constructor() {
    this.client = new OpenRouter({ apiKey: process.env.OPENROUTER_API_KEY });
  }

  async sendPrompt(text) {
    const messages = [];
    
    messages.push({role: 'system', content: SYSTEM_PROMPT});
    messages.push({role: 'user', content: text});
  
    const completion = await this.client.chat.send({
      chatGenerationParams: {
        model: 'openai/gpt-oss-120b:free',
        messages: messages
      }});
    return completion.choices[0].message.content;
  }
};

export default OpenRouterService;
