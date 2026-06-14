import { CheckCircle2, Clock3, FileSearch, ScanSearch, ThumbsDown, ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";
import type { RecruiterSimulation } from "../../shared/analysis";

const icons = [FileSearch, ScanSearch, ThumbsUp, ThumbsDown, CheckCircle2];

export function RecruiterTimeline({ simulation }: { simulation: RecruiterSimulation }) {
  return (
    <div className="timeline">
      {simulation.steps.map((step, index) => {
        const Icon = icons[index] || Clock3;
        return (
          <motion.div
            className={`timeline-step ${step.sentiment}`}
            key={step.label}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.18 }}
          >
            <div className="timeline-icon">
              <Icon size={18} />
            </div>
            <div>
              <strong>{step.label}</strong>
              <p>{step.detail}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
