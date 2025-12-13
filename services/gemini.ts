import { GoogleGenAI } from "@google/genai";
import { Chapter, Character, WorldSetting } from '../types';

export class AIService {
  private ai: GoogleGenAI;
  private model: string = 'gemini-2.5-flash';

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  /**
   * Constructs a "Three-Level Memory" prompt
   * Level 1: World Context (Static, high-level)
   * Level 2: Character Context (Active characters)
   * Level 3: Immediate Context (Previous text)
   */
  private buildPrompt(
    instruction: string,
    previousContent: string,
    characters: Character[],
    worldSettings: WorldSetting[],
    summary?: string
  ): string {
    const worldContext = worldSettings.length > 0 
      ? `WORLD SETTING:\n${worldSettings.map(w => `- ${w.title}: ${w.content}`).join('\n')}\n`
      : '';
    
    const charContext = characters.length > 0
      ? `CHARACTERS:\n${characters.map(c => `- ${c.name} (${c.role}): ${c.personality}`).join('\n')}\n`
      : '';

    const summaryContext = summary 
      ? `PREVIOUS SUMMARY:\n${summary}\n`
      : '';

    const recentContext = previousContent 
      ? `RECENT CONTENT:\n${previousContent.slice(-2000)}\n` // Limit to last ~2000 chars for immediate flow
      : '';

    return `
    You are an expert novel writing assistant.
    
    ${worldContext}
    ${charContext}
    ${summaryContext}
    ${recentContext}
    
    TASK:
    ${instruction}
    `;
  }

  async continueStory(
    previousContent: string,
    characters: Character[],
    worldSettings: WorldSetting[],
    additionalInstruction: string = "Continue the story naturally."
  ): Promise<string> {
    try {
      const prompt = this.buildPrompt(additionalInstruction, previousContent, characters, worldSettings);
      
      const response = await this.ai.models.generateContent({
        model: this.model,
        contents: prompt,
        config: {
            temperature: 0.8,
            topK: 40,
            topP: 0.95,
        }
      });
      
      return response.text || "";
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }

  async generateIdeas(
    context: string,
    count: number = 3
  ): Promise<string> {
    const prompt = `Based on the following context, generate ${count} creative plot twist ideas:\n\n${context}`;
    const response = await this.ai.models.generateContent({
        model: this.model,
        contents: prompt,
    });
    return response.text || "";
  }

  async refineText(text: string, instruction: string): Promise<string> {
    const prompt = `
    Original Text: "${text}"
    
    Instruction: ${instruction}
    
    Rewrite the text following the instruction. Maintain the original tone unless specified otherwise.
    `;
     const response = await this.ai.models.generateContent({
        model: this.model,
        contents: prompt,
    });
    return response.text || "";
  }
}