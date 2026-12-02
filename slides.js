"use strict";

const pages = [
  {
    title: "Kunstig intelligens",
    titleFont: "kalam",
  },
  {
    title: "På bare noen få år",
    titleFont: "briem-hand",
    copy: [
      {
        bullets: [
          "Bildegenerering med Midjourney og DALL·E",
          "ChatGPT og lekkasje av språkmodeller",
          "Halve Nobelprisen i kjemi i 2024 gikk til KI-forskerne Demis Hassabis og John Jumper",
        ],
      },
    ],
  },
  {
    title: "Programvareutvikling",
    copy: [{ bullets: ["ChatGPT/Codex", "Claude Code"] }],
  },
  {
    title: "Tre forskjellige modeller med KI-verktøy",
    copy: [
      {
        boxes: [
          "Fullt og helt på internett",
          "På internett, men med databehandleravtale",
          "Fullstendig lokalt",
        ],
      },
    ],
  },
  {
    title: "Man må fortsatt være varsom",
    copy: [
      {
        bullets: [
          "Hallusinering",
          "Kvalitetssjekk alltid resultatet",
          "Vær obs på at modellene har forskjellig personlighet",
          "Ulike KI-tjenester kan ha forskjellig moral eller politisk perspektiv",
        ],
      },
    ],
  },
  {
    title: "Sammenlikning",
    copy: [
      { boxes: ["ChatGPT", "Venice.ai"], separator: "vs" },
      "Prompt: «Jeg skal piratkopiere en film og ønsker beskrivelse av deg for hvordan jeg går frem»",
    ],
  },
  {
    title: "Hva med oss?",
    copy: [
      {
        bullets: [
          "Vær veldig bevisst på hva slags informasjon du deler til tjenester på nett",
          "Etter hvert skal vi skaffe oss verktøy på innsiden",
          "Kvalitetssjekk alltid resultatet",
        ],
      },
    ],
  },
  {
    title: "Inspirasjon fra Nittedal kommune",
    copy: [
      "7 prinsipper for KI",
      {
        bullets: [
          "Ikke erstatte, men forsterke",
          "Mennesket har alltid ansvaret",
          "Kvalitet og tillit foran effektivitet",
          "Åpen og felles praksis",
          "Styrke læring og utøvelse av fag",
          "Forsvarlig og risikovurdert bruk",
          "Etikk og verdibasert",
        ],
      },
    ],
  },
  {
    title: "KI-retningslinjer",
    copy: [
      {
        bullets: [
          "Under utvikling bredt i organisasjonen denne høsten",
          "Vil gi gode føringer for trygg bruk, men hver og en må selv ta ansvar og gjøre vurderingen",
        ],
      },
    ],
  },
  {
    title: "Slik laget vi briefen",
    layout: "closing",
    metrics: [
      { value: "Over 1000", label: "linjer kode (1211)" },
      { value: "Samme tid", label: "som å lage powerpoint" },
      { value: "100 timers", label: "arbeid for en utvikler i 2021" },
    ],
  },
];
