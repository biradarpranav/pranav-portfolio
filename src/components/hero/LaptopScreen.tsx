import { motion } from "framer-motion";
import { BarChart3, Database, Sparkles } from "lucide-react";

interface LaptopScreenProps {
  readonly isActivated: boolean;
}

const chartBars = ["38%", "58%", "46%", "76%", "64%", "88%"];

export function LaptopScreen({ isActivated }: LaptopScreenProps) {
  return (
    <span className={`screen-surface ${isActivated ? "is-powered" : ""}`}>
      <span className="screen-topbar" aria-hidden="true">
        <span className="screen-brand-mark">
          <Sparkles size={10} strokeWidth={2.5} />
          <span>workspace</span>
        </span>
        <span className="screen-status-dot" />
      </span>

      <motion.span
        className="screen-dashboard"
        initial={false}
        animate={{ opacity: isActivated ? 1 : 0.08 }}
        transition={{ duration: 0.8, delay: isActivated ? 0.45 : 0 }}
      >
        <span className="screen-greeting">
          <span className="screen-overline">ANALYTICS OVERVIEW</span>
          <span className="screen-greeting-title">Good insight starts here.</span>
        </span>

        <span className="screen-kpis">
          <span className="screen-kpi">
            <span className="screen-kpi-label">DATA</span>
            <span className="screen-kpi-value">01</span>
          </span>
          <span className="screen-kpi screen-kpi-accent">
            <span className="screen-kpi-label">FOCUS</span>
            <span className="screen-kpi-value">03</span>
          </span>
        </span>

        <span className="screen-chart-card">
          <span className="screen-chart-heading">
            <span>Business signals</span>
            <BarChart3 size={12} strokeWidth={2.2} />
          </span>
          <span className="screen-bars" aria-hidden="true">
            {chartBars.map((height, index) => (
              <motion.span
                className="screen-bar"
                key={height}
                initial={{ height: "12%" }}
                animate={{ height: isActivated ? height : "12%" }}
                transition={{ duration: 0.55, delay: isActivated ? 0.55 + index * 0.06 : 0 }}
              />
            ))}
          </span>
        </span>

        <span className="screen-footer-row">
          <span>
            <Database size={11} strokeWidth={2} />
            <span>Power BI · SQL</span>
          </span>
          <span className="screen-live-label">LIVE</span>
        </span>
      </motion.span>
      <span className="screen-glare" aria-hidden="true" />
    </span>
  );
}
