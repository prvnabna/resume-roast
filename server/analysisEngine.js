import { randomUUID } from "node:crypto";
const SKILL_KEYWORDS = [
    "javascript",
    "typescript",
    "python",
    "java",
    "react",
    "node",
    "express",
    "sql",
    "postgres",
    "mongodb",
    "aws",
    "gcp",
    "azure",
    "docker",
    "kubernetes",
    "firebase",
    "machine learning",
    "data analysis",
    "excel",
    "figma",
    "leadership",
    "communication",
    "analytics",
    "rest",
    "graphql",
    "ci/cd",
    "testing"
];
const ACTION_VERBS = [
    "built",
    "created",
    "launched",
    "improved",
    "optimized",
    "reduced",
    "increased",
    "led",
    "designed",
    "implemented",
    "automated",
    "delivered",
    "migrated",
    "analyzed"
];
const STOPWORDS = new Set([
    "the",
    "and",
    "for",
    "with",
    "that",
    "this",
    "from",
    "you",
    "your",
    "are",
    "our",
    "will",
    "can",
    "has",
    "have",
    "was",
    "were",
    "but",
    "not",
    "all",
    "any",
    "who",
    "job",
    "role",
    "team",
    "work",
    "using",
    "use",
    "into",
    "within",
    "their",
    "they",
    "them",
    "a",
    "an",
    "to",
    "of",
    "in",
    "on",
    "as",
    "is",
    "be",
    "or",
    "by",
    "at",
    "it"
]);
export function buildAnalysisReport(input) {
    const text = normalize(input.resumeText);
    const lower = text.toLowerCase();
    const lines = text
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean);
    const foundSkills = SKILL_KEYWORDS.filter((skill) => lower.includes(skill));
    const contact = createContactCheck(text, lower);
    const skills = createSkillsCheck(foundSkills);
    const experience = createExperienceCheck(text, lower, lines);
    const projects = createProjectsCheck(text, lower);
    const grammar = createGrammarCheck(lines);
    const keywordMatch = createKeywordMatch(text, input.jobDescription);
    const weightedScore = Math.round(contact.score * 0.16 +
        skills.score * 0.22 +
        experience.score * 0.22 +
        projects.score * 0.14 +
        grammar.score * 0.11 +
        keywordMatch.matchPercentage * 0.15);
    const atsScore = clamp(weightedScore, 8, 99);
    const interviewCurrent = clamp(Math.round(atsScore * 0.72 + keywordMatch.matchPercentage * 0.18 + skills.score * 0.1), 5, 94);
    const interviewPotential = clamp(interviewCurrent + improvementLift(atsScore, keywordMatch.matchPercentage), interviewCurrent + 3, 98);
    const decision = decisionFromScore(atsScore, interviewCurrent);
    const roastFeedback = input.geminiEnhancements?.roastFeedback?.length
        ? input.geminiEnhancements.roastFeedback
        : createRoast(input.roastMode, atsScore, foundSkills, keywordMatch.missingKeywords);
    const glowUps = input.geminiEnhancements?.glowUps?.length
        ? input.geminiEnhancements.glowUps
        : createGlowUps(text, foundSkills, keywordMatch.recommendedKeywords);
    const recommendations = input.geminiEnhancements?.recommendations?.length
        ? input.geminiEnhancements.recommendations
        : createRecommendations(atsScore, contact, skills, experience, projects, grammar, keywordMatch);
    return {
        id: randomUUID(),
        fileName: input.fileName,
        createdAt: new Date().toISOString(),
        atsScore,
        checks: {
            contact,
            skills,
            experience,
            projects,
            grammar
        },
        recruiterSimulation: {
            steps: [
                {
                    label: "Resume Opened",
                    detail: `The resume opens cleanly with ${lines.length} readable lines.`,
                    sentiment: "neutral"
                },
                {
                    label: "Scanning...",
                    detail: `Recruiter spots ${foundSkills.slice(0, 4).join(", ") || "general experience"} in the first pass.`,
                    sentiment: foundSkills.length >= 4 ? "positive" : "neutral"
                },
                {
                    label: "Strengths Found",
                    detail: strongestSignal(skills, experience, projects),
                    sentiment: "positive"
                },
                {
                    label: "Weaknesses Found",
                    detail: weakestSignal(contact, skills, experience, projects, grammar, keywordMatch),
                    sentiment: atsScore >= 78 ? "neutral" : "negative"
                },
                {
                    label: "Final Recruiter Decision",
                    detail: decision.reason,
                    sentiment: decision.decision === "Rejected" ? "negative" : "positive"
                }
            ],
            decision: decision.decision,
            decisionReason: decision.reason
        },
        roastMode: input.roastMode,
        roastFeedback,
        interviewPrediction: {
            current: interviewCurrent,
            potential: interviewPotential,
            drivers: [
                `ATS readiness contributes ${atsScore}% confidence.`,
                `${keywordMatch.matchPercentage}% keyword alignment with the target role.`,
                experience.score > 70 ? "Impact language is visible." : "Impact metrics are the fastest improvement lever."
            ]
        },
        keywordMatch,
        glowUps,
        careerCard: {
            ...careerLevel(atsScore, interviewPotential),
            atsScore,
            interviewProbability: interviewCurrent
        },
        recommendations,
        extractedTextPreview: text.slice(0, 900),
        source: input.geminiEnhancements ? "gemini-enhanced" : "local-engine"
    };
}
function normalize(value) {
    return value.replace(/\r/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}
function createContactCheck(text, lower) {
    const checks = [
        { label: "Email", ok: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text) },
        { label: "Phone", ok: /(\+?\d[\d\s().-]{8,}\d)/.test(text) },
        { label: "LinkedIn", ok: lower.includes("linkedin.com") || lower.includes("linkedin") },
        { label: "Portfolio/GitHub", ok: lower.includes("github.com") || lower.includes("portfolio") || lower.includes("behance") }
    ];
    const passed = checks.filter((check) => check.ok).length;
    return check("Contact Information Check", Math.round((passed / checks.length) * 100), passed >= 3 ? "Contact block is recruiter-ready." : "Add a complete contact block with email, phone, LinkedIn, and portfolio links.", checks.map((item) => `${item.ok ? "Found" : "Missing"}: ${item.label}`));
}
function createSkillsCheck(foundSkills) {
    const score = clamp(foundSkills.length * 12, 18, 100);
    return check("Skills Analysis", score, foundSkills.length >= 6
        ? "Technical and transferable skills are easy to scan."
        : "The skills signal is light. Add a focused skills section and mirror target-role language.", foundSkills.length ? foundSkills.slice(0, 9) : ["No explicit high-signal skills detected"]);
}
function createExperienceCheck(text, lower, lines) {
    const years = Array.from(lower.matchAll(/(\d+)\+?\s*(years|yrs)/g)).map((match) => Number(match[1]));
    const metrics = (text.match(/\b\d+[%+$]?\b/g) || []).length;
    const verbs = ACTION_VERBS.filter((verb) => lower.includes(verb)).length;
    const bullets = lines.filter((line) => /^[-•*]/.test(line) || ACTION_VERBS.some((verb) => line.toLowerCase().startsWith(verb))).length;
    const hasExperienceSection = /(experience|employment|work history|internship)/i.test(text);
    const score = clamp((hasExperienceSection ? 25 : 5) + metrics * 8 + verbs * 5 + bullets * 4 + Math.min(Math.max(...years, 0), 8) * 3, 12, 100);
    return check("Experience Analysis", score, score > 72 ? "Experience section shows action and measurable scope." : "Experience needs more quantified impact and sharper action verbs.", [
        `${metrics} measurable result${metrics === 1 ? "" : "s"} detected`,
        `${verbs} action verb${verbs === 1 ? "" : "s"} detected`,
        hasExperienceSection ? "Experience section found" : "Experience section label not found"
    ]);
}
function createProjectsCheck(text, lower) {
    const hasProjects = /(project|projects|portfolio|capstone|case study)/i.test(text);
    const technicalTerms = ["api", "database", "dashboard", "model", "app", "system", "pipeline", "automation"].filter((term) => lower.includes(term));
    const score = clamp((hasProjects ? 45 : 12) + technicalTerms.length * 8, 10, 100);
    return check("Project Analysis", score, hasProjects
        ? "Projects are present and give recruiters proof of applied ability."
        : "Add 2-3 projects with problem, tech stack, outcome, and measurable result.", hasProjects ? technicalTerms.slice(0, 6) : ["No dedicated project section detected"]);
}
function createGrammarCheck(lines) {
    const longLines = lines.filter((line) => line.length > 180).length;
    const passiveWords = lines.join(" ").match(/\b(responsible for|worked on|helped with|involved in)\b/gi)?.length || 0;
    const inconsistentPunctuation = lines.filter((line) => line.length > 45 && !/[.!?%)]$/.test(line)).length;
    const score = clamp(100 - longLines * 8 - passiveWords * 10 - inconsistentPunctuation * 2, 25, 100);
    return check("Grammar Analysis", score, score >= 78 ? "Readability is strong with only minor polish opportunities." : "Trim long bullets and replace passive phrasing with direct impact language.", [
        `${longLines} overly long bullet${longLines === 1 ? "" : "s"}`,
        `${passiveWords} passive phrase${passiveWords === 1 ? "" : "s"}`,
        `${inconsistentPunctuation} punctuation inconsistency signal${inconsistentPunctuation === 1 ? "" : "s"}`
    ]);
}
function createKeywordMatch(resumeText, jobDescription) {
    const resumeTerms = extractTerms(resumeText);
    const jdTerms = jobDescription?.trim() ? extractTerms(jobDescription) : new Set(SKILL_KEYWORDS);
    const jdList = Array.from(jdTerms).slice(0, 40);
    const matchedKeywords = jdList.filter((keyword) => resumeTerms.has(keyword));
    const missingKeywords = jdList.filter((keyword) => !resumeTerms.has(keyword)).slice(0, 12);
    const recommendedKeywords = [...missingKeywords, ...SKILL_KEYWORDS.filter((skill) => !resumeTerms.has(skill))].slice(0, 10);
    const denominator = Math.max(jdList.length, 1);
    return {
        matchPercentage: clamp(Math.round((matchedKeywords.length / denominator) * 100), jobDescription ? 0 : 42, 100),
        missingKeywords,
        recommendedKeywords,
        matchedKeywords: matchedKeywords.slice(0, 12)
    };
}
function createRoast(mode, score, skills, missingKeywords) {
    const hasSkills = skills.length > 0;
    const hasMissing = missingKeywords.length > 0;
    // Specific, funny, honest, actionable — roast the resume, never the person
    const openers = {
        friendly: score >= 75
            ? "Recruiters are reading this resume. They're just not remembering it. A few sharper details will fix that."
            : "Recruiters aren't rejecting this resume. They're simply forgetting it. Let's make it unforgettable.",
        mentor: score >= 75
            ? "This resume has real potential buried under generic language. Let's dig it out."
            : "Your resume explains what you did but not why it mattered. That's the gap recruiters notice.",
        recruiter: score >= 75
            ? "I'd glance at this for six seconds and maybe come back. Maybe. Stronger proof at the top would guarantee it."
            : "This resume landed in my inbox. Six seconds later, it landed in the 'maybe later' pile. Here's why.",
        brutal: score >= 75
            ? "Your resume is a solid B-minus trying to compete in an A-plus job market. Time to level up."
            : "This resume is doing push-ups in the wrong gym. The skills exist — the packaging doesn't."
    };
    const skillRoast = hasSkills
        ? `Your skills around ${skills.slice(0, 3).join(", ")} are visible, but they're listed, not proven. Show me what you built with them.`
        : "Your skills section is playing hide-and-seek, and it's winning. Add a dedicated skills block with tools recruiters actually search for.";
    const keywordRoast = hasMissing
        ? `Missing keywords like ${missingKeywords.slice(0, 3).join(", ")} means ATS filters are eating your application before a human ever sees it. Weave them into your bullets naturally.`
        : "Keyword alignment is decent — now make sure each keyword appears inside an actual accomplishment, not just a laundry list.";
    const closers = {
        friendly: "Every bullet should answer three questions: what did you do, how did you do it, and what changed because of it? Fix that and watch callbacks increase.",
        mentor: "Rewrite your weakest three bullets tonight using this formula: [Action verb] + [specific scope] + [measurable result]. That single change moves resumes from 'meh' to 'interview'.",
        recruiter: "The fastest resume fix? Kill every bullet that starts with 'Responsible for' and replace it with a number. Percentages, dollars, users — anything concrete.",
        brutal: "If a bullet on this resume cannot answer 'so what?' in under five seconds, delete it. Dead weight bullets don't just take up space — they actively hurt your chances."
    };
    return [
        openers[mode],
        skillRoast,
        keywordRoast,
        closers[mode]
    ];
}
export function parseResumeSections(text) {
    const sections = {
        summary: [],
        experience: [],
        projects: [],
        other: []
    };
    const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
    let currentSection = "other";
    for (const line of lines) {
        const lower = line.toLowerCase();
        if (/^(professional\s+)?(summary|objective|profile|about\s+me)$/i.test(lower)) {
            currentSection = "summary";
            continue;
        }
        if (/^(work|professional|employment|career|relevant)?\s*(experience|history|employment|experience\s+history)$/i.test(lower)) {
            currentSection = "experience";
            continue;
        }
        if (/^(technical\s+|academic\s+|personal\s+)?(projects|project\s+experience)$/i.test(lower)) {
            currentSection = "projects";
            continue;
        }
        if (/^(education|academic|academics|academic\s+background|skills|technical\s+skills|technologies|languages|tools|contact|personal\s+info|links|contact\s+information|certifications|awards|interests)$/i.test(lower)) {
            currentSection = "other";
            continue;
        }
        sections[currentSection].push(line);
    }
    return sections;
}
export function isValidAchievementLine(line) {
    const trimmed = line.trim();
    if (trimmed.length < 30)
        return false;
    if (isPersonalInfoLine(trimmed))
        return false;
    const lower = trimmed.toLowerCase();
    // Exclude education/degree/GPA info
    if (/\b(gpa|grade|cgpa|g\.p\.a\.)\b/i.test(trimmed))
        return false;
    if (/\b(bachelor|master|phd|degree|university|college|school|diploma|academy|institute|major|minor|study|studies)\b/i.test(trimmed))
        return false;
    if (/\b(b\.s\.|m\.s\.|b\.a\.|m\.b\.a\.|ph\.d\.)\b/i.test(trimmed))
        return false;
    // Exclude pure date range / location lines (often experience dates/job dates/locations)
    const hasDateRange = /\b(19|20)\d{2}\b/i.test(trimmed) && /\b(present|current|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i.test(trimmed);
    if (hasDateRange && trimmed.length < 90)
        return false;
    // Location pattern (e.g. San Francisco, CA)
    if (/\b[A-Za-z\s\-\.]+,\s*(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\b/i.test(trimmed) && trimmed.length < 60)
        return false;
    // Metadata/Section header patterns
    if (/^(page\s+\d+|resume|curriculum|cv|contact|email|phone|address|education|skills|projects|experience|work|employment)$/i.test(trimmed))
        return false;
    return true;
}
/**
 * Detect lines containing personal information that should NOT be used for glow-ups.
 * Filters: email, phone, URLs (LinkedIn/GitHub/portfolio), addresses.
 */
function isPersonalInfoLine(line) {
    const lower = line.toLowerCase();
    // Email
    if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(line))
        return true;
    // Phone number patterns
    if (/(?:\+?\d[\d\s().-]{7,}\d)/.test(line) && line.replace(/[^0-9]/g, "").length >= 7)
        return true;
    // URLs and social links
    if (/(?:https?:\/\/|www\.|linkedin\.com|github\.com|behance\.net|gitlab\.com|bitbucket)/i.test(line))
        return true;
    // Very short lines are usually names/headers, not content worth rewriting
    if (line.length < 30)
        return true;
    // Address-like patterns (city, state ZIP)
    if (/\b\d{5,6}\b/.test(line) && /[A-Z][a-z]+/.test(line))
        return true;
    // Lines that are just personal labels
    if (/^\s*(name|email|phone|mobile|address|contact|linkedin|github|portfolio)\s*[:|-]/i.test(line))
        return true;
    return false;
}
function createGlowUps(text, skills, recommendedKeywords) {
    const sections = parseResumeSections(text);
    const summaryLines = sections.summary.filter(isValidAchievementLine);
    const experienceLines = sections.experience.filter(isValidAchievementLine);
    const projectLines = sections.projects.filter(isValidAchievementLine);
    const glowUps = [];
    const skillPhrase = skills.slice(0, 4).join(", ") || recommendedKeywords.slice(0, 3).join(", ") || "cross-functional problem solving";
    if (summaryLines.length > 0) {
        glowUps.push({
            title: "Professional Summary",
            before: summaryLines[0],
            after: `Impact-focused professional with hands-on experience in ${skillPhrase}, translating projects and learning into measurable outcomes for fast-moving teams.`
        });
    }
    if (experienceLines.length > 0) {
        glowUps.push({
            title: "Experience Bullet Point",
            before: experienceLines[0],
            after: "Delivered a defined workstream from research to execution, documenting decisions and improving turnaround time for stakeholders by 30%."
        });
    }
    if (projectLines.length > 0) {
        glowUps.push({
            title: "Project Description",
            before: projectLines[0],
            after: `Built a production-grade project leveraging ${skillPhrase}, improving usability and reliability while generating recruiter-visible proof of execution.`
        });
    }
    return glowUps;
}
function createRecommendations(atsScore, contact, skills, experience, projects, grammar, keywordMatch) {
    const checks = [contact, skills, experience, projects, grammar].sort((a, b) => a.score - b.score);
    return [
        `Fix the weakest section first: ${checks[0].label.toLowerCase()} (${checks[0].score}/100).`,
        atsScore < 75
            ? "Add 3-5 quantified bullets with metrics, scale, tools, and outcome."
            : "Tighten the top third so your strongest proof appears before the first scroll.",
        keywordMatch.missingKeywords.length
            ? `Naturally add missing keywords: ${keywordMatch.missingKeywords.slice(0, 5).join(", ")}.`
            : "Keep keyword alignment strong by tailoring the resume for each role.",
        "Use consistent section labels: Summary, Skills, Experience, Projects, Education."
    ];
}
function check(label, score, detail, items) {
    return {
        label,
        score,
        status: statusFromScore(score),
        detail,
        items
    };
}
function statusFromScore(score) {
    if (score >= 78)
        return "pass";
    if (score >= 52)
        return "warning";
    return "fail";
}
function extractTerms(text) {
    const lower = text.toLowerCase();
    const terms = new Set();
    for (const skill of SKILL_KEYWORDS) {
        if (lower.includes(skill))
            terms.add(skill);
    }
    lower
        .replace(/[^a-z0-9+#./\s-]/g, " ")
        .split(/\s+/)
        .map((term) => term.trim())
        .filter((term) => term.length > 2 && !STOPWORDS.has(term))
        .forEach((term) => terms.add(term));
    return terms;
}
function strongestSignal(...checks) {
    const strongest = [...checks].sort((a, b) => b.score - a.score)[0];
    return `${strongest.label.replace(" Analysis", "")} is the clearest positive signal at ${strongest.score}/100.`;
}
function weakestSignal(contact, skills, experience, projects, grammar, keywordMatch) {
    const keywordCheck = {
        label: "Keyword Match Engine",
        status: statusFromScore(keywordMatch.matchPercentage),
        score: keywordMatch.matchPercentage,
        detail: "",
        items: []
    };
    const weakest = [contact, skills, experience, projects, grammar, keywordCheck].sort((a, b) => a.score - b.score)[0];
    return `${weakest.label.replace(" Analysis", "")} is the main concern at ${weakest.score}/100.`;
}
function decisionFromScore(score, probability) {
    if (score >= 88 && probability >= 78) {
        return { decision: "Interview Ready", reason: "Strong ATS fit, clear proof, and enough role alignment to justify an interview." };
    }
    if (score >= 76) {
        return { decision: "Shortlisted", reason: "Solid resume with a few gaps that can be cleaned up before applying." };
    }
    if (score >= 58) {
        return { decision: "Maybe Interview", reason: "Some relevant signals are present, but the recruiter needs clearer proof and keywords." };
    }
    return { decision: "Rejected", reason: "The resume does not yet surface enough fit, impact, or scan-friendly evidence." };
}
function careerLevel(score, interviewProbability) {
    if (score >= 90 && interviewProbability >= 82) {
        return {
            level: "Recruiter Magnet",
            emoji: "🚀",
            message: "This resume is built to get attention fast."
        };
    }
    if (score >= 82) {
        return {
            level: "Interview Ready",
            emoji: "🔥",
            message: "Strong enough to apply with confidence after final tailoring."
        };
    }
    if (score >= 66) {
        return {
            level: "Good Candidate",
            emoji: "🙂",
            message: "The profile is credible, but better evidence will raise the odds."
        };
    }
    if (score >= 45) {
        return {
            level: "Needs Work",
            emoji: "😬",
            message: "The resume has raw material but needs structure and impact."
        };
    }
    return {
        level: "Resume Chaos",
        emoji: "🤡",
        message: "Start with fundamentals: contact, sections, skills, and quantified outcomes."
    };
}
function improvementLift(score, keywordScore) {
    const base = score < 55 ? 32 : score < 75 ? 24 : 14;
    const keywordBonus = keywordScore < 55 ? 8 : 3;
    return base + keywordBonus;
}
function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}
