# Site Portfólio — Construção Civil & Acabamentos

Site institucional e portfólio criado em **Astro + Tailwind CSS**, focado em velocidade máxima, comparativo interativo de **Antes e Depois**, galeria de **Trabalhos Feitos** e contato direto em 1 clique pelo **WhatsApp** (sem formulários).

## Como personalizar com os dados do seu sogro

1. **Dados, textos e WhatsApp**: abra o arquivo `src/data/site.ts` e altere:
   - `nomeMarca`, `nomeResponsavel` e `cidadeRegiao`
   - `whatsappNumero` (formato `55` + DDD + número, só dígitos, ex: `5511987654321`)
   - `whatsappExibicao` (formato visual, ex: `(11) 98765-4321`)
   - Listas de `antesEDepois`, `servicos` e `obrasRealizadas`
2. **Fotos reais das obras**: substitua ou adicione as fotos na pasta `public/images/` e atualize os caminhos em `src/data/site.ts`.

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:4321`.

## Como subir no Easypanel

O projeto já inclui `Dockerfile` e `nginx.conf` otimizados (build estático + Nginx ultraleve na porta `80`).

1. Suba esta pasta para um repositório no seu **GitHub**.
2. No **Easypanel**, abra o projeto e clique em **+ Service → App**.
3. Em **Source**, selecione **GitHub**, escolha o repositório e a branch (`main`).
4. Em **Build**, selecione **Dockerfile** (o Easypanel usa automaticamente o `Dockerfile` da raiz).
5. Em **Domains**, adicione o domínio desejado apontando para a porta **80** (o SSL/HTTPS é gerado automaticamente).
6. Clique em **Deploy**.
