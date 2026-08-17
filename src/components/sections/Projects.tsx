"use client";

import { motion, type Variants } from "framer-motion";
import { ProjectCard } from "@/components/ui/ProjectCard";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

export function Projects() {
  return (
    <section
      id="projetos"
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
          <span className="font-mono text-sm text-accent">04</span>
          <span className="h-px flex-1 max-w-16 bg-border-subtle" />
          <h2 className="font-display text-2xl font-semibold text-fg-primary sm:text-3xl">
            Projetos
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <ProjectCard
            index={0}
            title="Monexus Finance"
            status="production"
            description="Plataforma de gestão financeira pessoal, full-stack, construída do zero até o deploy em produção."
            highlights={[
              "API REST com 29 endpoints, incluindo autenticação JWT, gestão de carteira, transações e metas financeiras",
              "64 testes automatizados (JUnit, Mockito, Testcontainers) com pipeline de CI/CD validando cada push",
              "Package by Feature, Dependency Inversion Principle e arquitetura orientada a eventos para reduzir acoplamento",
            ]}
            tech={[
              "Java 25",
              "Spring Boot",
              "Spring Security",
              "MySQL",
              "Docker",
              "GitHub Actions",
              "React",
              "Tailwind CSS",
            ]}
            repoUrl="https://github.com/obrenoxs/monexus-finance"
            liveUrl="https://monexus-finance.vercel.app"
            image={{
              src: "/images/monexus-dashboard.png",
              alt: "Dashboard do Monexus Finance mostrando saldo, receitas, despesas e evolução mensal",
            }}
          />

          <ProjectCard
            index={1}
            title="StockTrack"
            status="development"
            description="Sistema de gestão de estoque e ferramentas para ambiente industrial, com foco em rastreabilidade — pensado antes de escrito."
            highlights={[
              "Documentação completa de domínio, arquitetura, regras de negócio e banco de dados finalizada antes de iniciar o código",
              "Implementação em andamento, com foco em rastreabilidade de itens e histórico de movimentação",
              "Processo deliberado: arquitetura e modelagem primeiro, código depois — sem gambiarra estrutural",
            ]}
            tech={["Java", "Spring Boot", "MySQL", "Documentação técnica"]}
            repoUrl="https://github.com/obrenoxs/stock-track"
          />
        </div>
      </div>
    </section>
  );
}
