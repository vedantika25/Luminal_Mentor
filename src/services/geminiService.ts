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
  connections: string[]; // IDs of connected nodes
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
    proficiency: number; // 0-100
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
      "technicalProwess": number (0-100) - Represents core domain expertise,
      "toolMastery": number (0-100) - Proficiency with relevant industry tools,
      "marketAlignment": number (0-100) - How well skills match current market demand,
      "leadershipPotential": number (0-100) - Potential for management or strategic roles,
      "skills": [{
        "name": string, 
        "type": "primary" | "secondary",
        "proficiency": number (0-100),
        "demand": "High" | "Medium" | "Low"
      }],
      "careerMatches": [{
        "title": string,
        "description": string,
        "matchScore": number (0-100),
        "iconName": "PencilRuler" | "Database" | "Package" | "Code" | "Cpu" | "Globe" | "Briefcase" | "TrendingUp" | "Users" | "Shield",
        "isTopFit": boolean
      }],
      "growthVector": {
        "skill": string,
        "context": string,
        "impact": number (0-100)
      },
      "projects": [{
        "title": string,
        "description": string,
        "imageSeed": string,
        "tags": [string],
        "impact": string (optional)
      }],
      "roadmap": [{
        "id": string (unique),
        "title": string,
        "description": string,
        "difficulty": "Low" | "Medium" | "High",
        "impact": number (0-100),
        "type": "Skill" | "Project" | "Milestone",
        "connections": [string] (IDs of other nodes - for a linear roadmap, this should point to the next step)
      }]
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER },
          technicalProwess: { type: Type.NUMBER },
          toolMastery: { type: Type.NUMBER },
          marketAlignment: { type: Type.NUMBER },
          leadershipPotential: { type: Type.NUMBER },
          skills: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                type: { type: Type.STRING, enum: ["primary", "secondary"] },
                proficiency: { type: Type.NUMBER },
                demand: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
              },
              required: ["name", "type", "proficiency", "demand"]
            }
          },
          careerMatches: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                matchScore: { type: Type.NUMBER },
                iconName: { type: Type.STRING },
                isTopFit: { type: Type.BOOLEAN }
              },
              required: ["title", "description", "matchScore", "iconName"]
            }
          },
          growthVector: {
            type: Type.OBJECT,
            properties: {
              skill: { type: Type.STRING },
              context: { type: Type.STRING },
              impact: { type: Type.NUMBER }
            },
            required: ["skill", "context", "impact"]
          },
          projects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                imageSeed: { type: Type.STRING },
                tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                impact: { type: Type.STRING }
              },
              required: ["title", "description", "imageSeed", "tags"]
            }
          },
          roadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                difficulty: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                impact: { type: Type.NUMBER },
                type: { type: Type.STRING, enum: ["Skill", "Project", "Milestone"] },
                connections: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["id", "title", "description", "difficulty", "impact", "type", "connections"]
            }
          }
        },
        required: ["overallScore", "technicalProwess", "toolMastery", "marketAlignment", "leadershipPotential", "skills", "careerMatches", "growthVector", "projects", "roadmap"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    throw new Error("AI Analysis failed to generate a valid diagnostic.");
  }
}
