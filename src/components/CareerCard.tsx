import { Download, Share2 } from "lucide-react";
import type { AnalysisReport } from "../../shared/analysis";

export function CareerCard({ report }: { report: AnalysisReport }) {
  const download = () => downloadCareerCard(report);

  return (
    <div className="career-card">
      <div>
        <p className="eyebrow">Shareable Career Card</p>
        <h3>
          <span>{report.careerCard.emoji}</span> {report.careerCard.level}
        </h3>
        <p>{report.careerCard.message}</p>
      </div>
      <dl>
        <div>
          <dt>ATS Score</dt>
          <dd>{report.atsScore}</dd>
        </div>
        <div>
          <dt>Interview Probability</dt>
          <dd>{report.interviewPrediction.current}%</dd>
        </div>
      </dl>
      <button className="button primary" onClick={download}>
        <Download size={17} /> Download Image
      </button>
      <span className="card-watermark">
        <Share2 size={16} /> CVPilot
      </span>
    </div>
  );
}

function downloadCareerCard(report: AnalysisReport) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#f7f3ff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.55, "#eee7ff");
  gradient.addColorStop(1, "#d8c8ff");
  ctx.fillStyle = gradient;
  roundRect(ctx, 72, 72, 1056, 531, 36);
  ctx.fill();

  ctx.fillStyle = "#201436";
  ctx.font = "700 44px Inter, Arial";
  ctx.fillText("CVPilot Career Card", 128, 155);
  ctx.font = "700 76px Inter, Arial";
  ctx.fillText(`${report.careerCard.emoji} ${report.careerCard.level}`, 128, 260);
  ctx.font = "500 32px Inter, Arial";
  ctx.fillStyle = "#5f5572";
  ctx.fillText(report.careerCard.message.slice(0, 86), 128, 325);

  drawMetric(ctx, "ATS Score", `${report.atsScore}/100`, 128, 420);
  drawMetric(ctx, "Interview Probability", `${report.interviewPrediction.current}%`, 455, 420);
  drawMetric(ctx, "Resume Level", report.careerCard.level, 820, 420);

  ctx.fillStyle = "#7c4dff";
  ctx.font = "700 28px Inter, Arial";
  ctx.fillText("Navigate Your Career with AI", 128, 555);

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cvpilot-${report.careerCard.level.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.click();
    URL.revokeObjectURL(url);
  });
}

function drawMetric(ctx: CanvasRenderingContext2D, label: string, value: string, x: number, y: number) {
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, x, y, 270, 104, 20);
  ctx.fill();
  ctx.fillStyle = "#6f6680";
  ctx.font = "600 20px Inter, Arial";
  ctx.fillText(label, x + 24, y + 38);
  ctx.fillStyle = "#201436";
  ctx.font = "800 36px Inter, Arial";
  ctx.fillText(value, x + 24, y + 78);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}
