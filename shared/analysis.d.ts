export type RoastMode = "friendly" | "mentor" | "recruiter" | "brutal";
export type CheckStatus = "pass" | "warning" | "fail";
export type RecruiterDecision = "Rejected" | "Maybe Interview" | "Shortlisted" | "Interview Ready";
export interface AnalysisCheck {
    label: string;
    status: CheckStatus;
    score: number;
    detail: string;
    items: string[];
}
export interface KeywordMatch {
    matchPercentage: number;
    missingKeywords: string[];
    recommendedKeywords: string[];
    matchedKeywords: string[];
}
export interface RecruiterSimulation {
    steps: Array<{
        label: string;
        detail: string;
        sentiment: "neutral" | "positive" | "negative";
    }>;
    decision: RecruiterDecision;
    decisionReason: string;
}
export interface InterviewPrediction {
    current: number;
    potential: number;
    drivers: string[];
}
export interface GlowUpSection {
    title: string;
    before: string;
    after: string;
}
export interface CareerCardData {
    level: string;
    emoji: string;
    atsScore: number;
    interviewProbability: number;
    message: string;
}
export interface AnalysisReport {
    id: string;
    fileName: string;
    createdAt: string;
    atsScore: number;
    checks: {
        contact: AnalysisCheck;
        skills: AnalysisCheck;
        experience: AnalysisCheck;
        projects: AnalysisCheck;
        grammar: AnalysisCheck;
    };
    recruiterSimulation: RecruiterSimulation;
    roastMode: RoastMode;
    roastFeedback: string[];
    interviewPrediction: InterviewPrediction;
    keywordMatch: KeywordMatch;
    glowUps: GlowUpSection[];
    careerCard: CareerCardData;
    recommendations: string[];
    extractedTextPreview: string;
    source: "local-engine" | "gemini-enhanced";
}
export interface AnalyzeResponse {
    report: AnalysisReport;
}
