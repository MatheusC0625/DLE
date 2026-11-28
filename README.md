# DLE

Jogo diário de adivinhar personagem, estilo Wordle/Loldle. Dois universos por
enquanto: **Fullmetal Alchemist** e **Genshin Impact**, com o mesmo motor de
jogo reaproveitado — cada um só traz seu próprio dataset de personagens e
atributos.

Projeto de diversão/estudo, sem backend: o personagem do dia é escolhido de
forma determinística pela data (todo mundo vê o mesmo puzzle no mesmo dia),
e o progresso/sequência fica salvo só no `localStorage` do navegador.

## Como jogar

Digite o nome de um personagem. Cada palpite vira uma linha na grade,
comparando atributos com o personagem secreto do dia:

- 🟩 verde — atributo bate certinho
- 🟧 laranja — bate parcialmente (ex.: compartilha uma afiliação, mas não todas)
- ⬜ cinza — não bate; em atributos numéricos (como idade), uma seta indica se
  o segredo é maior ou menor

## Rodar localmente

```bash
npm install
npm run dev
```

Outros comandos: `npm test`, `npm run build`, `npm run lint`.

## Stack

React 19 + TypeScript + Vite, Tailwind CSS v4, React Router, Vitest.

## Sobre os dados

- **Fullmetal Alchemist** segue o cânone de Brotherhood/mangá.
- **Genshin Impact** é live-service — o elenco aqui vai até os personagens que
  eu conhecia com confiança no momento da curadoria; lançamentos mais
  recentes (Natlan em diante) foram deixados de fora de propósito para não
  arriscar dado errado. A coluna "Tipo" (categoria de corpo/estilo) é a mais
  subjetiva do dataset — vale conferir se algo parecer estranho.

## Estrutura

```
src/
├─ engine/     comparação de atributos e escolha do personagem do dia (testado)
├─ data/       personagens + atributos por tema
├─ hooks/      estado do jogo e persistência em localStorage
├─ components/ input com autocomplete, grade de palpites, banner de vitória
└─ pages/      tela inicial (escolha de tema) e tela do jogo
```
