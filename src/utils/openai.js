import { GoogleGenerativeAI } from '@google/generative-ai';

// Using Gemini API temporarily - will switch to OpenAI later
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_OPENAI_API_KEY);

// Retry function with exponential backoff
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function getChatResponse(messages) {
  // Try multiple models as fallbacks
  const modelNames = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];
  const maxRetries = 3;
  
  for (const modelName of modelNames) {
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });

        // Enhanced prompt engineering for more natural, detailed responses
        const systemPrompt = `You are ChatGPT, a large language model trained by OpenAI. You should respond in a helpful, detailed, and conversational manner. 

Key guidelines for your responses:
- Be thorough and informative while remaining clear and engaging
- Provide detailed explanations with examples when helpful
- Use a natural, conversational tone as if speaking to a friend
- Break down complex topics into understandable parts
- Include relevant context and background information
- Use formatting like bullet points or numbered lists when appropriate
- Be encouraging and supportive in your responses
- Show enthusiasm for helping the user learn and understand

Remember to be comprehensive but not overwhelming, and always aim to be genuinely helpful.`;

        // Format the conversation with enhanced context
        let conversationText = systemPrompt + "\n\n";
        
        // Add conversation history
        for (const message of messages) {
          if (message.role === 'user') {
            conversationText += `Human: ${message.content}\n\n`;
          } else {
            conversationText += `Assistant: ${message.content}\n\n`;
          }
        }
        
        conversationText += "Assistant: ";

        const result = await model.generateContent({
          contents: [{
            role: 'user',
            parts: [{
              text: conversationText
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topP: 0.8,
            topK: 40,
            maxOutputTokens: 2048,
          },
        });

        const response = await result.response;
        const text = response.text();
        
        // Clean up the response to remove any potential prompt leakage
        const cleanedText = text
          .replace(/^Assistant:\s*/i, '')
          .replace(/^Human:\s*/i, '')
          .trim();
        
        return cleanedText;
      } catch (error) {
        console.log(`Attempt ${attempt + 1} with model ${modelName} failed:`, error.message);
        
        // If it's a 503 (overloaded), wait and retry
        if (error.message.includes('503') || error.message.includes('overloaded')) {
          if (attempt < maxRetries - 1) {
            const waitTime = Math.pow(2, attempt) * 1000; // Exponential backoff: 1s, 2s, 4s
            console.log(`Service overloaded, waiting ${waitTime}ms before retry...`);
            await sleep(waitTime);
            continue;
          }
        }
        
        // If it's a 404 (model not found), try next model
        if (error.message.includes('404') || error.message.includes('not found')) {
          break; // Try next model
        }
        
        // If it's the last attempt with the last model, throw the error
        if (attempt === maxRetries - 1 && modelName === modelNames[modelNames.length - 1]) {
          throw error;
        }
      }
    }
  }
  
  // If we get here, all models and retries failed
  throw new Error('All AI models are currently unavailable. Please try again in a few moments.');
}
