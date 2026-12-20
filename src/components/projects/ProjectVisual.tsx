import { ReactNode } from "react";
import { motion } from "framer-motion";
import { TbBell, TbBolt, TbBrandWhatsapp, TbDatabase, TbMail, TbRefresh, TbStack2, TbCreditCard } from "react-icons/tb";
import { ProjectVisual as Variant } from "../../interfaces";

interface FlowNode {
  id: string;
  x: number;
  y: number;
  label: string;
  icon: ReactNode;
}

interface FlowConfig {
  nodes: FlowNode[];
  edges: [string, string][];
}

const flows: Record<Variant, FlowConfig> = {
  notifications: {
    nodes: [
      { id: "event", x: 22, y: 50, label: "Eventos", icon: <TbBolt /> },
      { id: "queue", x: 72, y: 50, label: "SQS + Lambda", icon: <TbStack2 /> },
      { id: "whatsapp", x: 136, y: 14, label: "WhatsApp", icon: <TbBrandWhatsapp /> },
      { id: "mail", x: 136, y: 50, label: "E-mail", icon: <TbMail /> },
      { id: "push", x: 136, y: 86, label: "Push", icon: <TbBell /> },
    ],
    edges: [
      ["event", "queue"],
      ["queue", "whatsapp"],
      ["queue", "mail"],
      ["queue", "push"],
    ],
  },
  payments: {
    nodes: [
      { id: "gateway", x: 20, y: 30, label: "Asaas", icon: <TbCreditCard /> },
      { id: "queue", x: 60, y: 70, label: "Webhooks", icon: <TbStack2 /> },
      { id: "sync", x: 100, y: 30, label: "Sync", icon: <TbRefresh /> },
      { id: "db", x: 140, y: 70, label: "PostgreSQL", icon: <TbDatabase /> },
    ],
    edges: [
      ["gateway", "queue"],
      ["queue", "sync"],
      ["sync", "db"],
    ],
  },
};

const curve = (a: FlowNode, b: FlowNode) => {
  const mid = (a.x + b.x) / 2;
  const ay = a.y + 5;
  const by = b.y + 5;
  return `M ${a.x} ${ay} C ${mid} ${ay}, ${mid} ${by}, ${b.x} ${by}`;
};

const FlowVisual = ({ config }: { config: FlowConfig }) => {
  const byId = Object.fromEntries(config.nodes.map((node) => [node.id, node]));

  return (
    <div className="relative aspect-[16/11] w-full">
      <svg viewBox="0 0 160 110" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="flow-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="160" y2="0">
            <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--brand-3)" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {config.edges.map(([from, to], i) => {
          const d = curve(byId[from], byId[to]);
          return (
            <g key={`${from}-${to}`}>
              <path d={d} fill="none" stroke="url(#flow-stroke)" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
              <circle r="1.2" fill="var(--brand)">
                <animateMotion dur="2.4s" begin={`-${i * 0.4}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          );
        })}
      </svg>

      {config.nodes.map((node, i) => (
        <motion.div
          key={node.id}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
          style={{ left: `${(node.x / 160) * 100}%`, top: `${((node.y + 5) / 110) * 100}%` }}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i, type: "spring", stiffness: 300, damping: 20 }}
        >
          <span className="flex size-9 items-center justify-center rounded-xl border border-brand/30 bg-background text-base text-brand shadow-[0_0_24px_-8px_rgba(var(--brand-rgb),0.25)]">
            {node.icon}
          </span>
          <span className="whitespace-nowrap text-[10px] font-semibold text-muted-foreground">{node.label}</span>
        </motion.div>
      ))}
    </div>
  );
};

const ProjectVisual = ({ variant, fill = false }: { variant: Variant; fill?: boolean }) => (
  <div
    className={`relative overflow-hidden rounded-xl border border-border bg-card bg-[radial-gradient(circle_at_center,rgba(var(--brand-rgb),0.12),transparent_70%)] p-4 ${
      fill ? "flex h-full items-center" : ""
    }`}
  >
    <div
      aria-hidden
      className="absolute inset-0 opacity-40 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:14px_14px]"
    />
    <div className="relative w-full">
      <FlowVisual config={flows[variant]} />
    </div>
  </div>
);

export default ProjectVisual;
