
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

const fileToGenerativePart = async (file: File) => {
  const base64EncodedData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            resolve(reader.result.split(',')[1]);
        } else {
            reject(new Error("Failed to read file as string"));
        }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};

export async function analyzeVideoAndAudio(
  videoFile: File,
  audioFile: File | null
): Promise<AnalysisResult> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const videoPart = await fileToGenerativePart(videoFile);
  // FIX: Explicitly type the `parts` array to allow both media (`inlineData`) and text parts.
  const parts: ({ inlineData: { data: string; mimeType: string; } } | { text: string })[] = [videoPart];

  if (audioFile) {
    const audioPart = await fileToGenerativePart(audioFile);
    parts.push(audioPart);
  }

  const prompt = `You are a viral content expert specializing in short-form video platforms like TikTok, Instagram Reels, and YouTube Shorts.
  Analyze the provided video and audio content. Your task is to:
  1.  **Analyze Virality:** Explain in detail why this video has the potential to go viral. Consider factors like the hook, pacing, visuals, audio, emotional appeal, and potential for engagement (comments, shares, stitches). Use markdown for formatting.
  2.  **Create Viral Transcript:** Write a new, punchy transcript for this video. Use short, captivating sentences. Add cues for on-screen text, emojis, and relevant trending hashtags. The goal is to maximize watch time and engagement.
  3.  **Provide Original Transcript:** Provide a clean, accurate transcription of the original audio.

  Return the response in a valid JSON format.`;
  
  parts.push({ text: prompt });

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    // FIX: Correct the `contents` structure for a single multi-part request.
    contents: { parts },
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                viralAnalysis: {
                    type: Type.STRING,
                    description: "A detailed analysis of the video's viral potential in markdown format.",
                },
                viralTranscript: {
                    type: Type.STRING,
                    description: "A new, highly engaging transcript designed for virality.",
                },
                originalTranscript: {
                    type: Type.STRING,
                    description: "A clean transcription of the original audio content.",
                },
            },
        },
    }
  });

  try {
    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as AnalysisResult;
  } catch(e) {
    console.error("Failed to parse Gemini response as JSON:", response.text);
    throw new Error("The AI response was not in the expected format. Please try again.");
  }
}
