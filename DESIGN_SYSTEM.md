# Tea Garden — Design System & Brand Guide

Documento de referência para manter a consistência visual e de comunicação da marca Tea Garden em todas as modificações futuras.

---

## 1. Paleta de Cores

### Cores primárias da marca

| Token CSS | Hex | Uso |
|---|---|---|
| `--color-deep-purple` | `#2C1D37` | Texto de navegação, botões primários, cor principal da marca |
| `--color-sage-green` | `#718336` | Estado hover da navegação, CTAs secundários, acentos naturais |
| `--color-plum` | `#6c4787` | Links do footer, links de submenu, texto secundário |
| `--color-dark-purple` | `#502c6c` | Preços, texto de destaque secundário |
| `--color-heading` | `#100915` | Títulos e headings |
| `--color-body` | `#301a41` | Texto corrido (body) |
| `--color-dark-green` | `#09450a` | Botões de ação urgente (CTA de conversão) |

### Cores neutras

| Token CSS | Hex | Uso |
|---|---|---|
| `--color-white` | `#ffffff` | Fundo de cards, header, conteúdo |
| `--color-bg-light` | `#f7f8fa` | Fundo do footer, áreas de destaque sutil |
| `--color-border` | `#e0e0e0` | Bordas de separação, divisores |
| `--color-black` | `#080808` | Texto máximo contraste (raramente usado) |

### Sombras

| Token CSS | Valor | Uso |
|---|---|---|
| `--shadow-card` | `0 1px 3px rgba(128,128,128,0.1), 0 1px 2px rgba(128,128,128,0.15)` | Card em repouso |
| `--shadow-card-hover` | `0 4px 20px rgba(48,26,65,0.1), 0 1px 3px rgba(48,26,65,0.07)` | Card em hover |
| `--shadow-sm` | MUI-inspired sm | Elevação leve |
| `--shadow-md` | MUI-inspired md | Elevação média |

---

## 2. Tipografia

### Fontes

| Função | Família | Fonte |
|---|---|---|
| **Primária** | `--font-primary` | `'Montserrat', sans-serif` |
| **Secundária** | `--font-secondary` | `'Open Sans', sans-serif` |

Carregadas via Google Fonts:
```
https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap
```

### Tamanhos de fonte

| Token CSS | Valor | Uso |
|---|---|---|
| `--font-size-base` | `1rem` | Texto corrido |
| `--font-size-sm` | `0.875rem` | Descrições, preços, texto secundário |
| `--font-size-xs` | `0.675em` | Itens de navegação |
| `--font-size-h1` | `2rem` | Títulos de seção |
| `--font-size-h2` | `1.4rem` | Títulos de card/produto |

### Pesos de fonte

| Peso | Uso |
|---|---|
| 400 | Texto corrido, links de submenu |
| 500 | Links de categoria |
| 550 | Preços |
| 600 | Títulos, navegação, botões |
| 700 | Ênfase especial (raro) |

### Line-height

- Padrão global: `1.6` (`--line-height`)

---

## 3. Border Radius

| Token CSS | Valor | Uso |
|---|---|---|
| `--radius-xs` | `4px` | Cards de produto, botões, shell do site |
| `--radius-sm` | `8px` | Elementos médios |
| `--radius-md` | `12px` | Elementos grandes |
| `--radius-lg` | `16px` | Containers arredondados |
| `--radius-xl` | `20px` | Elementos muito arredondados |
| `--radius-card` | `2px` | Cards de produto (borda sutil) |

---

## 4. Layout

### Container principal (site-shell)

- **Largura máxima:** `1400px` (`--max-width`)
- **Margem inferior:** `20px`
- **Padding superior:** `30px`
- **Bordas:** `1px solid #e0e0e0` (esquerda, direita, inferior)
- **Border-radius inferior:** `4px`
- **Fundo:** branco (`#ffffff`)

### Área de conteúdo (site-content)

- **Margens laterais (desktop):** `110px` (`--content-margin-x`)
- **Padding interno:** `30px` (`--content-padding-x`)
- **Margens laterais (tablet ≤1024px):** `40px`
- **Margens laterais (mobile ≤768px):** `16px`

### Imagem de fundo

- **Arquivo:** `/bg-images/istockphoto-516987718-1024x1024.jpg`
- **Propriedades:** `fixed`, `cover`, `no-repeat`, `center`

---

## 5. Componentes

### Header

- Fundo branco, logo à esquerda (100px width, margem esquerda 60px)
- Ícone de carrinho à direita (margem direita 27px)
- Navegação centralizada com borda inferior `#e0e0e0`
- Itens de menu: uppercase, `letter-spacing: 5.5px`, peso 600

### Navigation Hover

```
Default: color #2C1D37
Hover:   color #718336
Transition: 0.3s ease
Chevron: rotação 180° ao abrir submenu
```

### Submenu

- Posição absoluta, largura `230px`
- Fundo branco, borda `#E0E0E0`
- Links: `#6c4787` → hover `#2C1D37` (peso 400 → 450)

### Product Card

- Fundo branco, border-radius `2px`
- Sombra padrão → sombra elevada no hover
- Layout flex: texto à esquerda, imagem à direita
- Título: `1.4rem`, peso 600, cor `#100915`
- Preço: `0.875rem`, peso 550, cor `#502c6c`
- Descrição: `0.875rem`, peso 400, cor `#301a41`
- **Largura:** `calc(50% - 8px)` (2 colunas no desktop, 1 no mobile)

### Footer

- Fundo `#f7f8fa`, padding superior `60px`
- 3 colunas (flex 30% cada), texto alinhado à direita
- Links cor `#6c4787` → hover `#2C1D37`
- Barra inferior centralizada com copyright

### Botão CTA

```css
padding: 12px 32px
background: #2C1D37 (deep-purple)
hover: #718336 (sage-green)
font: 0.875rem, peso 600, uppercase
letter-spacing: 1px
border-radius: 4px
```

---

## 6. Transições

| Propriedade | Valor |
|---|---|
| `--transition-default` | `0.3s ease` |

Aplicado a: cores de hover, sombras de card, rotação de chevron, backgrounds de botão.

---

## 7. Responsividade

### Breakpoints

| Largura | Adaptação |
|---|---|
| `≤ 1024px` | Margens laterais reduzidas para 40px |
| `≤ 768px` | Shell sem bordas, margens 16px, footer empilhado, layout de produto em coluna |
| `≤ 480px` | Margens mínimas (8px), cards em coluna única |

### Regras gerais

- Product cards empilham em coluna única abaixo de 768px
- Página de detalhe do produto: imagem acima, texto abaixo no mobile
- Grid de detalhes do produto: 2 colunas → 1 coluna no mobile
- Menu de navegação responsivo com flexwrap

---

## 8. Estrutura de arquivos (entidade-centrada)

```
src/
├── components/          # Componentes reutilizáveis globais
│   ├── Header.tsx       # React island (client:load)
│   ├── Footer.astro     # Componente estático Astro
│   └── ProductCard.tsx  # React island base reutilizável
├── layouts/
│   └── MainLayout.astro # Layout principal com shell, header e footer
├── pages/
│   ├── index.astro      # Homepage
│   ├── chas/
│   │   ├── index.astro  # Listagem de todos os chás
│   │   ├── verde.astro  # Categoria: Chá Verde
│   │   ├── preto.astro  # Categoria: Chá Preto
│   │   ├── herbal.astro # ...
│   │   ├── oolong.astro
│   │   └── branco.astro
│   ├── ervas-e-especiarias/
│   │   └── index.astro
│   ├── receitas/
│   │   └── index.astro
│   ├── blog/
│   │   └── index.astro
│   ├── sobre-nos/
│   │   └── index.astro
│   └── produtos/
│       └── <sku>/
│           ├── detalhes.astro  # Página estática do produto
│           └── _Card.tsx       # Card específico do produto (prefixo _ para Astro ignorar como rota)
└── styles/
    └── global.css       # Tokens, reset, utilitários, layout global
```

**Princípio:** Tudo relacionado a um produto (página + card) vive no diretório `produtos/<sku>/`.

---

## 9. Tom de comunicação e personalidade da marca

### Voz da marca

A Tea Garden fala com **curiosidade calorosa**. Não somos didáticos nem vendedores — somos um casal que descobriu algo fascinante e quer compartilhar.

### Princípios de tom

| Princípio | Descrição | Exemplo |
|---|---|---|
| **Acolhedor** | Como receber alguém em casa para um chá | "Descubra o mundo dos chás" (não "Compre nossos chás") |
| **Honesto** | Sem exageros; informação clara sobre origem e preparo | "Sencha de primeira colheita" com dados de temperatura e tempo |
| **Curioso** | Estimular a descoberta, não impor conhecimento | "Cada infusão revela novas camadas de sabor" |
| **Simples** | Linguagem acessível, sem jargão desnecessário | Explicar termos técnicos (TGFOP, tencha) quando usados |
| **Pessoal** | Primeira pessoa do plural, sem corporativismo | "Só oferecemos o que nós mesmos apreciaríamos servir" |

### Tom por contexto

| Contexto | Tom |
|---|---|
| Descrição de produto | Informativo e sensorial — descrever sabor, aroma, origem |
| Blog | Narrativo e educativo — contar histórias, compartilhar dicas |
| Receitas | Prático e convidativo — instruções claras, resultado inspirador |
| Sobre nós | Pessoal e autêntico — a história real do casal |
| Navegação/UI | Direto e funcional — sem floreios |

### Palavras-chave da marca

`cuidado` · `autêntico` · `descoberta` · `qualidade` · `tradição` · `acolhimento` · `sensorial`

### O que evitar

- Linguagem corporativa ou impessoal ("soluções em chá", "portfólio de produtos")
- Promessas de saúde sem embasamento
- Tom agressivo de venda ("última chance!", "não perca!")
- Anglicismos desnecessários quando há equivalente natural em português
- Emojis em excesso no conteúdo do site

---

## 10. Tecnologia

| Item | Tecnologia |
|---|---|
| **Framework** | Astro v4 |
| **Ilhas React** | `@astrojs/react` (para interatividade: Header, ProductCard) |
| **UI Components** | Fluent UI v9 (`@fluentui/react-components`) + SVG inline para ícones |
| **Linguagem** | TypeScript (strict) |
| **Fontes** | Google Fonts (Montserrat, Open Sans) |
| **Estilo** | CSS vanilla com custom properties (tokens em `global.css`) |

---

*Este documento é a fonte de verdade para design e comunicação da Tea Garden. Qualquer modificação visual ou de tom deve ser refletida aqui.*
