import type { Json } from "@/components/Resposta";

export const perfil = {
  nome: "Alex Exemplo",
  usuario: "alex-exemplo",
  avatar: "https://avatars.githubusercontent.com/alex-exemplo?s=460",
  cargo: "Desenvolvedor Back-end .NET",
  cidade: "Cidade, UF",
  email: "alex@exemplo.com",
  github: "https://github.com/alex-exemplo",
  linkedin: "https://www.linkedin.com/in/alex-exemplo",
  curriculo: "/alex-exemplo-cv.pdf",
  resumo:
    "Desenvolvo APIs em C# e .NET e gosto de entregar a funcionalidade inteira, do banco até a tela. Hoje faço estágio na Empresa Exemplo, onde trabalho no PainelRH, o sistema interno de gestão de pessoas.",
  inicioEstagio: "2026-07-15",
};

export const experiencia = {
  cargo: "Estagiário de Desenvolvimento Back-end",
  empresa: "Empresa Exemplo",
  programa: "Programa de Estágio Exemplo",
  periodo: "jul. 2026 até hoje",
};

// O que a "API" do topo da página responde. Só fatos confirmados.
export const rotasApi: { caminho: string; corpo: Json }[] = [
  {
    caminho: "/alex",
    corpo: {
      nome: "Alex Exemplo",
      cargo: "Desenvolvedor Back-end .NET",
      cidade: "Cidade, UF",
      estagio: "Empresa Exemplo",
      faculdade: "ADS na Universidade Exemplo, 3º período",
      disponivel: true,
    },
  },
  {
    caminho: "/alex/stack",
    corpo: {
      backend: ["C#", ".NET", "ASP.NET Core", "EF Core", "Node.js"],
      banco: ["SQL Server", "PostgreSQL"],
      frontend: ["Next.js", "React", "TypeScript"],
      ferramentas: ["Git", "Azure DevOps", "GitHub Actions"],
    },
  },
  {
    caminho: "/alex/agora",
    corpo: {
      trabalhando: "PainelRH, gestão de pessoas da Empresa Exemplo",
      construindo: "Placar, app de jogo social em bares",
      pullRequests: 211,
      foco: "me consolidar no back-end .NET",
    },
  },
];
