import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import {
  SiAstro,
  SiCss3,
  SiDjango,
  SiDocker,
  SiGithubactions,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiMaplibre,
  SiPostgresql,
  SiPython,
  SiTimescale,
  SiTypescript,
} from "react-icons/si";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visitar site
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  html: {
    title: "HTML",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  css: {
    title: "CSS",
    bg: "black",
    fg: "white",
    icon: <SiCss3 />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  django: {
    title: "Django",
    bg: "black",
    fg: "white",
    icon: <SiDjango />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  githubActions: {
    title: "GitHub Actions",
    bg: "black",
    fg: "white",
    icon: <SiGithubactions />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  astro: {
    title: "Astro",
    bg: "black",
    fg: "white",
    icon: <SiAstro />,
  },
  maplibre: {
    title: "MapLibre",
    bg: "black",
    fg: "white",
    icon: <SiMaplibre />,
  },
  go: {
    title: "Go",
    bg: "black",
    fg: "white",
    icon: <SiGo />,
  },
  timescale: {
    title: "TimescaleDB",
    bg: "black",
    fg: "white",
    icon: <SiTimescale />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "floripa-bus",
    category: "Dados em tempo real",
    title: "Floripa Bus",
    src: "/assets/projects-screenshots/floripa-bus/linha.png",
    screenshots: ["linha.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.astro,
        PROJECT_SKILLS.maplibre,
      ],
      backend: [
        PROJECT_SKILLS.go,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.timescale,
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.githubActions,
      ],
    },
    live: "https://floripabus.natan.cc/",
    github: "https://github.com/NatanKonig/floripa-bus",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Os ônibus de Florianópolis em tempo real.
          </TypographyP>
          <TypographyP className="font-mono">
            O Floripa Bus registra 24 horas por dia a posição de GPS dos ônibus de Florianópolis. Um mapa interativo mostra onde cada ônibus está e como cada linha rodou ao longo do dia.
          </TypographyP>

          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Funcionalidades</TypographyH3>
          <p className="font-mono mb-2">
            O mapa ao vivo anima cada ônibus pelo desenho do trajeto, sempre entre duas leituras reais de GPS. Ao abrir uma linha, dá para comparar o dia de hoje com as últimas três semanas: ônibus em circulação, viagens registradas, intervalo entre ônibus e tempo de viagem.
          </p>
          <SlideShow images={[`${BASE_PATH}/floripa-bus/linha.png`]} />

          <TypographyH3 className="my-4 mt-8">Desafio</TypographyH3>
          <p className="font-mono mb-2">
            A fonte dos dados só responde um sentido de linha por vez, e a rede tem 189 linhas e 471 sentidos. Com um limite de 4 requisições por segundo, para não sobrecarregar a fonte, não dá para consultar tudo a cada 30 segundos. O coletor usa uma fila de prioridade e a tabela horária para decidir o que perguntar: sentidos com ônibus rodando são consultados com frequência, e os vazios esperam até a próxima partida.
          </p>

          <TypographyH3 className="my-4 mt-8">Tecnologia</TypographyH3>
          <p className="font-mono mb-2">
            O coletor e a API foram escritos em Go. Os dados ficam em PostgreSQL, com TimescaleDB para as séries temporais e PostGIS para os trajetos e as paradas. O site usa Astro e TypeScript, com MapLibre e deck.gl no mapa. O GitHub Actions gera as imagens Docker para ARM64, que rodam em uma VPS com Docker Compose e Traefik.
          </p>

          <TypographyH3 className="my-4 mt-8">Sobre os dados</TypographyH3>
          <p className="font-mono mb-2">
            Projeto independente e não oficial, sem vínculo com a Prefeitura ou com o consórcio que opera os ônibus. Uma viagem sem GPS registrado não significa que o ônibus não rodou.
          </p>
        </div>
      );
    },
  },
  {
    id: "garopabus",
    category: "Transporte Público",
    title: "Garopabus",
    src: "/assets/projects-screenshots/garopabus/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.django,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.githubActions,
      ],
    },
    live: "https://garopabus.uk/",
    github: "https://github.com/garopabus/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Solução acessível e digital para o transporte público de Garopaba.
          </TypographyP>
          <TypographyP className="font-mono">
            O GaropaBus é um projeto desenvolvido para resolver um problema real enfrentado por moradores, turistas e estudantes da cidade de Garopaba, Santa Catarina: a falta de acesso centralizado e atualizado às informações sobre o transporte público local.
          </TypographyP>

          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Funcionalidades</TypographyH3>
          <p className="font-mono mb-2">
            A plataforma permite visualizar todas as rotas de ônibus disponíveis na cidade, explorar os horários de cada rota e acessar todos os pontos de parada através de um mapa interativo e intuitivo.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/garopabus/landing.png`,
              `${BASE_PATH}/garopabus/mapa.png`,
              `${BASE_PATH}/garopabus/rotas.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Tecnologia</TypographyH3>
          <p className="font-mono mb-2">
            O backend foi construído com Python e Django, utilizando PostgreSQL como banco de dados. O deploy é realizado com Docker e GitHub Actions, garantindo agilidade tanto em ambiente de desenvolvimento quanto em produção. O frontend foi desenvolvido com HTML, CSS e JavaScript puro.
          </p>


          <TypographyH3 className="my-4 mt-8">Desafios</TypographyH3>
          <p className="font-mono mb-2">
            O principal desafio técnico foi mapear com precisão todas as rotas de ônibus e seus respectivos pontos em Garopaba. Esse processo exigiu um levantamento manual e cuidadoso para garantir que os dados fossem confiáveis e úteis para os usuários.
          </p>

          <TypographyH3 className="my-4 mt-8">Manutenção</TypographyH3>
          <p className="font-mono mb-2">
            Os dados atualmente são atualizados manualmente, o que garante controle sobre a veracidade das informações apresentadas.
          </p>
        </div>
      );
    },
  },
];
export default projects;
