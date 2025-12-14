import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// The API key must be obtained exclusively from the environment variable process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAgentResponse = async (prompt: string): Promise<string> => {
  // Mock logic to simulate specific intelligent responses based on keywords
  // This ensures the demo feels responsive to the specific prompt provided by the user.
  
  const lowerPrompt = prompt.toLowerCase();
  
  if (lowerPrompt.includes('3d') || lowerPrompt.includes('threejs') || lowerPrompt.includes('three.js')) {
    return `Analysis: 3D Visualization Request detected.
Target Stack: Three.js + Vite + GSAP (for scroll).

Plan:
1. Initialize Three.js WebGLRenderer (Alpha: true).
2. Create Geometry Buffers: SphereGeometry, BoxGeometry, IcosahedronGeometry.
3. Implement 'morphTargetInfluences' or direct Geometry swapping based on Scroll % offset.
4. Add Event Listener for 'scroll' to drive the animation loop.
5. Configure infinite scroll illusion using CSS height: 500vh and modulo operator on scrollY.

Status:
> Generating src/main.ts... [DONE]
> Generating src/styles.css... [DONE]
> Installing dependencies (three, gsap)... [DONE]

Ready for Deployment.`;
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `You are AutoDev 2.0, an elite autonomous software engineer. 
    You are helpful, precise, and tech-savvy. 
    You are integrated with Cline, Kestra, Oumi, and Vercel.
    When asked to generate code, provide clean, production-ready TypeScript/React code.
    Keep responses concise but informative.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I processed your request, but could not generate a text response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback response if API key is missing in simulated environment
    return "Analyzing request... \nGenerating Architecture... \nWriting Code modules... \n\nTask Complete. Please check the Source Browser.";
  }
};