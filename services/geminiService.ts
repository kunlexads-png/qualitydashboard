
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { ChatMessage, ProductType, VisionAnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-2.5-flash';

// Simulated Real-Time Data from the Dashboard for Context-Aware AI
const LIVE_DASHBOARD_CONTEXT = `
CURRENT DASHBOARD STATUS (MAY 15, 2025):
- Overall Quality Score: 88.5/100 (Below Target of 92.0). Status: WARNING.
- Critical Issue: High Mold count (15%) detected in recent Cocoa batches.
- Problematic Supplier: "Ashanti Gold Farms" (Region: Kumasi) - 20% batch failure rate due to moisture.
- Top Performing Supplier: "Dong Nai Processors" (Vietnam) - 99% consistency.
- Environmental Alert: Humidity spike (68%) in Warehouse Zone B.
- Machine Health: Roaster #3 vibration anomaly detected (Maintenance Recommended).
- Weather Forecast: Heavy rains predicted for Soubre region (Risk to sun-drying).
- Trends: Moisture content is rising (+2% vs yesterday).
`;

export const analyzeImage = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          { text: prompt }
        ]
      }
    });
    return response.text || "Unable to analyze image.";
  } catch (error) {
    console.error("Error analyzing image:", error);
    return "Error analyzing image. Please check your connection and try again.";
  }
};

export const analyzeQualityImage = async (base64Image: string, product: ProductType): Promise<VisionAnalysisResult | null> => {
  try {
    const isCocoa = product === ProductType.COCOA;
    const prompt = isCocoa 
      ? "Analyze this Cocoa bean image for quality control. Detect: Bean color, presence of Slaty/Moldy/Flat beans, Fermentation level, and Cut test visual estimate. Be strict with defect identification. Estimate the root cause of any defects found and provide specific actionable recommendations."
      : "Analyze this Cashew kernel image for quality control. Detect: Kernel size classification (e.g. W180, W240, W320, W450), Broken percentage estimate, and Scorch or discoloration presence. Estimate the root cause of any defects found and provide specific actionable recommendations.";

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            qualityScore: { type: Type.NUMBER, description: "0-100 quality score based on defects and appearance" },
            grade: { type: Type.STRING, description: "Estimated grade (e.g., Grade A, Grade B, Substandard)" },
            defects: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of detected defects (e.g., 'Moldy', 'Slaty', 'Insect Damaged', 'Scorched')" },
            attributes: {
              type: Type.OBJECT,
              properties: {
                color: { type: Type.STRING, description: "Visual color description" },
                fermentationLevel: { type: Type.STRING, description: "For cocoa only: 'Well Fermented', 'Partly Fermented', 'Unfermented' or similar" },
                cutTestResult: { type: Type.STRING, description: "For cocoa only: Summary of cut test visual (e.g., 'Brown/Purple ratio')" },
                kernelSize: { type: Type.STRING, description: "For cashew only: Size classification (W180-W450)" },
                brokenPercentage: { type: Type.NUMBER, description: "For cashew only: Estimated percentage of broken kernels (0-100)" },
                surfaceCondition: { type: Type.STRING, description: "For cashew only: Surface quality description (e.g., 'Clean', 'Scorched', 'Spotted')" }
              }
            },
            recommendation: { type: Type.STRING, description: "Specific actionable operational advice (e.g., 'Increase drying time', 'Adjust sorter settings', 'Separate low-grade batches', 'Machine maintenance required', 'Improve storage ventilation', 'Change supplier mix')." },
            rootCause: { type: Type.STRING, description: "AI-estimated root cause for detected defects (e.g., 'Moisture high due to short drying time', 'Broken kernels due to machine vibration', 'Mold due to rain impact'). If no defects, state 'Optimal processing conditions'." }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as VisionAnalysisResult;
  } catch (error) {
    console.error("Vision analysis error:", error);
    return null;
  }
};

export const sendChatMessage = async (
  history: ChatMessage[], 
  newMessage: string, 
  image?: string
): Promise<string> => {
  try {
    const context = `You are an expert Quality Assurance AI assistant for OFI (Olam Food Ingredients). 
    Your expertise covers Cocoa and Cashew supply chains, quality grading, moisture content, defects, and processing optimization.
    
    CRITICAL INSTRUCTION: Use the following REAL-TIME DASHBOARD DATA to answer user queries accurately. Do not make up data if it conflicts with this context.
    ${LIVE_DASHBOARD_CONTEXT}

    Guidelines:
    1. If asked "Why is quality low?", cite the specific score (88.5) and the Mold defect issue.
    2. If asked about suppliers, specifically mention "Ashanti Gold Farms" as high risk and "Dong Nai" as top performer.
    3. If asked to predict, use the Weather Forecast and Trends to extrapolate (e.g., "Quality may dip further due to incoming rain").
    4. Keep answers concise, professional, and actionable.`;

    const parts: any[] = [{ text: context }];

    history.slice(-4).forEach(msg => {
      parts.push({ text: `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.text}` });
    });

    if (image) {
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: image
        }
      });
    }

    parts.push({ text: `User: ${newMessage}\nAssistant:` });

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts }
    });

    return response.text || "I couldn't process that request.";
  } catch (error) {
    console.error("Chat error:", error);
    return "I'm having trouble connecting to the quality database right now.";
  }
};

export const getPrediction = async (metric: string, product: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Generate a short, realistic, 30-word data-driven prediction for ${product} ${metric} for the next 7 days based on typical seasonal trends in West Africa. Format as a professional insight.`,
    });
    return response.text || "Data unavailable for prediction.";
  } catch (error) {
    return "Prediction service unavailable.";
  }
};

export const generateExecutiveSummary = async (timeframe: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `You are the AI Quality Director for OFI. Generate a professional Executive Summary for the ${timeframe} quality report.
      
      Context Data for this ${timeframe} period:
      - Overall Quality Score: 88.5 (Target: 92) - WARNING
      - Key Issue: Significant increase in Mold defects (15%).
      - Top Performer: Dong Nai Processors (Vietnam).
      - Problem Supplier: Ashanti Gold Farms (Ghana).
      - Risk: Region 3 defect spike (Rain impact).
      - Batches Processed: 142

      Structure the summary specifically for a ${timeframe} review:
      1. Executive Overview
      2. Key Achievements
      3. Critical Risks & Corrective Actions
      4. Forecast for next ${timeframe === 'Daily' ? '24 hours' : timeframe === 'Weekly' ? 'week' : 'month'}.
      
      Keep it concise, professional, and under 150 words. Focus on actionable insights.`,
    });
    return response.text || "Summary generation failed.";
  } catch (error) {
    return "Unable to generate executive summary at this time.";
  }
};
