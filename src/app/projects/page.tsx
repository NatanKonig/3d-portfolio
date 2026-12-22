"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css/core";

import "@splidejs/react-splide/css";

const PROJECTS = [
  {
    id: 1,
    name: "Floripa Bus",
    description:
      "Os ônibus de Florianópolis em tempo real: um coletor em Go registra o GPS 24 horas por dia e um mapa mostra cada ônibus e o histórico de cada linha.",
    link: "https://floripabus.natan.cc",
    images: ["/assets/projects-screenshots/floripa-bus/linha.png"],
  },
  {
    id: 2,
    name: "Garopabus",
    description:
      "Solução acessível e digital para o transporte público de Garopaba: rotas, horários e pontos de parada em um mapa interativo.",
    link: "https://garopabus.uk",
    images: [
      "/assets/projects-screenshots/garopabus/landing.png",
      "/assets/projects-screenshots/garopabus/mapa.png",
      "/assets/projects-screenshots/garopabus/rotas.png",
    ],
  },
];
function Page() {
  return (
    <>
      <div className="container mx-auto px-4 pt-[100px] pb-24 text-zinc-300">
        <h1 className="text-4xl text-center mb-[50px]">Projetos</h1>
        <ul className="flex flex-wrap justify-center gap-8">
          {PROJECTS.map((project) => (
            <li
              className="w-full max-w-[420px] border-[.5px] rounded-md border-zinc-600"
              key={project.id}
              style={{ backdropFilter: "blur(2px)" }}
            >
              <div className="h-[260px]">
                <Splide
                  options={{
                    type: "loop",
                    interval: 3000,
                    autoplay: true,
                    speed: 2000,
                    perMove: 1,
                    rewind: true,
                    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                    arrows: false,
                  }}
                  aria-label={`Imagens do projeto ${project.name}`}
                >
                  {project.images.map((image) => (
                    <SplideSlide key={image}>
                      <Image
                        src={image}
                        alt={`Captura de tela do ${project.name}`}
                        className="w-full h-[260px] object-cover object-top rounded-md bg-zinc-900"
                        width={840}
                        height={520}
                      />
                    </SplideSlide>
                  ))}
                </Splide>
              </div>
              <div className="p-4 text-zinc-300">
                <h2 className="text-xl">{project.name}</h2>
                <p className="mt-2 text-xs text-zinc-500">
                  {project.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Page;
