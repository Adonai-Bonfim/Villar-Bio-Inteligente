# Villar Bio Inteligente

Bio Inteligente oficial da **Villar Consultoria Lixo Zero**, desenvolvida como uma página mobile-first para centralizar os principais canais digitais da marca.

A proposta é oferecer uma experiência mais moderna e personalizada do que agregadores tradicionais de links, direcionando o visitante rapidamente para os dois principais canais da Villar:

* WhatsApp
* Site oficial

---

## 🌱 Sobre o projeto

A **Villar Bio Inteligente** funciona como uma porta de entrada para o ecossistema digital da Villar Consultoria Lixo Zero.

A página foi desenvolvida principalmente para ser utilizada no link da bio do Instagram:

```text
bio.villareco.com.br
```

O objetivo não é substituir o site institucional.

A Bio Inteligente funciona como uma página intermediária de conversão:

```text
Instagram
    ↓
bio.villareco.com.br
    ↓
┌─────────────────────┐
│                     │
│      WHATSAPP       │
│                     │
└─────────────────────┘
           │
           └──→ Atendimento

┌─────────────────────┐
│                     │
│        SITE         │
│                     │
└─────────────────────┘
           │
           └──→ villareco.com.br
```

---

# 🎯 Objetivo

Criar uma experiência digital:

* simples;
* rápida;
* responsiva;
* moderna;
* visualmente alinhada à Villar;
* otimizada para dispositivos móveis;
* focada em conversão.

A página deve permitir que o visitante encontre rapidamente o canal desejado sem precisar navegar por várias informações.

---

# 🏆 Estrutura da página

A página é dividida em quatro elementos principais.

## 1. Apresentação da Villar

Hero principal contendo:

* identidade visual Villar;
* logomarca;
* background relacionado à sustentabilidade;
* mensagem institucional.

### Headline

> **Transforme resíduos em valor real.**

O objetivo dessa área é apresentar imediatamente o posicionamento da Villar.

---

## 2. Prêmio Lixo Zero

Destaque institucional para:

> **PRÊMIO CONSULTORIA LIXO ZERO 2025**

Com indicação:

> **Reconhecimento Nacional**

Esse elemento funciona como prova de autoridade e não precisa ser clicável.

---

## 3. WhatsApp

Principal CTA da página.

O card deve possuir grande destaque visual.

### Conteúdo

```text
CONTATO

FALAR NO
WHATSAPP

Atendimento rápido e direto
```

O card inteiro deve ser clicável.

### Link

Configurar o número através da constante ou variável correspondente no projeto:

```text
https://wa.me/55SEUNUMERO
```

Exemplo:

```ts
const WHATSAPP_URL = "https://wa.me/55SEUNUMERO";
```

Preferencialmente adicionar uma mensagem inicial:

```text
Olá! Conheci a Villar e gostaria de saber mais sobre a Consultoria Lixo Zero.
```

---

# 🌐 Site

Segundo CTA principal.

### Conteúdo

```text
CONHEÇA MAIS

ACESSE NOSSO
SITE

Conheça nossos serviços e soluções
```

Destino:

```text
https://villareco.com.br
```

O card inteiro deve ser clicável.

---

# 🌿 Assinatura

Ao final da página utilizar:

> **Transformamos resíduos em resultados sustentáveis.**

Essa mensagem funciona como assinatura institucional da Bio Inteligente.

---

# 🎨 Identidade visual

A interface deve seguir a identidade visual da Villar Consultoria Lixo Zero.

## Paleta principal

```css
--background: #021D13;
--dark-green: #183F24;
--primary-green: #8BBE2D;
--highlight-green: #A4D638;
--white: #FFFFFF;
--light-gray: #D1D5DB;
--award-gold: #D9A441;
```

---

# 🖼️ Direção visual

O projeto utiliza uma estética:

* premium;
* tecnológica;
* sustentável;
* cinematográfica;
* minimalista.

Características:

* background verde escuro;
* imagens relacionadas à sustentabilidade;
* fotografia com tratamento cinematográfico;
* elementos verdes luminosos;
* efeitos discretos de glow;
* ícones tridimensionais;
* sombras suaves;
* bordas arredondadas;
* grande contraste;
* bastante espaço visual.

Evitar aparência de Linktree tradicional.

A experiência deve parecer uma página digital criada exclusivamente para a Villar.

---

# 📱 Mobile First

A Bio Inteligente foi projetada principalmente para smartphones.

Largura recomendada para o conteúdo:

```css
.bio-container {
    width: 100%;
    max-width: 520px;
    margin: 0 auto;
}
```

Em dispositivos desktop, manter o conteúdo centralizado.

Exemplo:

```text
████████████████████████████████

        ┌──────────────┐
        │              │
        │    VILLAR    │
        │              │
        │   WHATSAPP   │
        │              │
        │     SITE     │
        │              │
        └──────────────┘

████████████████████████████████
```

Não expandir a interface excessivamente em monitores grandes.

---

# 🧩 Arquitetura sugerida

Estrutura:

```text
src/
│
├── assets/
│   ├── images/
│   │   ├── hero.webp
│   │   ├── whatsapp.webp
│   │   └── website.webp
│   │
│   └── logo/
│       └── villar-logo.png
│
├── components/
│   ├── Hero.tsx
│   ├── AwardBadge.tsx
│   ├── SmartLinkCard.tsx
│   └── Footer.tsx
│
├── pages/
│   └── Home.tsx
│
├── App.tsx
├── main.tsx
└── index.css
```

---

# 🧱 Componentes

## Hero

Responsável por:

* background;
* logo;
* headline;
* identidade visual inicial.

---

## AwardBadge

Responsável pelo destaque:

```text
PRÊMIO CONSULTORIA
LIXO ZERO 2025

Reconhecimento Nacional
```

Não deve possuir comportamento de botão.

---

## SmartLinkCard

Componente reutilizável utilizado para:

* WhatsApp;
* Site.

Exemplo de propriedades:

```ts
interface SmartLinkCardProps {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    image: string;
    href: string;
    ariaLabel: string;
}
```

Exemplo:

```tsx
<SmartLinkCard
    eyebrow="CONTATO"
    title="FALAR NO"
    highlight="WHATSAPP"
    description="Atendimento rápido e direto"
    image={whatsappImage}
    href={WHATSAPP_URL}
    ariaLabel="Falar com a Villar pelo WhatsApp"
/>
```

---

# ✨ Interações

Os cards devem possuir microinterações discretas.

### Desktop

```css
.smart-card {
    transition:
        transform 250ms ease,
        box-shadow 250ms ease,
        border-color 250ms ease;
}

.smart-card:hover {
    transform: translateY(-2px);
}
```

Adicionar aumento discreto do glow durante o hover.

### Mobile

```css
.smart-card:active {
    transform: scale(0.98);
}
```

Evitar animações excessivas.

---

# ⚡ Performance

Como a página será acessada principalmente através do Instagram, velocidade é prioridade.

Utilizar:

* WebP ou AVIF;
* compressão de imagens;
* lazy loading quando aplicável;
* mínimo possível de JavaScript;
* fontes otimizadas;
* componentes leves;
* poucas dependências;
* carregamento rápido em 4G/5G.

Evitar:

* vídeos pesados;
* bibliotecas desnecessárias;
* animações complexas;
* imagens gigantes sem otimização.

---

# 🔎 SEO

Configurar:

```html
<title>Villar Consultoria Lixo Zero</title>

<meta
    name="description"
    content="Consultoria especializada em gestão de resíduos, sustentabilidade e soluções Lixo Zero."
/>
```

Adicionar também:

* Open Graph;
* favicon;
* canonical;
* viewport;
* theme-color.

### Theme Color

```html
<meta name="theme-color" content="#021D13" />
```

---

# ♿ Acessibilidade

Garantir:

* contraste adequado;
* textos legíveis;
* alt nas imagens;
* `aria-label` nos links;
* navegação por teclado;
* `focus-visible`;
* áreas de toque adequadas;
* sem conteúdo importante exclusivamente em imagens.

---

# 🔗 Links

Centralizar URLs importantes para facilitar futuras alterações.

Exemplo:

```ts
export const LINKS = {
    whatsapp: "https://wa.me/55SEUNUMERO",
    website: "https://villareco.com.br",
};
```

Evitar espalhar URLs pelo código.

---

# 🔐 Segurança

Como a aplicação é uma página pública sem autenticação e sem banco de dados, manter a arquitetura simples.

Não armazenar:

* credenciais;
* senhas;
* tokens;
* API Keys;
* informações privadas.

Caso futuramente existam variáveis sensíveis, utilizar `.env`.

Nunca versionar `.env` no Git.

Adicionar ao `.gitignore`:

```gitignore
.env
.env.local
.env.production
node_modules
dist
.vercel
```

---

# 🚀 Desenvolvimento

Instalar dependências:

```bash
npm install
```

Executar ambiente de desenvolvimento:

```bash
npm run dev
```

Gerar build:

```bash
npm run build
```

Executar preview:

```bash
npm run preview
```

---

# ▲ Deploy — Vercel

O projeto será hospedado na **Vercel**.

Fluxo:

```text
VS Code
   ↓
GitHub
   ↓
Vercel
   ↓
bio.villareco.com.br
```

Após enviar o projeto para o GitHub:

1. Criar novo projeto na Vercel.
2. Importar o repositório da Bio Inteligente.
3. Realizar o deploy.
4. Acessar as configurações de domínio.
5. Adicionar:

```text
bio.villareco.com.br
```

6. Configurar o registro DNS solicitado pela Vercel.

---

# 🌐 Estrutura de domínios

A estrutura final será:

```text
villareco.com.br
│
├── villareco.com.br
│      └── Site institucional
│
└── bio.villareco.com.br
       └── Bio Inteligente
```

Dessa maneira, a Bio funciona independentemente do site principal.

---

# 🔄 Git

Inicializar:

```bash
git init
```

Adicionar arquivos:

```bash
git add .
```

Criar primeiro commit:

```bash
git commit -m "feat: cria Bio Inteligente da Villar"
```

Adicionar repositório remoto:

```bash
git remote add origin URL_DO_REPOSITORIO
```

Enviar:

```bash
git branch -M main
git push -u origin main
```

---

# 📊 Melhorias futuras

A arquitetura deve permitir futuramente adicionar métricas sem precisar reconstruir toda a interface.

Possíveis evoluções:

```text
Visitas na Bio
      ↓
Cliques WhatsApp
      ↓
Cliques Site
      ↓
Taxa de conversão
```

Também poderá ser implementado futuramente:

* Google Analytics;
* Meta Pixel;
* eventos de conversão;
* UTM;
* analytics da Vercel;
* acompanhamento de cliques;
* QR Code direcionando para a Bio.

Esses recursos não são obrigatórios para o MVP.

---

# 🚫 Não adicionar

Manter a proposta minimalista.

Não adicionar sem necessidade:

* menu;
* várias redes sociais;
* formulário;
* login;
* dashboard;
* blog;
* lista extensa de serviços;
* depoimentos;
* carrossel;
* informações duplicadas do site;
* banco de dados.

O site institucional já possui as informações completas.

A Bio deve apenas **apresentar, gerar confiança e direcionar**.

---

# 🌱 Villar Consultoria Lixo Zero

**Transformamos resíduos em resultados sustentáveis.**

Bio Inteligente desenvolvida para conectar pessoas e empresas às soluções da Villar de maneira rápida, moderna e eficiente.
