"use client";

import { motion, type Variants } from "framer-motion";
import { GraduationCap, Wrench, Users } from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

type TimelineItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  icon: typeof GraduationCap;
};

const TIMELINE: TimelineItem[] = [
  {
    period: "01/2026 — atual",
    title: "Jovem Aprendiz, Mecânico Montador de Estrutura de Aeronaves",
    org: "Embraer",
    description:
      "Montagem de estruturas aeronáuticas com leitura de desenho técnico e processos de planejamento — rotina que exige precisão, padrão de qualidade rigoroso e trabalho em equipe, princípios que carrego pro código também.",
    icon: Wrench,
  },
  {
    period: "2026 — 2029",
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    org: "FATEC Botucatu",
    description:
      "Estrutura de Dados, Arquitetura e Organização de Computadores, Banco de Dados, Segurança da Informação, Programação Orientada a Objetos.",
    icon: GraduationCap,
  },
  {
    period: "2026 — 2030",
    title: "Bacharelado em Engenharia de Software (EAD)",
    org: "UniFatecie",
    description:
      "Arquitetura de Software, Engenharia de Requisitos, Metodologias Ágeis, Testes de Software — cursado em paralelo à FATEC.",
    icon: GraduationCap,
  },
  {
    period: "01/2025 — 12/2025",
    title: "Jovem Aprendiz, Assistente Administrativo",
    org: "Caio Induscar",
    description:
      "Conduzi processos de admissão de novos colaboradores (30+ pessoas/dia) e ministrei palestra sobre esses processos para mais de 150 alunos no SENAI — eleito melhor aluno da turma por desempenho técnico e comportamental.",
    icon: Users,
  },
];

export function About() {
  return (
    <section
      id="sobre"
      className="relative border-b border-border-subtle px-6 py-28"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="mb-16 flex items-center gap-4"
        >
          <span className="font-mono text-sm text-accent">02</span>
          <span className="h-px flex-1 max-w-16 bg-border-subtle" />
          <h2 className="font-display text-2xl font-semibold text-fg-primary sm:text-3xl">
            Sobre
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex flex-col gap-5 text-base leading-relaxed text-fg-secondary"
          >
            <p>
              Tenho 18 anos e sou movido por uma curiosidade meio teimosa: entender
              como as coisas funcionam por dentro — seja uma estrutura de
              aeronave ou uma API. É esse mesmo instinto que me trouxe pro
              backend: gosto de mexer na parte que sustenta tudo, mesmo que
              ninguém veja.
            </p>
            <p>
              Hoje concilio a rotina de Jovem Aprendiz na Embraer com dois
              cursos simultâneos em tecnologia — e antes disso, passei um ano
              em um setor administrativo, orientando dezenas de pessoas por
              dia. Foi ali que aprendi que comunicação clara importa tanto
              quanto código limpo: as duas coisas são sobre reduzir confusão
              pra quem vem depois de você.
            </p>
            <p>
              No código, isso vira prática: arquitetura pensada antes de
              escrever a primeira linha, testes automatizados que dão
              confiança pra mexer sem medo, e documentação que explica o
              porquê, não só o como. Prefiro entregar algo menor e sólido do
              que algo grande e frágil.
            </p>
          </motion.div>

          <div className="relative flex flex-col gap-10 border-l border-border-subtle pl-8">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={{
                  hidden: { opacity: 0, x: 16 },
                  visible: (idx: number) => ({
                    opacity: 1,
                    x: 0,
                    transition: {
                      duration: 0.5,
                      delay: idx * 0.1,
                      ease: EASE_OUT_EXPO,
                    },
                  }),
                }}
                className="relative"
              >
                <span className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-bg-base">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <p className="font-mono text-xs uppercase tracking-wide text-fg-muted">
                  {item.period}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <item.icon className="h-4 w-4 shrink-0 text-accent" />
                  <h3 className="font-display text-base font-medium text-fg-primary sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-0.5 font-mono text-sm text-fg-secondary">
                  {item.org}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
