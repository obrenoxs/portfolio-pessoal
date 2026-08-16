"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { NodeNetwork } from "@/components/effects/NodeNetwork";
import { TerminalIntro } from "@/components/effects/TerminalIntro";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const contentVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 * i, ease: EASE_OUT_EXPO },
  }),
};

export function Hero() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-border-subtle"
    >
      <NodeNetwork />
      {/* Vinheta pra garantir contraste do texto sobre a rede de nós */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg-base/40 via-bg-base/70 to-bg-base" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-center px-6 py-32">
        {!introDone && (
          <div className="flex min-h-[140px] items-center">
            <TerminalIntro onDone={() => setIntroDone(true)} />
          </div>
        )}

        {introDone && (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="order-2 flex flex-col gap-6 lg:order-1">
              <motion.div
                custom={0}
                initial="hidden"
                animate="visible"
                variants={contentVariants}
                className="flex items-center gap-2 font-mono text-xs text-status"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
                </span>
                Disponível para oportunidades
              </motion.div>

              <motion.h1
                custom={1}
                initial="hidden"
                animate="visible"
                variants={contentVariants}
                className="font-display text-4xl font-semibold leading-[1.1] text-fg-primary sm:text-6xl"
              >
                Breno Oliveira
                <br />
                de Souza
              </motion.h1>

              <motion.p
                custom={2}
                initial="hidden"
                animate="visible"
                variants={contentVariants}
                className="max-w-xl font-mono text-sm text-fg-secondary sm:text-base"
              >
                Estudante de Engenharia de Software e Análise e
                Desenvolvimento de Sistemas, com foco em backend Java,
                arquitetura de sistemas e construção de soluções escaláveis.
              </motion.p>

              <motion.div
                custom={3}
                initial="hidden"
                animate="visible"
                variants={contentVariants}
                className="mt-4 flex flex-wrap gap-4"
              >
                <a
                  href="#projetos"
                  className="group flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-sm font-medium text-bg-base transition-transform hover:scale-[1.02]"
                >
                  Ver projetos
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#contato"
                  className="flex items-center gap-2 rounded-md border border-border-subtle px-5 py-3 font-mono text-sm font-medium text-fg-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <Mail className="h-4 w-4" />
                  Entrar em contato
                </a>
              </motion.div>
            </div>

            <div className="order-1 lg:order-2">
              <ProfilePhoto src="/images/profile.png" rotateDeg={-5} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
