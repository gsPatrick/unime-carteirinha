# Carteirinha Digital UNIME — Gerador

Frontend em **Next.js (App Router, JavaScript)** que edita o PDF oficial da
carteirinha. O usuário informa **nome** e **curso**; a **validade** é calculada
automaticamente para **+4 anos**. Ao baixar, o PDF original é reaproveitado e
apenas os dados do usuário são reescritos — mantendo o layout **pixel-perfect**.

## Como funciona

- O fundo do cartão (gradiente, curvas, logo, texto vertical) é uma imagem única
  dentro do PDF. Os únicos textos reais são os 9 trechos de dados (fonte Arial).
- `scripts/gerar-template.py` remove esses textos com PyMuPDF, preservando o
  fundo, e gera:
  - `public/template.pdf` — base sem dados
  - `public/card-bg.png` — imagem do cartão para o preview ao vivo
- A geração roda **100% no front-end** (`lib/pdf.js`): o navegador busca o
  `template.pdf` estático, carrega com `pdf-lib` e desenha os dados do usuário nas
  coordenadas exatas de `lib/layout.js`. Não há backend nem API route.
- O preview na página usa `card-bg.png` com um overlay de texto posicionado pelas
  mesmas coordenadas, atualizado em tempo real.

## Rodando

```bash
npm install
npm run dev
```

Para regenerar os assets a partir de um novo PDF:

```bash
python3 scripts/gerar-template.py "Carteirinha_Digital (2).pdf"   # requer pymupdf
```

## Estrutura (Atomic Design)

```
app/
  layout.js
  page.js · page.module.css
  globals.css
components/
  atoms/      Input, Select, Button, Label
  molecules/  Field
  organisms/  CarteirinhaForm, CarteirinhaCard
lib/
  carteirinha.js                  # validade +4 anos, formatações, RA (11 dígitos)
  layout.js                       # coordenadas extraídas do PDF
  pdf.js                          # edita o PDF no navegador (pdf-lib)
scripts/
  gerar-template.py
public/
  template.pdf · card-bg.png
```
