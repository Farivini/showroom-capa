# CAPA / STUDIO

Showroom conceito da Fariv. Uma cena interativa para gravar um Reel: três capas, quatro cores, três estampas e modo de gravação de 12 segundos em loop. Sem checkout, backend ou analytics.

```sh
npm ci
npm run dev
npm run build
```

Use toque, arraste horizontal ou setas. “Modo Reel” esconde os controles, toca a sequência e restaura a personalização ao sair. Também abre direto com `?reel=1`. Escape sai do modo no teclado. Use o gravador de tela do aparelho; o site não grava nem exporta vídeo.

Vercel: preset Vite, `npm run build`, saída `dist`. Usar Preview para revisão, sem promover para Production. O desenho é um SVG original com animações GSAP, sem imagens ou 3D externo.
