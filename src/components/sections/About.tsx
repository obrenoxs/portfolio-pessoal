"use client";

import { motion, type Variants } from "framer-motion";
import {
  Languages,
  BookOpen,
  LayoutTemplate,
  Braces,
  GraduationCap,
  Coffee,
  Cloud,
  Rocket,
} from "lucide-react";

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
    period: "05/2025 — atual",
    title: "Inglês",
    org: "Wizard",
    description:
      "Abordagem comunicativa e prática constante, do básico ao avançado — em andamento até hoje, porque documentação técnica e comunidade dev são majoritariamente em inglês.",
    icon: Languages,
  },
  {
    period: "01/2026",
    title: "Algoritmos e Lógica de Programação",
    org: "Curso em Vídeo — Gustavo Guanabara",
    description:
      "Primeira imersão em lógica de programação, usando pseudocódigo para consolidar estruturas condicionais, repetição e vetores antes de partir pra uma linguagem real.",
    icon: BookOpen,
  },
  {
    period: "02/2026",
    title: "HTML5 & CSS3",
    org: "Curso em Vídeo — Gustavo Guanabara",
    description:
      "Fundamentos de estruturação e estilização de páginas web — a base do front-end que uso até hoje pra montar interfaces simples.",
    icon: LayoutTemplate,
  },
  {
    period: "04/2026",
    title: "Java Primeiros Passos: Lógica de Programação e Algoritmos",
    org: "Udemy — Nélio Alves",
    description:
      "Reforço da lógica de programação já usando Java como linguagem, preparando terreno pro curso avançado do mesmo professor.",
    icon: Braces,
  },
  {
    period: "05/2026 — 05/2030",
    title: "Engenharia de Software (EAD)",
    org: "Bacharelado",
    description:
      "Arquitetura de software, engenharia de requisitos, metodologias ágeis e testes de software — cursado em paralelo ao tecnólogo.",
    icon: GraduationCap,
  },
  {
    period: "06/2026",
    title: "Java Completo: POO, Spring Boot e Desenvolvimento Backend",
    org: "Udemy — Nélio Alves",
    description:
      "Mais de 50 horas cobrindo orientação a objetos, JDBC, JPA/Hibernate e construção de web services com Spring Boot — a virada de chave pro backend.",
    icon: Coffee,
  },
  {
    period: "07/2026",
    title: "Spring Boot REST APIs | AWS e GCP com Java e Docker",
    org: "Udemy — Leandro Costa",
    description:
      "Construção de uma API REST do zero até o deploy em nuvem, incluindo Docker, autenticação JWT e pipeline de CI/CD — juntando as peças de um projeto real.",
    icon: Cloud,
  },
  {
    period: "07/2026 — atual",
    title: "Construção de projetos pessoais",
    org: "Aprendizado aplicado",
    description:
      "Comecei a aplicar tudo isso em projetos próprios, com foco em evolução constante e resolução de problemas reais — foi aqui que nasceu o Monexus Finance.",
    icon: Rocket,
  },
  {
    period: "08/2026 — 06/2029",
    title: "Análise e Desenvolvimento de Sistemas",
    org: "Tecnólogo",
    description:
      "Estrutura de dados, banco de dados, redes de computadores e segurança da informação, complementando a base teórica da Engenharia de Software.",
    icon: GraduationCap,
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
              Tenho 18 anos e minha entrada em tecnologia começou do jeito
              mais direto possível: aprendendo a pensar em lógica antes de
              aprender qualquer linguagem. Fui construindo essa base sozinho,
              curso por curso, até conseguir montar minha primeira API do
              zero.
            </p>
            <p>
              Hoje curso Análise e Desenvolvimento de Sistemas e Engenharia
              de Software simultaneamente, mas boa parte do que sei veio de
              estudo independente — cursos específicos de Java, Spring Boot,
              containers e nuvem, escolhidos um a um pra preencher lacunas
              reais, não por obrigação de grade curricular.
            </p>
            <p>
              Gosto de arquitetura pensada antes da primeira linha de código,
              de testes automatizados que dão confiança pra mexer sem medo, e
              de documentação que explica o porquê, não só o como. Prefiro
              entregar algo menor e sólido do que algo grande e frágil — e é
              assim que penso cada projeto pessoal que construo.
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
                      delay: idx * 0.08,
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
