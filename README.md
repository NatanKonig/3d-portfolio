<div align="center">

# Portfólio de Natan Konig

Portfólio pessoal com um teclado 3D interativo, em que cada tecla é uma tecnologia com que trabalho.

### [natan.is-a.dev](https://natan.is-a.dev)

![Prévia do portfólio](public/assets/seo/og-image.png)

</div>

## O que tem no site

- **Skills:** teclado 3D com 24 teclas, que respondem ao mouse, ao toque e ao teclado físico.
- **Experiência:** minha trajetória profissional.
- **Projetos:** Floripa Bus e GaropaBus, com detalhes e imagens.
- **Contato:** formulário com envio de e-mail pelo Resend.
- Tema claro e escuro, layout para celular e opção de reduzir as animações.

## Tecnologias

| Área | Ferramentas |
|---|---|
| Base | Next.js 16, React 19, TypeScript |
| Estilo | Tailwind CSS, Radix UI |
| Animação | GSAP, Motion, Lenis |
| 3D | Three.js, React Three Fiber, @chibi3d/runtime |
| E-mail | Resend |
| Deploy | Docker, Traefik |

## Rodando localmente

Requer Node.js 22 e pnpm 11.

```bash
git clone https://github.com/NatanKonig/3d-portfolio.git
cd 3d-portfolio
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

O site abre em [http://localhost:3000](http://localhost:3000).

A variável `RESEND_API_KEY`, no `.env.local`, é a chave do [Resend](https://resend.com) usada pelo formulário de contato. As outras variáveis do `.env.example` são opcionais.

Antes de enviar uma alteração:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Onde fica cada coisa

| Arquivo | Conteúdo |
|---|---|
| `src/data/config.ts` | Nome, descrição, redes sociais e SEO |
| `src/data/constants.ts` | Skills do teclado e experiências |
| `src/data/projects.tsx` | Projetos |
| `src/components/header/config.ts` | Itens do menu |
| `curriculo.html` e `resume.html` | Currículo em português e em inglês |
| `public/NatanKonig.pdf` | Currículo em PDF, gerado a partir do `curriculo.html` |

As teclas seguem a ordem de `SKILLS`, com 6 por linha.

## Deploy

O site roda em um container Docker, em um servidor ARM64 atrás do Traefik. O deploy é manual.

Na máquina local, gerar e enviar a imagem:

```bash
docker buildx build --platform linux/arm64 \
  -t natankonig/portifolio:latest \
  -t natankonig/portifolio:$(git rev-parse --short HEAD) \
  --push .
```

Em uma máquina x86, o build precisa da emulação de ARM64 ativa: `docker run --privileged --rm tonistiigi/binfmt --install arm64`.

No servidor, na pasta do `docker-compose.yml`:

```bash
docker compose pull && docker compose up -d
```

A `RESEND_API_KEY` fica no `.env` do servidor e não entra na imagem.

## Créditos e licença

Baseado no [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio), de Naresh Khatri, com conteúdo e adaptações meus. Distribuído sob a [licença MIT](LICENSE).
