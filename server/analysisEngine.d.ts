import type { AnalysisReport, RoastMode } from "../shared/analysis";
interface BuildReportInput {
    resumeText: string;
    fileName: string;
    jobDescription?: string;
    roastMode: RoastMode;
    geminiEnhancements?: Partial<Pick<AnalysisReport, "roastFeedback" | "recommendations" | "glowUps">>;
}
export declare function buildAnalysisReport(input: BuildReportInput): AnalysisReport;
export interface ResumeSections {
    summary: string[];
    experience: string[];
    projects: string[];
    other: string[];
}
export declare function parseResumeSections(text: string): ResumeSections;
export declare function isValidAchievementLine(line: string): boolean;
export {};
