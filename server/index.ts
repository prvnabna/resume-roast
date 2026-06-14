import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import express from "express";
import multer from "multer";
import pdf from "pdf-parse";
import { z } from "zod";
import { buildAnalysisReport } from "./analysisEngine";
import { getGeminiEnhancements } from "./gemini";
import type { RoastMode } from "../shared/analysis";

const app = express();
const port = Number(process.env.PORT || 8787);
const maxUploadMb = Number(process.env.MAX_UPLOAD_MB || 6);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: maxUploadMb * 1024 * 1024
  }
});

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "cvpilot-api",
    gemini: Boolean(process.env.GEMINI_API_KEY),
    authRequired: false
  });
});

app.post(
  "/api/analyze",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "jobDescriptionFile", maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      const payload = z
        .object({
          jobDescription: z.string().optional().default(""),
          roastMode: z.enum(["friendly", "mentor", "recruiter", "brutal"]).default("mentor")
        })
        .parse(req.body);

      const files = req.files as { resume?: Express.Multer.File[]; jobDescriptionFile?: Express.Multer.File[] } | undefined;
      const resumeFile = files?.resume?.[0];
      const jdFile = files?.jobDescriptionFile?.[0];

      if (!resumeFile) {
        return res.status(400).json({ message: "A resume PDF is required." });
      }

      if (resumeFile.mimetype !== "application/pdf" && !resumeFile.originalname.toLowerCase().endsWith(".pdf")) {
        return res.status(400).json({ message: "Only PDF resumes are supported for this MVP." });
      }

      const resumeText = await extractPdfText(resumeFile.buffer);
      if (resumeText.replace(/\s/g, "").length < 80) {
        return res.status(422).json({
          message: "Could not extract enough readable text from this PDF. Please upload a text-based resume PDF."
        });
      }

      const uploadedJobDescription = jdFile ? await extractJobDescriptionText(jdFile) : "";
      const jobDescription = [payload.jobDescription, uploadedJobDescription].filter(Boolean).join("\n\n");

      const geminiEnhancements = await getGeminiEnhancements({
        resumeText,
        jobDescription,
        roastMode: payload.roastMode as RoastMode
      });
      const report = buildAnalysisReport({
        resumeText,
        fileName: resumeFile.originalname,
        jobDescription,
        roastMode: payload.roastMode as RoastMode,
        geminiEnhancements
      });

      return res.json({ report });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid analysis request.", issues: error.issues });
      }

      const typedError = error as Error & { code?: string; status?: number };
      if (typedError.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({ message: `Resume exceeds ${maxUploadMb}MB upload limit.` });
      }

      if (typedError.status) {
        return res.status(typedError.status).json({ message: typedError.message });
      }

      console.error(error);
      return res.status(500).json({ message: "CVPilot could not analyze this resume yet. Please try again." });
    }
  }
);

// ── Serve the React frontend in production ──
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "../dist")));

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "../dist/index.html"));
});

app.listen(port, () => {
  console.log(`CVPilot API listening on http://localhost:${port}`);
});

async function extractPdfText(buffer: Buffer): Promise<string> {
  const parsed = await pdf(buffer);
  return parsed.text || "";
}

async function extractJobDescriptionText(file: Express.Multer.File): Promise<string> {
  if (file.mimetype === "application/pdf" || file.originalname.toLowerCase().endsWith(".pdf")) {
    return extractPdfText(file.buffer);
  }
  return file.buffer.toString("utf8");
}

