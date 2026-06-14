import { GoogleGenAI } from "@google/genai";
import type { AnalysisReport, RoastMode } from "../shared/analysis";
import { parseResumeSections, isValidAchievementLine } from "./analysisEngine";

interface GeminiEnhancementInput {
  resumeText: string;
  jobDescription?: string;
  roastMode: RoastMode;
}

type GeminiEnhancements = Partial<Pick<AnalysisReport, "roastFeedback" | "recommendations" | "glowUps">>;

export async function getGeminiEnhancements(input: GeminiEnhancementInput): Promise<GeminiEnhancements | undefined> {
  if (!process.env.GEMINI_API_KEY) return undefined;

  const sections = parseResumeSections(input.resumeText);
  const summaryText = sections.summary.join("\n");
  const experienceText = sections.experience.join("\n");
  const projectsText = sections.projects.join("\n");

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const prompt = [
    "You are CVPilot, a resume intelligence assistant.",
    "Return compact JSON only. No markdown.",
    "Create practical, recruiter-grade resume feedback. Do not invent employers, degrees, or metrics.",
    "Schema: {\"roastFeedback\": string[], \"recommendations\": string[], \"glowUps\": [{\"title\": string, \"before\": string, \"after\": string}]}",
    "",
    "ROAST FEEDBACK RULES:",
    "- Be specific, funny, honest, and actionable.",
    "- Roast the RESUME, never the person.",
    "- Never insult the user's intelligence or character.",
    "- Example tone: 'Recruiters aren't rejecting this resume. They're simply forgetting it.'",
    "- Example tone: 'Your projects show effort, but not enough evidence of impact.'",
    "- Each item should identify a specific resume weakness AND suggest a concrete fix.",
    "",
    "GLOW-UP RULES (CRITICAL):",
    "- NEVER generate glow-ups for: Name, Email, Phone Number, Address, LinkedIn URL, GitHub URL, Portfolio links, or any other personal/contact information.",
    "- NEVER generate glow-ups for: Section headers, Resume metadata, Education dates, or school graduation details.",
    "- ONLY generate before/after improvements for: Professional Summary, Experience bullet points, Project descriptions, Achievement statements.",
    "- The 'before' text MUST come from actual resume content (not personal info lines).",
    "- The 'after' text must be a recruiter-optimized rewrite with quantifiable impact.",
    "- If a section (Summary, Experience, or Projects) is empty or does not contain any valid achievement bullets, DO NOT generate a glowUp card for that section.",
    "",
    "RESUME SECTIONS FOR GLOW-UPS (CRITICAL: Only use lines from these sections):",
    `[SUMMARY SECTION]:\n${summaryText || "None"}`,
    `[EXPERIENCE SECTION]:\n${experienceText || "None"}`,
    `[PROJECTS SECTION]:\n${projectsText || "None"}`,
    "",
    `Full Resume Text (for context/roast only):\n${input.resumeText.slice(0, 9000)}`,
    input.jobDescription ? `Target Job Description:\n${input.jobDescription.slice(0, 4500)}` : "No job description was provided.",
    `Feedback style: ${input.roastMode}.`
  ].join("\n\n");

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt
    });
    const text = response.text || "";
    return parseGeminiJson(text);
  } catch (error) {
    console.warn("Gemini enhancement failed; falling back to local analysis.", error);
    return undefined;
  }
}

function parseGeminiJson(text: string): GeminiEnhancements | undefined {
  const jsonText = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    const parsed = JSON.parse(jsonText) as GeminiEnhancements;
    const cleanGlowUps = Array.isArray(parsed.glowUps) 
      ? parsed.glowUps.filter(g => g && typeof g.before === "string" && isValidAchievementLine(g.before)).slice(0, 3)
      : undefined;

    return {
      roastFeedback: Array.isArray(parsed.roastFeedback) ? parsed.roastFeedback.slice(0, 5) : undefined,
      recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations.slice(0, 6) : undefined,
      glowUps: cleanGlowUps
    };
  } catch {
    const match = jsonText.match(/\{[\s\S]*\}/);
    if (!match) return undefined;
    try {
      const parsedObj = JSON.parse(match[0]) as GeminiEnhancements;
      const cleanGlowUps = Array.isArray(parsedObj.glowUps) 
        ? parsedObj.glowUps.filter(g => g && typeof g.before === "string" && isValidAchievementLine(g.before)).slice(0, 3)
        : undefined;

      return {
        roastFeedback: Array.isArray(parsedObj.roastFeedback) ? parsedObj.roastFeedback.slice(0, 5) : undefined,
        recommendations: Array.isArray(parsedObj.recommendations) ? parsedObj.recommendations.slice(0, 6) : undefined,
        glowUps: cleanGlowUps
      };
    } catch {
      return undefined;
    }
  }
}
