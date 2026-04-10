console.log("API KEY:", import.meta.env.VITE_GEMINI_API_KEY);
import { GoogleGenerativeAI } from "@google/generative-ai";

const ai = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  difficulty: 'Low' | 'Medium' | 'High';
  impact: number;
  type: 'Skill' | 'Project' | 'Milestone';
  connections: string[];
}

export interface CareerAnalysis {
  overallScore: number;
  technicalProwess: number;
  toolMastery: number;
  marketAlignment: number;
  leadershipPotential: number;
  skills: {
    name: string;
    type: 'primary' | 'secondary';
    proficiency: number;
    demand: 'High' | 'Medium' | 'Low';
  }[];
  careerMatches: {
    title: string;
    description: string;
    matchScore: number;
    iconName: string;
    isTopFit?: boolean;
  }[];
  growthVector: {
    skill: string;
    context: string;
    impact: number;
  };
  projects: {
    title: string;
    description: string;
    imageSeed: string;
    tags: string[];
    impact?: string;
  }[];
  roadmap: RoadmapNode[];
}

export async function analyzeCareer(data: {
  name?: string;
  quizAnswers: Record<number, string>;
  skillsInput: string;
}): Promise<CareerAnalysis> {
  const prompt = `
    Analyze the following professional profile and provide a detailed career diagnostic in JSON format.
    This analysis should be universally applicable to any profession (Engineering, MBA, Healthcare, Arts, etc.).
    
    User Name: ${data.name || 'Anonymous'}
    Quiz Answers: ${JSON.stringify(data.quizAnswers)}
    Skills & Aspirations: ${data.skillsInput}
    
    The response must be a single JSON object following this structure:
    {
      "overallScore": number (0-100),
      "technicalProwess": number (0-100),
      "toolMastery": number (0-100),
      "marketAlignment": number (0-100),
      "leadershipPotential": number (0-100),
      "skills": [{"name": string, "type": "primary" | "secondary", "proficiency": number, "demand": "High" | "Medium" | "Low"}],
      "careerMatches": [{"title": string, "description": string, "matchScore": number, "iconName": string, "isTopFit": boolean}],
      "growthVector": {"skill": string, "context": string, "impact": number},
      "projects": [{"title": string, "description": string, "imageSeed": string, "tags": [string], "impact": string}],
      "roadmap": [{"id": string, "title": string, "description": string, "difficulty": "Low" | "Medium" | "High", "impact": number, "type": "Skill" | "Project" | "Milestone", "connections": [string]}]
    }
    
    Return only valid JSON, no markdown, no extra text.
  `;

  const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
  const result = await model.generateContent(prompt);
  const text = result.response.text();

  try {
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    throw new Error("AI Analysis failed to generate a valid diagnostic.");
  }
}