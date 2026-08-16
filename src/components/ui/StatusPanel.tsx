"use client";

import { motion, type Variants } from "framer-motion";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const panelVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.5, ease: EASE_OUT_EXPO },
  },
};

const METRICS = [
  { label: "Endpoints REST", value: "29" },
  { label: "Testes automatizados", value: "64" },
  { label: "Stack", value: "Java 25 · Spring Boot" },
  { label: "CI/CD", value: "GitHub Actions" },
];

/**
 * Painel "system status" com dados reais do Monexus Finance.
 * Reaproveita a linguagem visual de terminal do TerminalIntro,
 * preenchendo o lado direito do hero com conteúdo verdadeiro.
 */
export function StatusPanel() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={panelVariants}
      className="w-full max-w-sm rounded-lg border border-border-subtle bg-bg-card/80 backdrop-blur-sm"
    >
      {/* Barra estilo janela de terminal */}
      <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-fg-muted/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-fg-muted/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-fg-muted/40" />
        <span className="ml-2 font-mono text-xs text-fg-muted">
          monexus-finance — status
        </span>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2 font-mono text-xs text-status">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-status" />
          </span>
          em produção
        </div>

        <dl className="grid grid-cols-1 gap-2.5 pt-1">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="flex items-baseline justify-between gap-3 border-b border-border-subtle/60 pb-2 font-mono text-xs last:border-0 last:pb-0"
            >
              <dt className="text-fg-muted">{m.label}</dt>
              <dd className="text-right text-fg-primary">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
  );
}
