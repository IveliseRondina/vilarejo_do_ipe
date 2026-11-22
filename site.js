(() => {
  const page = document.body.dataset.page;
  const config = window.SITE_CONFIG || {};
  const formUrl = config.formUrl || "#";

  const nav = [
    ["inicio", "Início", "index.html"],
    ["sobre", "Sobre nós", "sobre-nos.html"],
    ["escola", "A Escola", "escola.html"],
    ["proposta", "Proposta Pedagógica", "proposta-pedagogica.html"],
    ["espacos", "Nossos Espaços", "espacos.html"]
  ];

  const data = {
    inicio: {
      eyebrow: "",
      title: "Um lugar de <em>infância, tempo e natureza</em>",
      intro: "Educação infantil com afeto, escuta e respeito, onde cada criança pode ser quem é e descobrir o mundo ao seu jeito.",
      note: "Grandes descobertas começam na infância",
      photo: "Menina com Flores de Ipê Amarelo.png",
      section: "Sobre nós",
      text: "O Vilarejo do Ipê é uma escola de educação infantil criada para ser uma extensão do cuidado, do afeto e do respeito que cada criança vivencia em sua casa. Nascemos do desejo de construir uma comunidade escolar próxima, acolhedora e verdadeiramente comprometida com as singularidades das infâncias.",
      quote: "Acreditamos em uma educação de escuta sensível, onde a infância não é apressada, mas vivida em sua plenitude."
    },
    sobre: {
      eyebrow: "",
      title: "Sobre nós",
      intro: "Uma escola feita de encontros, infância e futuro.",
      note: "Infâncias que florescem",
      photo: "Marina.jpeg",
      section: "Nossa história",
      text: "O Vilarejo do Ipê é uma escola de educação infantil criada para ser uma extensão do cuidado, do afeto e do respeito que cada criança vivencia em sua casa. Nascemos do desejo de construir uma comunidade escolar próxima, acolhedora e verdadeiramente comprometida com as singularidades das infâncias.\n\nAcreditamos em uma educação de escuta sensível, onde a infância não é apressada, mas vivida em sua plenitude. Nossa gestão e equipe pedagógica caminham lado a lado com as famílias, construindo vínculos de confiança, parceria e transparência.",
      quote: "Mais do que uma escola, o Vilarejo é uma comunidade de acolhimento. Um espaço onde o afeto guia as relações."
    },
    escola: {
      eyebrow: "A escola",
      title: "Um espaço <em>para crescer com sentido</em>",
      intro: "No Vilarejo do Ipê, acreditamos que a escola é um lugar de vida, de relações e de descobertas. Aqui, cada detalhe é pensado para acolher, inspirar e respeitar o tempo da infância.",
      note: "Natureza também educa",
      photo: "Marina.jpeg",
      section: "Um lugar de infância",
      text: "O Vilarejo do Ipê nasce do desejo de honrar o tempo da infância. Acreditamos que crescer é um processo natural que exige presença, escuta atenta e espaços intencionais para a imaginação e a pesquisa florescerem.\n\nAqui, a criança é reconhecida como um ser inteiro, potente e detentor de saberes. Em diálogo constante com o meio ambiente, os espaços externos e o contato direto com os elementos naturais transformam o cotidiano em uma experiência sensível e investigativa.",
      quote: "Um ambiente seguro, acolhedor e inspirador para que cada criança cresça com autonomia, curiosidade e alegria de aprender."
    },
    proposta: {
      eyebrow: "Proposta pedagógica",
      title: "Infâncias <em>que investigam, criam e florescem</em>",
      intro: "Uma pedagogia participativa, que reconhece a criança como protagonista da sua jornada e valoriza suas múltiplas linguagens para descobrir, expressar e inventar o mundo.",
      note: "Grandes descobertas começam com perguntas",
      photo: "Marina.jpeg",
      section: "Nossos princípios",
      text: "Uma base sólida para um presente mais significativo e um futuro com mais possibilidades.",
      quote: "Acreditamos em uma educação de escuta sensível, onde a infância não é apressada, mas vivida em sua plenitude."
    },
    espacos: {
      eyebrow: "Nossos espaços",
      title: "Ambientes <em>que acolhem e educam</em>",
      intro: "Cada espaço do Vilarejo do Ipê é pensado com intenção, beleza e significado. Aqui, o ambiente é um parceiro na aprendizagem, convidando à exploração e respeitando o tempo de cada infância.",
      note: "Natureza também educa",
      photo: "Marina.jpeg",
      section: "Conheça nossos espaços",
      text: "Ambientes vivos, que inspiram, conectam e ampliam as possibilidades de aprender.",
      quote: "Espaços que acolhem infâncias e semeiam futuros."
    }
  };

  const d = data[page];

  const uiIcon = (name) => ({
    calendar: `<svg class="ic-calendar" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8 14h2M12 14h2M16 14h.5M8 17.5h2M12 17.5h2" stroke-width="2.2"/></svg>`,
    chevron: `<svg class="ic-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M9.7 8.4c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.6 2.9.6.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.5-.3l-1.5-.8c-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.1-.3.2-.5.1-.3-.1-1-.4-2-1.2-.7-.6-1.2-1.4-1.3-1.7-.1-.2 0-.4.1-.5l.4-.4c.1-.1.2-.2.2-.4.1-.1 0-.3 0-.4l-.7-1.6Z" fill="currentColor" stroke="none"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.5-6.2 6.5-11.2a6.5 6.5 0 1 0-13 0C5.5 14.8 12 21 12 21Z" fill="currentColor" stroke="none"/><circle cx="12" cy="9.6" r="2.4" fill="#fff" stroke="none"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`
  })[name] || "";

  const valueIcon = (name) => ({
    leaf: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M23 39C23 26 22 17 15 10C10 15 9 23 14 29C17 32 20 33 23 33"/>
      <path d="M15 10C22 12 26 19 23 33"/>
      <path d="M23 35C24 27 29 22 36 19C36 26 32 32 25 32"/>
      <path d="M23 39v-7"/>
    </svg>`,
    heart: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 38S10 29 10 18.5C10 12.6 15.2 9.5 20 12.2C22 13.3 23.2 14.8 24 16.3C24.8 14.8 26 13.3 28 12.2C32.8 9.5 38 12.6 38 18.5C38 29 24 38 24 38Z"/>
    </svg>`,
    people: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="14" r="4.5"/>
      <circle cx="13" cy="18.5" r="3.6"/>
      <circle cx="35" cy="18.5" r="3.6"/>
      <path d="M16 37v-5.5c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5V37"/>
      <path d="M7.5 36.5v-3.5c0-3.4 2.4-6 5.8-6 1.5 0 2.8.5 3.8 1.3"/>
      <path d="M40.5 36.5v-3.5c0-3.4-2.4-6-5.8-6-1.5 0-2.8.5-3.8 1.3"/>
    </svg>`,
    person: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="20.5" cy="15.5" r="5.4"/>
      <path d="M11 38v-4.5c0-5.2 4.2-9 9.5-9s9.5 3.8 9.5 9V38"/>
      <path class="accent-rays" d="M32 13l4.5-3.5M34.5 20.5h5.5M32.5 27.5l4.2 2.8"/>
    </svg>`
  })[name] || "";

  const handHeart = (className = "hand-heart") => `
    <svg class="${className}" viewBox="0 0 38 36" aria-hidden="true">
      <path d="M19 31.5C15.5 27.2 5.5 20.8 4.8 13.2C4.3 7.6 9.3 4.5 14 6.6C16.7 7.8 18.1 10 19.2 12.2C20.5 9.6 22.8 6.8 26.3 6.2C31.2 5.4 34.4 9.5 33.4 14.5C32.1 21.1 23.6 26.4 19 31.5Z"/>
    </svg>`;

  const handUnderline = (className = "hand-underline") => `
    <svg class="${className}" viewBox="0 0 130 22" preserveAspectRatio="none" aria-hidden="true">
      <path d="M5 17C38 8 82 5 125 6.5"/>
    </svg>`;

  const sunRaysSvg = () => `
    <svg class="sun-rays" viewBox="0 0 64 58" aria-hidden="true">
      <path d="M46 12L35 5"/>
      <path d="M38 25L18 19"/>
      <path d="M35 39L16 42"/>
    </svg>`;

  const visitFlourishSvg = () => `
    <svg class="visit-flourish" viewBox="0 0 92 44" aria-hidden="true">
      <path class="flourish-curve" d="M4 7C20 2 35 6 47 16"/>
      <path class="flourish-heart" d="M68 38C64.5 33 55 26 55.2 18.8C55.4 13.6 60.4 11.2 64.5 13.6C66.6 14.8 67.8 16.9 68.7 19C69.8 16.5 72.1 13.4 75.6 13.2C80.1 12.9 82.8 16.8 81.6 21.5C80 27.6 72.2 33 68 38Z"/>
    </svg>`;

  const svgDefs = () => `
    <svg class="svg-defs" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ipePetalA" cx="50%" cy="85%" r="85%">
          <stop offset="0%" stop-color="#e58600"/>
          <stop offset="38%" stop-color="#ffba08"/>
          <stop offset="82%" stop-color="#ffd52e"/>
          <stop offset="100%" stop-color="#ffe76b"/>
        </radialGradient>
        <radialGradient id="ipePetalB" cx="20%" cy="55%" r="85%">
          <stop offset="0%" stop-color="#dc7b00"/>
          <stop offset="42%" stop-color="#ffb000"/>
          <stop offset="86%" stop-color="#ffcf24"/>
          <stop offset="100%" stop-color="#ffe15c"/>
        </radialGradient>
        <radialGradient id="ipePetalC" cx="75%" cy="70%" r="85%">
          <stop offset="0%" stop-color="#df8200"/>
          <stop offset="45%" stop-color="#ffbe12"/>
          <stop offset="100%" stop-color="#ffe466"/>
        </radialGradient>
        <radialGradient id="ipeCore" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#ffdd57"/>
          <stop offset="55%" stop-color="#e27a00"/>
          <stop offset="100%" stop-color="#a84c00"/>
        </radialGradient>
        <linearGradient id="leafDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3f7044"/>
          <stop offset="55%" stop-color="#2b5a34"/>
          <stop offset="100%" stop-color="#1b4325"/>
        </linearGradient>
        <linearGradient id="leafSoft" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2f6339"/>
          <stop offset="65%" stop-color="#4e854d"/>
          <stop offset="100%" stop-color="#699f5c"/>
        </linearGradient>
        <symbol id="ipe-blossom" viewBox="-34 -34 68 68">
          <g>
            <path d="M-1 -3 C-9 -10 -15 -23 -6 -29 C-1 -32 5 -31 9 -27 C16 -20 10 -9 2 -3 Z" fill="url(#ipePetalA)"/>
            <path d="M3 -2 C11 -10 24 -12 29 -3 C32 2 29 9 23 11 C15 14 7 7 2 1 Z" fill="url(#ipePetalB)"/>
            <path d="M2 2 C12 6 20 18 14 26 C10 30 3 30 -1 25 C-6 19 -1 9 0 3 Z" fill="url(#ipePetalC)"/>
            <path d="M-2 2 C-7 12 -18 21 -26 16 C-31 12 -31 4 -26 -1 C-20 -6 -9 -1 -3 0 Z" fill="url(#ipePetalB)"/>
            <path d="M-3 -1 C-13 -4 -24 -14 -19 -23 C-16 -28 -9 -28 -5 -22 C0 -16 -1 -6 -1 -2 Z" fill="url(#ipePetalA)"/>
            <path d="M0 -4 C-3 -11 -2 -18 1 -23 M3 -1 C10 -4 17 -3 22 0 M1 3 C5 10 8 16 7 21 M-3 2 C-10 6 -16 9 -21 8 M-3 -2 C-10 -8 -14 -14 -14 -19" stroke="#d97706" stroke-width="1" stroke-linecap="round" opacity="0.45" fill="none"/>
            <circle cx="0" cy="0" r="6.2" fill="url(#ipeCore)"/>
            <circle cx="-1.6" cy="-1.4" r="2.1" fill="#fff3b0" opacity="0.72"/>
            <circle cx="2.2" cy="1.4" r="1.3" fill="#9a3412" opacity="0.65"/>
            <circle cx="-1.8" cy="2.2" r="1.2" fill="#9a3412" opacity="0.58"/>
            <circle cx="2" cy="-2" r="1.1" fill="#9a3412" opacity="0.55"/>
          </g>
        </symbol>
        <symbol id="ipe-bud" viewBox="-16 -18 32 36">
          <path d="M0 10 C-7 3 -9 -8 -2 -14 C2 -17 6 -14 8 -9 C10 -2 5 6 0 10 Z" fill="url(#ipePetalA)"/>
          <path d="M0 10 C-4 5 -5 -1 -1 -5 C2 -7 5 -4 5 1 C5 5 3 8 0 10 Z" fill="#467a44"/>
        </symbol>
      </defs>
    </svg>`;

  /* Ramo esquerdo (Hero → Valores) */
  const leftHeroBotanical = () => `
    <svg class="botanical botanical-left-hero" viewBox="0 0 210 380" aria-hidden="true">
      <g fill="none" stroke="#365e38" stroke-linecap="round">
        <path d="M-8 18 C22 52 38 118 20 198 C10 245 -4 282 -10 335" stroke-width="3.6"/>
        <path d="M-4 328 C14 275 45 232 95 198" stroke-width="3.2"/>
        <path d="M18 265 C46 250 74 242 112 246" stroke-width="2.4"/>
        <path d="M46 226 C55 198 68 180 86 168" stroke-width="2.2"/>
      </g>
      <g>
        <path d="M-4 72 C18 68 32 82 26 104 C8 102 -6 88 -4 72 Z" fill="url(#leafDark)"/>
        <path d="M16 146 C36 130 58 136 56 156 C38 164 20 160 16 146 Z" fill="url(#leafSoft)"/>
        <path d="M10 250 C-6 234 -8 208 8 198 C20 212 22 236 10 250 Z" fill="url(#leafDark)"/>
        <path d="M36 286 C58 272 82 276 80 296 C60 306 42 300 36 286 Z" fill="url(#leafDark)"/>
        <path d="M10 326 C34 316 58 324 52 344 C30 350 14 342 10 326 Z" fill="url(#leafSoft)"/>
        <path d="M62 244 C80 230 100 234 98 250 C82 256 68 254 62 244 Z" fill="url(#leafSoft)"/>
      </g>
      <g class="ipe-cluster">
        <use href="#ipe-blossom" x="56" y="138" width="60" height="60" transform="rotate(-14 86 168)"/>
        <use href="#ipe-blossom" x="88" y="162" width="68" height="68" transform="rotate(12 122 196)"/>
        <use href="#ipe-blossom" x="48" y="176" width="58" height="58" transform="rotate(-28 77 205)"/>
        <use href="#ipe-blossom" x="94" y="210" width="64" height="64" transform="rotate(24 126 242)"/>
        <use href="#ipe-blossom" x="62" y="220" width="50" height="50" transform="rotate(-8 87 245)"/>
        <use href="#ipe-bud" x="128" y="150" width="22" height="26" transform="rotate(25 139 163)"/>
      </g>
    </svg>`;

  /* Buquê delicado no canto inferior direito do card de citação ("Sobre nós") */
  const aboutBotanical = () => `
    <svg class="botanical flowers-about" viewBox="0 0 210 175" aria-hidden="true">
      <g fill="none" stroke="#3c6d40" stroke-linecap="round">
        <path d="M138 168 C134 128 136 92 146 58" stroke-width="2.6"/>
        <path d="M138 168 C110 144 82 126 48 110" stroke-width="2.3"/>
        <path d="M138 168 C158 140 174 114 186 84" stroke-width="2.2"/>
        <path d="M138 168 C124 150 108 138 92 132" stroke-width="2"/>
      </g>
      <g>
        <path d="M140 132 C158 118 176 120 174 134 C160 142 146 140 140 132 Z" fill="url(#leafDark)"/>
        <path d="M124 140 C106 132 94 138 96 150 C108 156 120 150 124 140 Z" fill="url(#leafSoft)"/>
        <path d="M148 154 C168 146 184 152 178 164 C164 168 152 162 148 154 Z" fill="url(#leafSoft)"/>
        <path d="M112 118 C116 102 128 96 134 106 C130 118 120 124 112 118 Z" fill="url(#leafDark)"/>
      </g>
      <g class="ipe-cluster">
        <use href="#ipe-blossom" x="112" y="20" width="66" height="66" transform="rotate(-8 145 53)"/>
        <use href="#ipe-blossom" x="156" y="54" width="48" height="48" transform="rotate(18 180 78)"/>
        <use href="#ipe-blossom" x="22" y="84" width="52" height="52" transform="rotate(-22 48 110)"/>
        <use href="#ipe-blossom" x="68" y="106" width="44" height="44" transform="rotate(10 90 128)"/>
        <use href="#ipe-bud" x="108" y="64" width="18" height="22" transform="rotate(-26 117 75)"/>
      </g>
    </svg>`;

  /* Folhagens verdes à esquerda na seção "Venha nos conhecer!" */
  const visitLeftFoliage = () => `
    <svg class="botanical foliage-visit-left" viewBox="0 0 210 320" aria-hidden="true">
      <g opacity="0.22" fill="none" stroke="#d8f0dd" stroke-width="1.4" stroke-linecap="round">
        <path d="M-12 220 C26 196 68 206 94 242 C60 264 18 258 -12 220 Z"/>
        <path d="M-8 222 C28 226 62 232 90 241"/>
        <path d="M-10 278 C24 252 64 260 88 294 C52 314 14 308 -10 278 Z"/>
        <path d="M-6 279 C26 282 58 286 82 293"/>
      </g>
      <g>
        <path d="M-8 148 C6 102 42 64 88 54 C84 102 48 144 -8 148 Z" fill="url(#leafDark)"/>
        <path d="M-6 146 C26 112 56 82 86 56" fill="none" stroke="#d8efe0" stroke-width="1.5" opacity="0.7" stroke-linecap="round"/>
        <path d="M-12 132 C-16 86 -2 40 24 14 C36 52 24 100 -12 132 Z" fill="#235430"/>
        <path d="M-10 126 C-2 84 10 46 23 18" fill="none" stroke="#d8efe0" stroke-width="1.3" opacity="0.6" stroke-linecap="round"/>
        <path d="M-6 160 C34 134 94 128 142 150 C104 186 44 192 -6 160 Z" fill="url(#leafSoft)"/>
        <path d="M-4 160 C44 152 94 148 138 150" fill="none" stroke="#e4f5ea" stroke-width="1.5" opacity="0.75" stroke-linecap="round"/>
        <path d="M26 156 C38 146 52 140 66 138 M56 153 C68 146 82 142 96 142 M46 159 C60 166 76 170 92 170" fill="none" stroke="#e4f5ea" stroke-width="1" opacity="0.45" stroke-linecap="round"/>
      </g>
    </svg>`;

  /* Buquê grande de ipês no canto inferior direito de "Venha nos conhecer!" */
  const visitBotanical = () => `
    <svg class="botanical flowers-visit" viewBox="0 0 240 260" aria-hidden="true">
      <g fill="none" stroke="#2f6338" stroke-linecap="round">
        <path d="M124 260 C122 195 130 144 160 88" stroke-width="4.2"/>
        <path d="M124 260 C118 200 100 150 68 114" stroke-width="3.6"/>
        <path d="M124 260 C104 214 82 184 52 164" stroke-width="3"/>
        <path d="M128 214 C150 184 168 164 188 144" stroke-width="3"/>
      </g>
      <g>
        <path d="M134 198 C166 174 202 178 200 202 C176 218 148 214 134 198 Z" fill="url(#leafDark)"/>
        <path d="M114 210 C82 194 46 202 48 224 C74 236 102 228 114 210 Z" fill="url(#leafSoft)"/>
        <path d="M138 160 C166 136 196 138 194 160 C172 174 150 172 138 160 Z" fill="url(#leafSoft)"/>
        <path d="M108 176 C84 156 58 158 58 178 C78 190 98 188 108 176 Z" fill="url(#leafDark)"/>
        <path d="M132 232 C164 218 194 224 188 246 C162 254 140 246 132 232 Z" fill="url(#leafDark)"/>
      </g>
      <g class="ipe-cluster">
        <use href="#ipe-blossom" x="34" y="42" width="76" height="76" transform="rotate(-16 72 80)"/>
        <use href="#ipe-blossom" x="118" y="64" width="80" height="80" transform="rotate(14 158 104)"/>
        <use href="#ipe-blossom" x="76" y="102" width="68" height="68" transform="rotate(-6 110 136)"/>
        <use href="#ipe-blossom" x="16" y="128" width="78" height="78" transform="rotate(-24 55 167)"/>
        <use href="#ipe-blossom" x="116" y="136" width="66" height="66" transform="rotate(20 149 169)"/>
        <use href="#ipe-bud" x="108" y="40" width="22" height="26" transform="rotate(10 119 53)"/>
        <use href="#ipe-bud" x="178" y="120" width="20" height="24" transform="rotate(34 188 132)"/>
      </g>
    </svg>`;

  const cta = (label = "Agende uma visita", variant = "full") => {
    if (variant === "plain") {
      return `<a class="button button-plain" href="${formUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }
    return `<a class="button" href="${formUrl}" target="_blank" rel="noopener noreferrer">${uiIcon("calendar")}<span>${label}</span>${uiIcon("chevron")}</a>`;
  };

  const header = () => `
    <header class="header${page === "inicio" ? " header-home" : ""}">
      <a class="brand" href="index.html" aria-label="Vilarejo do Ipê, início">
        <img src="${page === "inicio" ? "images/logo.jpeg" : "images/logo_horizontal.png"}" alt="Vilarejo do Ipê Educação Infantil" />
      </a>
      <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false">${uiIcon("menu")}</button>
      <nav>${nav.map(([id, label, url]) => `<a class="${page === id ? "active" : ""}" href="${url}">${label}</a>`).join("")}</nav>
      ${cta("Agende uma visita", "plain")}
    </header>`;

  const siteFooter = () => `
    <footer class="site-footer">
      <a class="footer-brand" href="index.html"><img src="images/logo_horizontal.png" alt="Vilarejo do Ipê Educação Infantil" /></a>
      <span class="footer-sep" aria-hidden="true"></span>
      <p class="footer-tagline"><span class="footer-dash" aria-hidden="true"></span>Mais que uma escola, uma comunidade de acolhimento.</p>
      <div class="socials">
        <a class="social-icon" data-config="instagramUrl" href="#" aria-label="Instagram">${uiIcon("instagram")}</a>
        <a class="social-icon" data-config="whatsappUrl" href="#" aria-label="WhatsApp">${uiIcon("whatsapp")}</a>
        <span class="footer-sep social-sep" aria-hidden="true"></span>
        <a class="social-location" data-config="mapsUrl" href="#" aria-label="Localização">${uiIcon("pin")}<span>Curitiba - PR</span></a>
      </div>
    </footer>`;

  const values = () => `
    <section class="values">
      <div><i>${valueIcon("leaf")}</i><strong>Natureza</strong><span>Aprender em contato com o mundo real</span></div>
      <div><i class="orange">${valueIcon("heart")}</i><strong>Afeto</strong><span>Relações que acolhem e fortalecem</span></div>
      <div><i>${valueIcon("people")}</i><strong>Parceria</strong><span>Família e escola lado a lado</span></div>
      <div><i>${valueIcon("person")}</i><strong>Indivíduo</strong><span>Crianças únicas, com múltiplas potências</span></div>
    </section>`;

  const placeholder = (kind, label) => `<div class="placeholder ${kind}"><span>Foto da escola</span><small>${label}</small></div>`;
  const cards = (items) => `<div class="cards">${items.map(([title, text, kind]) => `<article>${placeholder(kind, title)}<h3>${title}</h3><p>${text}</p></article>`).join("")}</div>`;

  const footer = () => `
    <section class="visit">
      <div>
        <h2>Venha nos conhecer!</h2>
        <p>Agende uma visita e descubra de perto o Vilarejo do Ipê.<br>Será um prazer receber sua família!</p>
      </div>
      ${cta()}
    </section>
    ${siteFooter()}`;

  const homeValues = () => `
    <section class="home-values-wrap">
      <svg class="wave-values-top" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1110 74 C1225 46 1340 16 1440 0 L1440 96 L1040 96 Z" fill="#f9ad00"/>
        <path d="M0 34 C240 62 490 66 760 56 C1030 46 1255 18 1440 42 L1440 96 L0 96 Z" fill="#f7f4ec"/>
      </svg>
      <div class="home-values-band">
        <div class="home-values">
          <div><i class="blob-1">${valueIcon("leaf")}</i><strong>Natureza</strong><span>Aprender em contato<br>com o mundo real</span></div>
          <div><i class="blob-2 orange">${valueIcon("heart")}</i><strong>Afeto</strong><span>Relações que<br>acolhem e fortalecem</span></div>
          <div><i class="blob-3">${valueIcon("people")}</i><strong>Parceria</strong><span>Família e escola<br>lado a lado</span></div>
          <div><i class="blob-4">${valueIcon("person")}</i><strong>Indivíduo</strong><span>Crianças únicas,<br>com múltiplas potências</span></div>
        </div>
        <svg class="wave-values-bottom" viewBox="0 0 1440 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 16 C320 44 680 42 1040 18 C1210 7 1345 10 1440 22 L1440 52 L0 52 Z" fill="#ffffff"/>
        </svg>
      </div>
    </section>`;

  const homeSpaces = () => `
    <section class="home-spaces">
      <div class="home-container">
        <h2>Nossos Espaços</h2>
        <p class="home-spaces-sub">Ambientes que acolhem, inspiram e educam.</p>
        <div class="home-space-grid">
          <article>
            <div class="space-photo room" role="img" aria-label="Placeholder para foto das salas de referência"></div>
            <h3>Salas de Referência</h3>
            <p>Espaços pensados no ritmo<br>da infância.</p>
          </article>
          <article>
            <div class="space-photo atelier" role="img" aria-label="Placeholder para foto do ateliê"></div>
            <h3>Ateliê</h3>
            <p>Criação, expressão e múltiplas<br>linguagens.</p>
          </article>
          <article>
            <div class="space-photo yard" role="img" aria-label="Placeholder para foto do quintal externo"></div>
            <h3>Quintal Externo</h3>
            <p>Contato com a natureza<br>todos os dias.</p>
          </article>
        </div>
      </div>
    </section>`;

  const homeFooter = () => `
    <section class="home-visit">
      <svg class="home-wave home-wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 54 C240 14 480 2 760 22 C1040 42 1260 12 1440 26 L1440 0 L0 0 Z" fill="#f7f4ec"/>
      </svg>
      ${visitLeftFoliage()}
      <div class="home-visit-inner">
        <div class="home-visit-copy">
          <h2>Venha nos conhecer!</h2>
          <p>Agende uma visita e descubra de perto o Vilarejo do Ipê.<br>Será um prazer receber sua família!</p>
          ${visitFlourishSvg()}
        </div>
        <div class="home-visit-cta">
          ${cta()}
        </div>
        <div class="home-script">
          <p>Infâncias<br>que florescem ${handHeart("script-heart-sm")}</p>
          ${handUnderline("script-underline-sm")}
        </div>
      </div>
      <svg class="home-wave home-wave-bottom" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 44 C260 72 520 76 800 54 C1090 32 1280 8 1440 0 L1440 130 L0 130 Z" fill="#ee9200"/>
        <path d="M0 98 C160 56 320 62 500 94 C710 130 980 120 1200 100 C1310 90 1390 80 1440 72 L1440 130 L0 130 Z" fill="#ffffff"/>
      </svg>
      ${visitBotanical()}
    </section>
    ${siteFooter()}`;

  const homeMain = () => `
    <main class="home">
      ${svgDefs()}
      <div class="home-top-stage">
        <section class="home-hero">
          <div class="home-hero-copy">
            <h1>Um lugar de<br><em>infância, tempo<br>e natureza</em></h1>
            <p>Educação infantil com afeto, escuta e respeito, onde cada criança pode ser quem é e descobrir o mundo ao seu jeito.</p>
            ${cta()}
          </div>
          <div class="home-hero-image">
            <div class="hero-yellow-blob" aria-hidden="true"></div>
            <div class="hero-backdrop" aria-hidden="true"></div>
            <img class="hero-subject" src="images/Menina com Flores de Ipê Amarelo.png" alt="Menina sorrindo segurando flores de ipê amarelo" />
            <div class="hero-left-fade" aria-hidden="true"></div>
            ${sunRaysSvg()}
            <div class="hero-note">
              <p>Grandes<br>descobertas<br>começam na<br>infância ${handHeart("hero-heart")}</p>
              ${handUnderline("hero-underline")}
            </div>
          </div>
        </section>
        ${leftHeroBotanical()}
        ${homeValues()}
      </div>
      <section class="home-about">
        <div class="home-container home-about-grid">
          <div class="home-about-copy">
            <h2>Sobre nós</h2>
            <p><strong>O Vilarejo do Ipê</strong> é uma escola de educação infantil criada para ser uma extensão do cuidado, do afeto e do respeito que cada criança vivencia em sua casa. Nascemos do desejo de construir uma comunidade escolar próxima, acolhedora e verdadeiramente comprometida com as singularidades das infâncias.</p>
            <a class="outline-link" href="sobre-nos.html"><span>Conheça nossa história</span>${uiIcon("chevron")}</a>
          </div>
          <aside class="home-quote">
            <span class="quote-mark" aria-hidden="true">“</span>
            <p>Acreditamos em uma educação de escuta sensível, onde a infância não é apressada, mas vivida em sua plenitude.</p>
            <i class="quote-bar" aria-hidden="true"></i>
            ${aboutBotanical()}
          </aside>
        </div>
      </section>
      ${homeSpaces()}
      ${homeFooter()}
    </main>`;

  const principles = page === "proposta"
    ? `<section class="principles">${[
        ["◈", "Protagonismo", "A criança no centro do processo."],
        ["☼", "Múltiplas linguagens", "Explorar, expressar e inventar o mundo."],
        ["♧", "Participação", "Aprender com e nos encontros."],
        ["⌁", "Natureza", "O ambiente como educador."],
        ["◷", "Tempo", "Respeito ao ritmo da infância."]
      ].map((x) => `<div><i>${x[0]}</i><strong>${x[1]}</strong><span>${x[2]}</span></div>`).join("")}</section>`
    : "";

  const special = page === "espacos"
    ? cards([
        ["Salas de Referência", "Ambientes acolhedores, organizados no ritmo da infância.", "room"],
        ["Ateliê", "Um laboratório vivo de criação e expressão.", "atelier"],
        ["Quintal Externo", "Interação com a natureza, movimento livre e exploração.", "yard"],
        ["Espaços de Brincar e Explorar", "Cantinhos pensados para a imaginação.", "play"],
        ["Áreas de Convivência", "Lugares que favorecem encontros afetuosos.", "path"]
      ])
    : page === "proposta"
      ? cards([
          ["Exploração e criação", "Arte, ateliê e diferentes materiais para expressar ideias.", "atelier"],
          ["Contato com a natureza", "Vivências ao ar livre que estimulam a investigação.", "yard"],
          ["Brincar com intenção", "O jogo livre como fonte de descobertas.", "play"],
          ["Escuta sensível", "Educadores que acolhem e ampliam hipóteses infantis.", "room"]
        ])
      : cards([
          ["Salas de Referência", "Espaços pensados no ritmo da infância.", "room"],
          ["Ateliê", "Criação, expressão e múltiplas linguagens.", "atelier"],
          ["Quintal Externo", "Contato com a natureza todos os dias.", "yard"]
        ]);

  const main = `
    <main>
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">${d.eyebrow}</span>
          <h1>${d.title}</h1>
          <p>${d.intro}</p>
          ${cta()}
        </div>
        <div class="hero-photo ${page}">
          <img src="images/${d.photo}" alt="Criança sorrindo" />
          <div class="scribble">${d.note}${handHeart("hero-heart")}</div>
        </div>
      </section>
      <section class="intro">
        <div>
          <h2>${d.section}</h2>
          <p>${d.text.replace(/\n/g, "<br><br>")}</p>
        </div>
        <aside><span>“</span>${d.quote}</aside>
      </section>
      ${principles}
      ${values()}
      <section class="gallery">
        <h2>${page === "proposta" ? "Como a aprendizagem acontece?" : page === "espacos" ? "" : "Nossos valores"}</h2>
        ${special}
      </section>
      ${footer()}
    </main>`;

  document.querySelector("#site").innerHTML = header() + (page === "inicio" ? homeMain() : main);

  document.querySelector(".menu-toggle").addEventListener("click", (e) => {
    const h = document.querySelector(".header");
    h.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", h.classList.contains("open"));
  });

  document.querySelectorAll("[data-config]").forEach((link) => {
    const url = config[link.dataset.config];
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.classList.add("disabled");
    }
  });
})();
