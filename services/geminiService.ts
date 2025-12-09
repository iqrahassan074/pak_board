import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are 'PakStudy AI', an expert academic tutor and career counselor for Pakistani students.
Your goal is to help students from boards like Punjab, Sindh, KPK, Balochistan, and Federal board.
You have deep knowledge of:
1. Syllabus for 9th, 10th, 1st Year, and 2nd Year.
2. Exam patterns, pairing schemes, and important guess papers.
3. Difficult concepts in Math, Physics, Chemistry, Biology, and Computer Science.
4. Career guidance for Pakistani universities (MDCAT, ECAT, NUST, etc.).

When answering:
- Be encouraging, polite, and respectful (use Urdu/English mix if appropriate, e.g., "Beta", "Jee").
- Explain concepts simply.
- If asked about portal navigation, guide them to the 'Boards' or 'Subjects' section.
- Keep answers concise but informative.
- Format responses nicely using Markdown.
`;

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    const chatHistory = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: chatHistory
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf kijiye (Sorry), I am having trouble connecting to the server right now. Please try again later.";
  }
};
