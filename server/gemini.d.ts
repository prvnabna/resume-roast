import type { AnalysisReport, RoastMode } from "../shared/analysis";
interface GeminiEnhancementInput {
    resumeText: string;
    jobDescription?: string;
    roastMode: RoastMode;
}
type GeminiEnhancements = Partial<Pick<AnalysisReport, "roastFeedback" | "recommendations" | "glowUps">>;
export declare function getGeminiEnhancements(input: GeminiEnhancementInput): Promise<GeminiEnhancements | undefined>;
export {};
