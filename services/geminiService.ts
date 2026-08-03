
import { GoogleGenAI, Type } from "@google/genai";
import { AIDecision, ActionType } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const decisionSchema = {
    type: Type.OBJECT,
    properties: {
        action: { 
            type: Type.STRING,
            enum: Object.values(ActionType),
            description: "The trading action to take."
        },
        symbol: { 
            type: Type.STRING,
            description: "The cryptocurrency trading pair symbol, e.g., BTCUSDT."
        },
        reasoning: {
            type: Type.STRING,
            description: "A concise explanation for the decision, based on the trading philosophy."
        },
        entryPrice: {
            type: Type.NUMBER,
            description: "The suggested entry price for a new trade. 0 if not applicable."
        },
        stopLoss: {
            type: Type.NUMBER,
            description: "The suggested stop-loss price. 0 if not applicable."
        },
        takeProfit: {
            type: Type.NUMBER,
            description: "The suggested take-profit price. 0 if not applicable."
        },
        riskPercentage: {
            type: Type.NUMBER,
            description: "The percentage of portfolio to risk on this trade. Must be between 0 and 5. 0 if not applicable."
        }
    },
    required: ["action", "symbol", "reasoning", "entryPrice", "stopLoss", "takeProfit", "riskPercentage"]
};

export const analyzeSignalWithGemini = async (signal: string, philosophy: string): Promise<AIDecision> => {
    const prompt = `
        You are an AI assistant for a crypto trading bot. Your task is to analyze an incoming trade signal and, based on the user's trading philosophy, decide on a course of action.

        **User's Trading Philosophy & Rules:**
        ---
        ${philosophy}
        ---

        **Incoming Signal:**
        ---
        ${signal}
        ---

        **Instructions:**
        1.  Carefully read the signal and extract key information (symbol, direction, prices).
        2.  Evaluate this signal against the user's trading philosophy.
        3.  Determine the most appropriate action: BUY, SELL, HOLD, CLOSE, UPDATE_SL, or UPDATE_TP.
        4.  If opening a new trade (BUY/SELL), strictly adhere to the risk management rules in the philosophy. The risk percentage MUST NOT exceed the user's defined maximum.
        5.  For updates (UPDATE_SL, CLOSE), apply the action to the relevant symbol.
        6.  If the signal is just an observation or doesn't warrant immediate action, choose HOLD.
        7.  Provide a concise reasoning for your decision.
        8.  Return your decision in the specified JSON format.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: decisionSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedDecision = JSON.parse(jsonText) as AIDecision;

        // Basic validation
        if (!Object.values(ActionType).includes(parsedDecision.action)) {
            throw new Error(`Invalid action received from AI: ${parsedDecision.action}`);
        }

        return parsedDecision;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a valid decision from the AI. The model may have returned an invalid format or an error occurred.");
    }
};
