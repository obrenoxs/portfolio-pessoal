"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const contentVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/**
 * Espaço para a foto de perfil no hero.
 * Sem `src`, mostra um placeholder com iniciais no mesmo estilo visual do site.
 * Quando a foto real existir, passe src="/images/profile.jpg" (arquivo em /public/images).
 */
export function ProfilePhoto({
  src,
  rotateDeg = 0,
}: {
  src?: string;
  /** Correção de inclinação em graus (a foto original pode ter leve tilt de ângulo de câmera). */
  rotateDeg?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={contentVariants}
      className="relative mx-auto aspect-square w-48 sm:w-64 lg:w-72"
    >
      {/* Glow de fundo, ecoa a cor da rede de nós */}
      <div className="absolute inset-0 scale-110 rounded-full bg-accent/20 blur-2xl" />

      <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-accent/40 bg-bg-elevated">
        {src ? (
          <Image
            src={src}
            alt="Foto de Breno Oliveira de Souza"
            fill
            sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 192px"
            className="object-cover object-bottom"
            style={{ transform: `rotate(${rotateDeg}deg) scale(1.08)` }}
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-4xl font-semibold text-accent sm:text-5xl">
              BS
            </span>
          </div>
        )}
      </div>

      {/* Anel pontilhado girando devagar, reforça o motivo "sistema/rede" */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-accent/25"
        style={{ animation: "spin 40s linear infinite" }}
      />
    </motion.div>
  );
}
