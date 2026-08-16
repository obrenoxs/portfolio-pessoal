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

const lineVariants: Variants = {
  hidden: { opacity: 0, x: -6 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, delay: 0.7 + i * 0.15 },
  }),
};

type Block = {
  command: string;
  output: string;
};

const BLOCKS: Block[] = [
  { command: "whoami", output: "Breno Souza — Estudante de Eng. de Software" },
  { command: "stack", output: "Java · Spring Boot · MySQL · Docker · Git" },
  {
    command: "experiência",
    output: "29+ endpoints REST · 60+ testes automatizados",
  },
  {
    command: "status",
    output: "Buscando oportunidades em desenvolvimento backend",
  },
];

/**
 * Painel estilo terminal ("$ whoami") no hero.
 * Fala sobre identidade, stack e prática acumulada do autor —
 * não de um projeto específico, então não fica desatualizado.
 */
export function StatusPanel() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={panelVariants}
      className="w-full max-w-md rounded-lg border border-border-subtle bg-bg-card/80 backdrop-blur-sm"
    >
      <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-fg-muted/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-fg-muted/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-fg-muted/40" />
        <span className="ml-2 font-mono text-xs text-fg-muted">
          breno@portfolio: ~
        </span>
      </div>

      <div className="flex flex-col gap-3 p-5 font-mono text-xs sm:text-sm">
        {BLOCKS.map((block, i) => (
          <motion.div
            key={block.command}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
          >
            <div className="flex items-center gap-2 text-fg-primary">
              <span className="text-accent">$</span>
              {block.command}
            </div>
            <div className="pl-4 text-fg-secondary">{block.output}</div>
          </motion.div>
        ))}

        <motion.div
          custom={BLOCKS.length}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
          className="flex items-center gap-2 pt-1 text-fg-primary"
        >
          <span className="text-accent">$</span>
          <span className="inline-block h-[1em] w-[0.5em] animate-pulse bg-accent" />
        </motion.div>
      </div>
    </motion.div>
  );
}
