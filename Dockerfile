# Dockerfile para projeto Next.js

# Multi-stage build para otimizar o tamanho da imagem final

# Stage 1: Build dependencies e aplicação
FROM node:22-alpine AS builder

# Instalar dependências necessárias para algumas bibliotecas nativas
RUN apk add --no-cache libc6-compat

# Definir diretório de trabalho
WORKDIR /app

# Copiar arquivos de configuração de dependências
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Instalar dependências com a versão do pnpm fixada no package.json
RUN corepack enable && pnpm install --frozen-lockfile

# Copiar todo o código fonte
COPY . .

# Desabilitar telemetria do Next.js durante o build
ENV NEXT_TELEMETRY_DISABLED=1

# Fazer o build da aplicação (a chave real do Resend entra só em tempo de execução)
RUN RESEND_API_KEY=build-placeholder pnpm build

# Stage 2: Produção - imagem final otimizada
FROM node:22-alpine AS runner

# Instalar dependências do sistema
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Criar usuário não-root para segurança
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copiar arquivos necessários do stage anterior
COPY --from=builder /app/public ./public

# Copiar arquivos de build do Next.js
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Mudar para usuário não-root
USER nextjs

# Expor porta 3000
EXPOSE 3000

# Definir variável de ambiente para porta
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Comando para iniciar a aplicação
CMD ["node", "server.js"]
