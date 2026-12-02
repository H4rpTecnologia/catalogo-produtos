// Ilustrações SVG dos temas (sem arquivos externos).
// Cada símbolo é desenhado numa caixa de 100 x 100 centrada em (0, 0).
(function () {
  "use strict";

  // ---------- Ajudantes ----------
  const g = (x, y, s, c, r) => `<g transform="translate(${x} ${y}) rotate(${r || 0}) scale(${s})">${c}</g>`;
  const circ = (x, y, r, c, e) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${e || ""}/>`;
  const elip = (x, y, a, b, c, e) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${e || ""}/>`;
  const ret = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 0}" fill="${c}"/>`;
  const cam = (d, c, e) => `<path d="${d}" fill="${c}" ${e || ""}/>`;
  const tra = (d, c, w, e) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e || ""}/>`;
  const giro = (n, fn) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})">${fn(i)}</g>`).join("");
  const lista = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  // Pseudoaleatório fixo: o cenário sai igual em toda visita.
  const acaso = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const morro = (y, amp, fase, c) => {
    let d = "M0 300";
    for (let x = 0; x <= 1440; x += 40) d += ` L${x} ${(y + Math.sin(x / 190 + fase) * amp + Math.sin(x / 83 + fase * 2) * amp * .3).toFixed(1)}`;
    return cam(d + " L1440 300Z", c);
  };
  const fio = (x, y, c) => tra(`M${x} -10V${y}`, c, 2);

  // ---------- Símbolos ----------
  const S = {
    estrela: (c = "#f6c945") => cam("M0 -48 L13 -16 47 -15 20 7 30 41 0 21 -30 41 -20 7 -47 -15 -13 -16Z", c, `stroke="${c}" stroke-width="5" stroke-linejoin="round"`),
    brilho: (c = "#fff3c4") => cam("M0 -46 Q5 -5 46 0 Q5 5 0 46 Q-5 5 -46 0 Q-5 -5 0 -46Z", c),
    ponto: (c = "#fff") => circ(0, 0, 30, c),
    floco: (c = "#fff") => giro(6, () => tra("M0 0V-46M0 -30L-12 -41M0 -30L12 -41M0 -16L-9 -24M0 -16L9 -24", c, 5)),
    coracao: (c = "#e0305e") => cam("M0 42 C-62 2 -46 -42 -20 -40 C-8 -39 0 -28 0 -22 C0 -28 8 -39 20 -40 C46 -42 62 2 0 42Z", c) + elip(-22, -20, 8, 6, "#fff", 'opacity=".45" transform="rotate(-35 -22 -20)"'),
    folhinha: (c = "#3f8f4f") => cam("M0 46 C-34 18 -26 -26 0 -46 C26 -26 34 18 0 46Z", c) + tra("M0 44V-28", "#0003", 4),
    laco: (c = "#c8202f") => cam("M0 0 C-18 -32 -52 -30 -46 0 C-52 26 -18 24 0 0Z M0 0 C18 -32 52 -30 46 0 C52 26 18 24 0 0Z", c) + cam("M-4 4 L-24 44 -8 38 0 14 8 38 24 44 4 4Z", c) + cam("M-4 4 L-24 44 -8 38 0 14 8 38 24 44 4 4Z", "#0002") + circ(0, 0, 10, c) + circ(0, 0, 10, "#0002"),
    bola: (c = "#c8202f") => ret(-9, -46, 18, 14, "#e2b64a", 3) + circ(0, 6, 38, c) + elip(-14, -8, 8, 13, "#fff", 'opacity=".5" transform="rotate(30 -14 -8)"') + tra("M-36 10Q0 28 36 10", "#fff6", 4),
    sino: () => cam("M0 -42 C30 -42 22 10 42 30 H-42 C-22 10 -30 -42 0 -42Z", "#e9b93b") + ret(-46, 26, 92, 10, "#c9952a", 5) + circ(0, 42, 9, "#a9761d") + elip(-12, -14, 5, 18, "#fff", 'opacity=".45"'),
    azevinho: () => [-1, 1].map(k => `<g transform="scale(${k} 1)">${cam("M0 8 C10 -20 22 -8 28 -24 C34 -12 46 -18 46 -6 C40 2 44 12 32 12 C26 22 12 16 0 8Z", "#2c8a4b")}${tra("M2 6L38 -8", "#1d6435", 3)}</g>`).join("") + circ(-9, 12, 10, "#d62839") + circ(9, 12, 10, "#c01f30") + circ(0, 26, 10, "#e63946"),
    bengala: () => tra("M-10 46V-14 A20 20 0 0 1 30 -14V-6", "#fff", 16) + tra("M-10 46V-14 A20 20 0 0 1 30 -14V-6", "#d62839", 16, 'stroke-dasharray="10 14" style="stroke-linecap:butt"'),
    presente: (c = "#c8202f", f = "#f6d470") => ret(-40, -8, 80, 58, c, 4) + ret(-46, -22, 92, 20, c, 4) + ret(-46, -4, 92, 5, "#0002") + ret(-9, -22, 18, 72, f) + g(0, -28, .5, S.laco(f)),
    pinheiro: (c = "#1f7a4a", neve) => ret(-8, 34, 16, 16, "#6b4226") + cam("M0 -2 L42 38 H-42Z", c) + cam("M0 -26 L34 16 H-34Z", c) + cam("M0 -48 L26 -8 H-26Z", c) + cam("M0 -48L26 -8H0ZM0 -26L34 16H0ZM0 -2L42 38H0Z", "#0002") + (neve ? cam("M0 -48L14 -27Q6 -20 0 -27Q-6 -20 -14 -27ZM-34 16L-22 2Q-14 12 -8 4Q0 14 8 4Q14 12 22 2L34 16Q0 6 -34 16Z", "#fff") : ""),
    arvoreNatal: () => S.pinheiro("#1e7d4b") + tra("M-18 -14Q4 -4 20 -16M-28 10Q4 22 28 8M-36 32Q4 42 36 30", "#f6d470", 2.5) + [[-10, -16, "#e63946"], [10, -22, "#4cc9f0"], [-16, 8, "#f6c945"], [6, 2, "#e63946"], [20, 10, "#c77dff"], [-24, 28, "#4cc9f0"], [0, 26, "#e63946"], [22, 30, "#f6c945"]].map(p => circ(p[0], p[1], 4, p[2])).join("") + g(0, -50, .2, S.estrela()),
    boneco: () => circ(0, 26, 25, "#fff") + circ(0, -8, 18, "#fff") + ret(-18, -28, 36, 6, "#26324a", 2) + ret(-12, -48, 24, 22, "#26324a", 2) + ret(-12, -33, 24, 5, "#d62839") + circ(-6, -11, 2.4, "#222") + circ(6, -11, 2.4, "#222") + cam("M0 -7L16 -3L0 -1Z", "#f08a24") + cam("M-17 5Q0 14 17 5V12Q0 20 -17 12Z", "#d62839") + ret(8, 9, 8, 20, "#d62839", 2) + circ(0, 26, 2.5, "#222") + circ(0, 36, 2.5, "#222") + tra("M-22 20L-44 4M22 20L44 4", "#6b4226", 3),
    meia: (c = "#c8202f") => cam("M-20 -34H16V10Q42 16 42 32Q42 44 24 44H0Q-20 44 -20 22Z", c) + ret(-26, -46, 48, 18, "#fff", 8),
    vela: (c = "#fff6e3") => ret(-13, -12, 26, 62, c, 4) + ret(2, -12, 11, 62, "#0001", 4) + tra("M0 -12V-20", "#333", 3) + circ(0, -30, 20, "#ffd86b", 'opacity=".25"') + cam("M0 -48 C14 -32 10 -18 0 -18 C-10 -18 -14 -32 0 -48Z", "#ffb938") + cam("M0 -36 C6 -28 5 -20 0 -20 C-5 -20 -6 -28 0 -36Z", "#fff3b8"),
    ovo: (c = "#f4a6c0", f = "#fff") => cam("M0 -46 C26 -46 36 -2 36 14 C36 36 20 46 0 46 C-20 46 -36 36 -36 14 C-36 -2 -26 -46 0 -46Z", c) + tra("M-31 -6L-20 -14 -10 -4 0 -14 10 -4 20 -14 31 -6", f, 5) + tra("M-34 22Q0 34 34 22", f, 5) + [-22, -7, 8, 23].map(x => circ(x, 9, 4, f)).join("") + elip(-12, -28, 5, 9, "#fff", 'opacity=".5" transform="rotate(20 -12 -28)"'),
    coelho: (c = "#fff") => elip(-13, -30, 8, 22, c, 'transform="rotate(-8 -13 -30)"') + elip(13, -30, 8, 22, c, 'transform="rotate(8 13 -30)"') + elip(-13, -30, 4, 15, "#f7b6cb", 'transform="rotate(-8 -13 -30)"') + elip(13, -30, 4, 15, "#f7b6cb", 'transform="rotate(8 13 -30)"') + elip(0, 30, 27, 22, c) + circ(0, 0, 22, c) + circ(-8, -3, 3, "#4a2c5e") + circ(8, -3, 3, "#4a2c5e") + circ(-14, 5, 4.5, "#f7b6cb") + circ(14, 5, 4.5, "#f7b6cb") + cam("M-4 3H4L0 7Z", "#e86f97") + elip(-14, 48, 11, 5, "#f3e6ee") + elip(14, 48, 11, 5, "#f3e6ee") + elip(0, 32, 14, 14, "#f9eef3"),
    pintinho: () => circ(0, 18, 28, "#ffd84d") + circ(0, -16, 19, "#ffe06b") + circ(-7, -19, 2.8, "#333") + circ(7, -19, 2.8, "#333") + cam("M-6 -13H6L0 -5Z", "#f08a24") + elip(-25, 16, 7, 14, "#f7c531", 'transform="rotate(25 -25 16)"') + elip(25, 16, 7, 14, "#f7c531", 'transform="rotate(-25 25 16)"') + tra("M-9 46V50M9 46V50", "#f08a24", 4),
    cesta: () => tra("M-38 8 C-38 -56 38 -56 38 8", "#a8703a", 6) + g(-18, -2, .42, S.ovo("#f4a6c0"), -14) + g(18, -2, .42, S.ovo("#93d3c0"), 14) + g(0, -8, .46, S.ovo("#f5d77a")) + cam("M-46 8H46L36 50H-36Z", "#c48a4e") + tra("M-43 22H43M-40 36H40", "#9c6731", 3) + tra("M-24 10L-18 48M0 10V48M24 10L18 48", "#9c6731", 3),
    margarida: (c = "#fff", m = "#f6c945") => giro(8, () => elip(0, -27, 12, 20, c)) + circ(0, 0, 14, m),
    rosa: (c = "#d81e5b") => circ(0, 0, 40, c) + giro(5, () => elip(0, -26, 22, 18, c)) + giro(5, () => tra("M-18 -30Q0 -44 18 -30", "#0002", 4)) + tra("M-4 0 A6 6 0 1 1 6 6 A14 14 0 1 1 -14 -2 A20 20 0 0 1 20 -10 A24 24 0 0 1 10 24", "#0003", 4),
    flor: (c = "#ff8fb1", m = "#ffe08a") => giro(5, () => elip(0, -25, 18, 22, c)) + giro(5, () => tra("M0 -10V-22", "#fff8", 3)) + circ(0, 0, 11, m),
    tulipa: (c = "#e4577e") => tra("M0 0V50", "#3f8f4f", 5) + cam("M0 46 C-30 40 -30 8 -26 4 C-14 14 -4 30 0 46Z", "#57a866") + cam("M0 50 C30 44 30 18 26 12 C14 20 4 34 0 50Z", "#3f8f4f") + cam("M-24 -42 L-10 -26 L0 -46 L10 -26 L24 -42 C30 -4 16 8 0 8 C-16 8 -30 -4 -24 -42Z", c) + cam("M0 -46L10 -26L24 -42C30 -4 16 8 0 8Z", "#0001"),
    girassol: () => giro(14, () => elip(0, -32, 8, 16, "#f9b934")) + circ(0, 0, 22, "#6b3f1d") + circ(0, 0, 14, "#83512a"),
    borboleta: (c = "#8a6fd1") => [-1, 1].map(k => `<g transform="scale(${k} 1)">${cam("M2 -4 C20 -46 52 -38 44 -10 C40 4 20 6 2 2Z", c)}${cam("M2 2 C24 4 40 14 32 32 C24 44 8 28 2 8Z", c)}${circ(30, -18, 7, "#fff9")}${circ(22, 22, 5, "#fff9")}</g>`).join("") + elip(0, 2, 4, 20, "#3a2b4d") + tra("M-1 -16Q-8 -30 -14 -32M1 -16Q8 -30 14 -32", "#3a2b4d", 2.5),
    passaro: (c = "#4d9de0") => elip(0, 6, 30, 22, c) + circ(22, -14, 17, c) + circ(27, -18, 3, "#222") + cam("M37 -16L50 -10L37 -6Z", "#f6a821") + cam("M-26 4L-50 -8L-46 18Z", c) + cam("M-14 2Q4 -10 14 4Q4 24 -10 18Z", "#0002"),
    cruz: (c = "#c9a24a") => ret(-8, -46, 16, 92, c, 3) + ret(-32, -22, 64, 16, c, 3) + circ(0, -14, 11, "#fff4d0") + circ(0, -14, 5, c),
    pomba: () => cam("M-44 -6 C-30 -10 -22 0 -10 0 C-12 -26 -30 -38 -20 -46 C6 -40 16 -22 16 -6 C22 -20 40 -22 46 -8 L36 -4 C34 22 10 30 -10 22 C-22 30 -34 28 -46 34 C-40 22 -40 8 -44 -6Z", "#fff", 'stroke="#d8c9a6" stroke-width="2"') + circ(34, -9, 2.4, "#46202a") + tra("M44 -6Q50 6 42 16", "#6f9a4f", 3) + elip(46, 8, 5, 3, "#6f9a4f") + elip(41, 14, 5, 3, "#6f9a4f") + tra("M-14 4Q0 16 14 10", "#d8c9a6", 2.5),
    vitral: () => circ(0, 0, 48, "#8a6a22") + circ(0, 0, 44, "#2b1b3f") + giro(8, i => cam("M0 -9 L12 -28 A16 16 0 0 0 -12 -28Z", ["#c8324f", "#2f6fc1", "#e8b83a", "#3c9a68"][i % 4])) + giro(8, i => `<g transform="rotate(22.5)">${circ(0, -37, 5, ["#e8b83a", "#c8324f", "#3c9a68", "#2f6fc1"][i % 4])}</g>`) + circ(0, 0, 8, "#f6dc8a"),
    janela: () => cam("M-30 50V-10 C-30 -34 -12 -44 0 -50 C12 -44 30 -34 30 -10V50Z", "#8a6a22") + cam("M-25 46V-9 C-25 -30 -10 -38 0 -43 C10 -38 25 -30 25 -9V46Z", "#2b1b3f") + cam("M-22 43V14L-2 14V43Z", "#2f6fc1") + cam("M2 43V14L22 14V43Z", "#c8324f") + cam("M-22 11V-9L-2 -9V11Z", "#e8b83a") + cam("M2 11V-9H22V11Z", "#3c9a68") + cam("M-22 -12Q-20 -28 -2 -38V-12Z", "#c8324f") + cam("M22 -12Q20 -28 2 -38V-12Z", "#2f6fc1") + circ(0, -10, 10, "#f6dc8a"),
    igreja: (c = "#fbf3e2") => ret(-48, 4, 96, 46, c) + cam("M-54 6L0 -20L54 6Z", "#7b2338") + ret(-15, -30, 30, 80, c) + cam("M-19 -28L0 -62L19 -28Z", "#7b2338") + ret(-1.5, -82, 3, 22, "#c9a24a") + ret(-7, -76, 14, 3, "#c9a24a") + cam("M-9 50V30A9 9 0 0 1 9 30V50Z", "#6b4226") + circ(0, -8, 8, "#e8b83a") + circ(0, -8, 5, "#2f6fc1") + [-35, 35].map(x => cam(`M${x - 6} 38V22A6 6 0 0 1 ${x + 6} 22V38Z`, "#e8b83a")).join(""),
    lirio: () => tra("M0 6V50", "#4f8a4f", 4) + [-38, 0, 38].map(r => `<g transform="rotate(${r} 0 10)">${cam("M0 12 C-16 -8 -10 -34 0 -48 C10 -34 16 -8 0 12Z", "#fffdf5", 'stroke="#e4d6b4" stroke-width="2"')}</g>`).join("") + tra("M0 8L-5 -16M0 8V-20M0 8L5 -16", "#e8b83a", 2.5) + cam("M0 46C-26 40 -32 22 -34 14C-16 18 -4 30 0 46Z", "#5f9d5b"),
    bandeirinha: (c = "#e63946") => cam("M-34 -42H34V44L0 18L-34 44Z", c) + ret(-34, -42, 68, 9, "#fff6"),
    balaoJunino: (c = "#e63946", f = "#f6c945") => cam("M0 -48 L38 -8 L0 32 L-38 -8Z", c) + cam("M0 -48L14 -8L0 32L-14 -8Z", f) + cam("M-12 22H12L8 34H-8Z", "#6b4226") + circ(0, 40, 9, "#ffb938") + circ(0, 40, 4, "#fff3b8") + tra("M-38 -8V8M38 -8V8", f, 3),
    fogueira: () => circ(0, 4, 46, "#ff9f1c", 'opacity=".18"') + cam("M0 -46 C10 -24 34 -10 28 18 C26 34 12 40 0 40 C-12 40 -28 34 -28 16 C-28 -2 -14 -8 -12 -24 C-4 -18 2 -30 0 -46Z", "#f4511e") + cam("M2 -22 C8 -8 22 2 18 20 C16 32 8 36 0 36 C-10 36 -18 28 -18 18 C-18 6 -6 2 2 -22Z", "#ff9f1c") + cam("M0 0C6 10 10 14 8 24C6 32 -6 32 -8 24C-10 16 -2 12 0 0Z", "#ffe27a") + g(0, 42, 1, ret(-42, -5, 84, 10, "#7a4a24", 5), 14) + g(0, 42, 1, ret(-42, -5, 84, 10, "#8f5a2e", 5), -14),
    milho: () => cam("M0 -46 C18 -40 20 10 10 36 H-10 C-20 10 -18 -40 0 -46Z", "#f9c932") + lista(6, i => lista(3, j => circ(-8 + j * 8, -28 + i * 11, 3, "#e0a51c"))) + cam("M0 50 C-30 40 -34 4 -26 -14 C-14 4 -6 26 0 50Z", "#6aa84f") + cam("M0 50 C30 40 34 4 26 -14 C14 4 6 26 0 50Z", "#4f8f3a"),
    chapeu: () => elip(0, 20, 48, 14, "#d9a441") + cam("M-26 18 C-26 -34 26 -34 26 18Z", "#e8bb5c") + cam("M-27 8H27L28 20H-28Z", "#c8202f") + tra("M-18 -8L18 -14M-22 -2L20 -4", "#c08d33", 2),
    barraca: (c = "#e63946") => ret(-42, -10, 6, 60, "#7a4a24") + ret(36, -10, 6, 60, "#7a4a24") + ret(-46, 18, 92, 32, "#a8703a", 2) + tra("M-46 30H46M-46 42H46", "#8a5828", 2) + cam("M-34 -46H34L50 -14H-50Z", c) + [-1, 1].map(k => cam(`M${k * 11.5} -46L${k * 17} -14H${k * 33}L${k * 23} -46Z`, "#fff")).join("") + lista(5, i => circ(-40 + i * 20, -14, 10, i % 2 ? "#fff" : c)),
    envelope: () => ret(-44, -28, 88, 60, "#fff0f3", 5) + tra("M-42 -26L0 8L42 -26", "#e5a4b4", 4) + g(0, 10, .34, S.coracao("#d81e5b")),
    urso: (c = "#b5793f") => circ(-22, -34, 12, c) + circ(22, -34, 12, c) + circ(-22, -34, 6, "#e5b98a") + circ(22, -34, 6, "#e5b98a") + elip(0, 26, 28, 24, c) + circ(0, -14, 28, c) + elip(0, -5, 14, 11, "#e5b98a") + circ(-10, -19, 3, "#2b1a0d") + circ(10, -19, 3, "#2b1a0d") + elip(0, -9, 5, 3.5, "#2b1a0d") + tra("M0 -6V-1M-5 1Q0 4 5 1", "#2b1a0d", 2) + elip(-24, 44, 12, 8, c) + elip(24, 44, 12, 8, c) + g(0, 24, .36, S.coracao("#e0305e")),
    mascara: (c = "#7b2cbf") => tra("M30 -14Q46 -34 40 -50M34 -10Q54 -22 52 -44", "#f72585", 7) + tra("M-30 -14Q-46 -34 -40 -50M-34 -10Q-54 -22 -52 -44", "#06d6a0", 7) + g(0, -26, .5, S.folhinha("#ffbe0b")) + cam("M-46 -14 C-30 -24 -14 -20 0 -10 C14 -20 30 -24 46 -14 C48 18 22 30 0 8 C-22 30 -48 18 -46 -14Z", c) + elip(-21, 0, 11, 7, "#fff") + elip(21, 0, 11, 7, "#fff") + [-40, -30, -18, 18, 30, 40].map(x => circ(x, -14, 3, "#ffd60a")).join("") + circ(0, -8, 5, "#ffd60a"),
    confete: (c = "#f72585") => ret(-18, -30, 36, 60, c, 6),
    serpentina: (c = "#06d6a0") => tra("M-6 -48 C30 -40 30 -26 -6 -22 C-34 -18 -30 -4 4 0 C36 4 30 20 0 24 C-26 28 -20 42 6 48", c, 9),
    tambor: () => elip(0, -22, 40, 13, "#fff1d6") + cam("M-40 -22V28 A40 13 0 0 0 40 28V-22 A40 13 0 0 1 -40 -22Z", "#e63946") + tra("M-38 -14L-20 36L0 -8L20 36L38 -14", "#ffd60a", 4) + tra("M-40 -22A40 13 0 0 0 40 -22", "#ffd60a", 5) + tra("M-30 -46L-6 -24M30 -46L6 -24", "#8a5828", 5),
    fogos: (c = "#ffd166", d = "#ef476f") => giro(12, i => tra("M0 -16V-38", i % 2 ? c : d, 4) + circ(0, -45, 3, i % 2 ? d : c)) + giro(8, () => tra("M0 -7V-13", "#fff", 3)),
    taca: () => tra("M0 16V42M-18 46H18", "#e8e2cc", 4) + cam("M-16 -40H16 L12 2 C10 14 -10 14 -12 2Z", "#fff5") + cam("M-14.5 -24H14.5L12 2C10 14 -10 14 -12 2Z", "#f3c650") + [[-4, -8], [5, -14], [0, 0], [3, -30], [-5, -34]].map(p => circ(p[0], p[1], 2.4, "#fff")).join(""),
    champanhe: () => cam("M-8 -46H8V-22C22 -12 20 0 20 10V46Q20 50 14 50H-14Q-20 50 -20 46V10C-20 0 -22 -12 -8 -22Z", "#1f5a3d") + cam("M-9 -48H9V-24L-9 -24Z", "#e2b64a") + ret(-20, 6, 40, 28, "#f4e3b2") + g(0, 20, .2, S.estrela("#c9952a")),
    relogio: (n) => circ(0, 0, 48, "#d9b24c") + circ(0, 0, 45, "#0d1430") + circ(0, 0, 42, "none", 'stroke="#d9b24c" stroke-width=".8"') + giro(60, i => tra(i % 5 ? "M0 -40V-38.5" : "M0 -40V-36", "#e9cf86", i % 5 ? .5 : 1.4)) + (n ? ["XII", "III", "VI", "IX"].map((t, i) => `<text x="${[0, 30, 0, -30][i]}" y="${[-26, 3, 33, 3][i]}" font-size="9" text-anchor="middle" fill="#f4dfa4" font-family="Limelight, serif">${t}</text>`).join("") : "") + tra("M0 4V-20", "#f4dfa4", 3) + tra("M0 5L-4 -32", "#fff6da", 1.8) + circ(0, 0, 3, "#f4dfa4"),
    gravata: (c = "#1d4e89") => cam("M-14 -46H14L9 -26H-9Z", c) + cam("M-9 -26H9L20 28L0 48L-20 28Z", c) + cam("M-11 -14L12 -4L14 8L-13 -4ZM-16 12L16 26L14 34L-19 22Z", "#f0c36b"),
    bigode: (c = "#3a2618") => cam("M0 -8 C10 -22 30 -18 34 -2 C38 8 46 4 50 -4 C50 20 20 26 0 8 C-20 26 -50 20 -50 -4 C-46 4 -38 8 -34 -2 C-30 -18 -10 -22 0 -8Z", c),
    cartola: () => elip(0, 24, 48, 11, "#2c3e50") + cam("M-28 22L-24 -30Q0 -38 24 -30L28 22Z", "#34495e") + cam("M-27 8Q0 16 27 8L28 22Q0 30 -28 22Z", "#b4532a"),
    trofeu: () => tra("M-26 -34H-42Q-44 -4 -18 -2M26 -34H42Q44 -4 18 -2", "#d9a520", 6) + cam("M-28 -44H28C28 0 14 12 0 14C-14 12 -28 0 -28 -44Z", "#f0bd3a") + ret(-5, 12, 10, 18, "#d9a520") + ret(-22, 28, 44, 10, "#d9a520", 3) + ret(-28, 38, 56, 12, "#5c3a21", 3) + g(0, -20, .3, S.estrela("#fff6da")),
    caneca: (c = "#b4532a") => tra("M22 -8H36Q44 -8 44 4Q44 18 28 20", c, 8) + ret(-32, -22, 58, 68, c, 8) + tra("M-14 -30Q-20 -38 -12 -46M4 -30Q-2 -38 6 -46", "#fff9", 4) + g(-3, 12, .4, S.bigode("#fff3dc")),
    ferramenta: () => g(0, 0, 1, ret(-6, -20, 12, 68, "#b4532a", 5) + cam("M-30 -46H22Q34 -44 38 -30L22 -24H-30Z", "#8296a5"), 25),
    balao: (c = "#ef476f") => tra("M0 34Q8 40 0 50", "#8888", 2) + elip(0, -10, 30, 38, c) + cam("M-6 34H6L0 26Z", c) + elip(-11, -24, 6, 11, "#fff", 'opacity=".55" transform="rotate(22 -11 -24)"'),
    bloco: (c = "#118ab2", t = "A") => ret(-40, -40, 80, 80, c, 10) + ret(-30, -30, 60, 60, "#fff", 8) + `<text y="18" font-size="52" text-anchor="middle" fill="${c}" font-family="Chewy, sans-serif">${t}</text>`,
    pipa: () => cam("M0 -48L32 -10L0 30L-32 -10Z", "#ef476f") + cam("M0 -48L32 -10H0Z", "#ffd166") + cam("M0 30L-32 -10H0Z", "#06d6a0") + tra("M0 30Q14 38 2 50", "#118ab2", 3),
    foguete: () => cam("M-16 18L-34 40V14L-16 -4ZM16 18L34 40V14L16 -4Z", "#ef476f") + cam("M0 -50C24 -30 22 8 16 28H-16C-22 8 -24 -30 0 -50Z", "#f4f7fb") + cam("M0 -50C12 -40 16 -32 18 -22H-18C-16 -32 -12 -40 0 -50Z", "#ef476f") + circ(0, -8, 10, "#118ab2") + circ(0, -8, 6, "#8fe0f7") + cam("M-10 28H10L0 50Z", "#ffb938"),
    catavento: () => ret(-3, 0, 6, 50, "#a8703a", 3) + g(0, -8, .85, giro(4, i => cam("M0 0L0 -44Q30 -40 30 -22Z", ["#ef476f", "#ffd166", "#06d6a0", "#118ab2"][i])) + circ(0, 0, 6, "#fff")),
    locomotiva: () => ret(-50, 43, 100, 3, "#8a5828") + ret(-44, -34, 38, 60, "#118ab2", 5) + ret(-50, -42, 50, 10, "#ef476f", 5) + ret(-37, -24, 24, 22, "#d8f4ff", 4) + ret(-8, -8, 46, 34, "#06a77d", 12) + ret(16, -30, 12, 24, "#073b4c") + ret(12, -36, 20, 8, "#073b4c", 3) + ret(-48, 24, 90, 8, "#073b4c", 3) + cam("M40 24L50 40H36Z", "#ef476f") + circ(36, 8, 6, "#ffd166") + circ(-28, 33, 11, "#ffd166") + circ(-28, 33, 5, "#ef476f") + circ(2, 35, 9, "#ffd166") + circ(2, 35, 4, "#ef476f") + circ(26, 35, 9, "#ffd166") + circ(26, 35, 4, "#ef476f") + circ(26, -44, 6, "#fff", 'opacity=".8"') + circ(36, -50, 4, "#fff", 'opacity=".6"'),
    abobora: (f = "#ffd84d") => cam("M-4 -28Q-2 -46 12 -46L8 -28Z", "#4f7a2c") + elip(-24, 10, 24, 34, "#e8701a") + elip(24, 10, 24, 34, "#e8701a") + elip(0, 10, 26, 37, "#f58a2b") + (f ? cam("M-26 -2L-10 2L-22 12ZM26 -2L10 2L22 12ZM0 10L5 18H-5Z", f) + cam("M-30 22Q0 46 30 22L20 28L14 24L6 32L0 27L-6 32L-14 24L-20 28Z", f) : ""),
    morcego: (c = "#1a1026") => cam("M0 -8 L-6 -20 L-10 -8 C-20 -24 -40 -22 -50 -8 C-38 -8 -34 2 -32 10 C-24 4 -16 8 -10 20 L0 26 L10 20 C16 8 24 4 32 10 C34 2 38 -8 50 -8 C40 -22 20 -24 10 -8 L6 -20Z", c) + circ(-4, -3, 2, "#ffcf33") + circ(4, -3, 2, "#ffcf33"),
    fantasma: () => cam("M-32 46V-8 C-32 -60 32 -60 32 -8V46L20 36L10 48L0 36L-10 48L-20 36Z", "#f4f1ff") + elip(-11, -10, 5, 8, "#2a1840") + elip(11, -10, 5, 8, "#2a1840") + elip(0, 10, 6, 8, "#2a1840") + circ(-20, 4, 5, "#f2b8d6") + circ(20, 4, 5, "#f2b8d6"),
    lua: (c = "#ffe9a8") => circ(0, 0, 46, c) + circ(-14, -12, 9, "#0001") + circ(16, 10, 12, "#0001") + circ(-8, 24, 6, "#0001"),
    aranha: () => giro(1, () => tra("M-12 -4Q-30 -22 -42 -8M-12 2Q-34 -4 -44 12M-12 8Q-30 10 -36 28M12 -4Q30 -22 42 -8M12 2Q34 -4 44 12M12 8Q30 10 36 28", "#1a1026", 4)) + circ(0, -12, 12, "#1a1026") + elip(0, 14, 18, 20, "#1a1026") + circ(-4, -14, 3, "#ff5d3a") + circ(4, -14, 3, "#ff5d3a") + cam("M-6 8H6L0 16L6 24H-6L0 16Z", "#ff5d3a"),
    tumulo: () => cam("M-30 50V-12 C-30 -52 30 -52 30 -12V50Z", "#6c6880") + cam("M8 50V-40C26 -34 30 -24 30 -12V50Z", "#0002") + ret(-4, -24, 8, 34, "#494560", 2) + ret(-14, -16, 28, 8, "#494560", 2) + tra("M-38 50Q-34 38 -30 50M30 50Q34 36 40 50", "#3f6b3a", 4),
    casarao: () => ret(-32, -10, 64, 60, "#1a1026") + cam("M-42 -8L0 -40L42 -8Z", "#120a1c") + ret(22, -40, 22, 90, "#1a1026") + cam("M16 -38L33 -70L50 -38Z", "#120a1c") + [[-22, 2], [-2, 2], [28, -28], [28, 4]].map(p => ret(p[0], p[1], 10, 14, "#ffb938", 5)).join("") + cam("M-12 50V30A9 9 0 0 1 6 30V50Z", "#ffb938"),
    raio: (c = "#ffd60a") => cam("M10 -48L-26 8H-2L-12 48L28 -12H4Z", c),
    sacola: (c = "#e10600") => tra("M-16 -14V-28A16 16 0 0 1 16 -28V-14", "#fff", 5) + cam("M-36 -18H36L42 50H-42Z", c) + cam("M6 -18H36L42 50H6Z", "#0003") + g(0, 18, .4, S.raio("#fff")),
    etiqueta: (c = "#ffd60a") => cam("M-46 -2L-6 -42H42V6L2 46Z", c) + circ(26, -26, 8, "#111") + g(-4, 4, .42, S.estrela("#111")),
    sol: () => giro(12, i => cam("M-6 -32L0 -50L6 -32Z", i % 2 ? "#ffb703" : "#ffd166")) + circ(0, 0, 29, "#ffc63a") + circ(0, 0, 22, "#ffd86b"),
    palmeira: () => tra("M4 50 C-6 20 2 0 -4 -20", "#8a5a2b", 9) + tra("M4 50 C-6 20 2 0 -4 -20", "#a8733d", 4, 'stroke-dasharray="2 8"') + [[-160, 1], [-125, 1.05], [-60, 1.05], [-20, 1], [15, .85], [165, .85]].map(p => `<g transform="translate(-4 -22) rotate(${p[0]}) scale(${p[1]})">${cam("M0 0 C14 -14 34 -12 46 4 C32 0 16 6 0 4Z", "#2a9d5c")}${tra("M2 1Q24 -8 42 2", "#1d7443", 2)}</g>`).join("") + circ(-8, -16, 5, "#6b4226") + circ(2, -15, 5, "#7d5030"),
    guardasol: () => tra("M0 -38L10 50", "#f4f1e8", 4) + cam("M-46 -4 A46 42 0 0 1 46 -12 L0 -4Z", "#e4572e") + cam("M-22 -5Q-20 -36 -2 -46Q18 -38 22 -9L0 -4Z", "#fff") + cam("M-8 -4Q-10 -34 -2 -46Q8 -36 10 -6Z", "#e4572e"),
    bolaPraia: () => circ(0, 0, 44, "#fff") + giro(3, i => cam("M0 0L-20 -39A44 44 0 0 1 20 -39Z", ["#e4572e", "#ffc63a", "#1b9aaa"][i])) + circ(0, 0, 8, "#fff"),
    estrelaMar: () => S.estrela("#f2855e") + giro(5, () => circ(0, -22, 3, "#fff8") + circ(0, -12, 2.5, "#fff8")),
    concha: () => cam("M0 38 L-40 -8 C-40 -24 -24 -36 0 -36 C24 -36 40 -24 40 -8Z", "#f7c9a9") + tra("M0 34L-28 -22M0 34L-10 -32M0 34L10 -32M0 34L28 -22", "#dd9f78", 3) + ret(-12, 32, 24, 10, "#dd9f78", 4),
    prancha: (c = "#1b9aaa") => elip(0, 0, 17, 50, c) + ret(-3, -46, 6, 92, "#fff") + cam("M-16 10H16L14 24H-14Z", "#ffc63a"),
    gaivota: (c = "#fff") => tra("M-40 -6Q-20 -24 0 0Q20 -24 40 -6", c, 7),
    folha: (c = "#d9622b") => cam("M0 -48 L8 -28 L22 -36 L20 -16 L42 -18 L32 0 L44 10 L22 18 L24 32 L4 24 L0 30 L-4 24 L-24 32 L-22 18 L-44 10 L-32 0 L-42 -18 L-20 -16 L-22 -36 L-8 -28Z", c) + tra("M0 48V-24M0 12L24 -6M0 12L-24 -6", "#0003", 3.5),
    folhaSimples: (c = "#e09f3e") => cam("M-30 40 C-46 -6 0 -46 44 -44 C46 2 12 46 -30 40Z", c) + tra("M-42 48L30 -30M-12 18L-14 -8M-12 18L14 20M8 -6L8 -26M8 -6L28 -8", "#0003", 3),
    cogumelo: (c = "#c8402f") => cam("M-14 0H14L18 44Q0 52 -18 44Z", "#fbeedb") + cam("M-46 4 C-46 -54 46 -54 46 4 Q0 18 -46 4Z", c) + circ(-18, -16, 7, "#fff") + circ(12, -24, 8, "#fff") + circ(28, -4, 6, "#fff") + circ(-4, -2, 4, "#fff"),
    bolota: () => cam("M-24 -6H24C26 22 10 38 0 46C-10 38 -26 22 -24 -6Z", "#b5763a") + cam("M-30 -4C-30 -32 30 -32 30 -4Q0 4 -30 -4Z", "#6b4226") + tra("M0 -24Q2 -38 10 -42", "#6b4226", 5),
    arvore: (c = "#d9822b", d = "#c25b22") => cam("M-7 50L-4 0H4L7 50Z", "#5c3a21") + tra("M0 20L-18 0M0 14L18 -6", "#5c3a21", 4) + circ(-20, -10, 22, d) + circ(20, -12, 22, c) + circ(0, -28, 24, c) + circ(-4, -4, 18, d) + circ(-10, -32, 6, "#fff2"),
    pinguim: () => elip(0, 6, 30, 42, "#1f2d44") + elip(0, 16, 21, 30, "#fff") + circ(-9, -14, 9, "#fff") + circ(9, -14, 9, "#fff") + circ(-8, -13, 3.4, "#111") + circ(8, -13, 3.4, "#111") + cam("M-7 -6H7L0 4Z", "#f6a821") + elip(-30, 10, 7, 20, "#1f2d44", 'transform="rotate(16 -30 10)"') + elip(30, 10, 7, 20, "#1f2d44", 'transform="rotate(-16 30 10)"') + elip(-11, 48, 11, 5, "#f6a821") + elip(11, 48, 11, 5, "#f6a821") + cam("M-27 0Q0 14 27 0V8Q0 22 -27 8Z", "#e4572e") + ret(10, 8, 9, 24, "#e4572e", 3),
    cabana: () => ret(-38, -4, 76, 54, "#7a4a2b") + tra("M-38 8H38M-38 20H38M-38 32H38", "#5f3820", 2) + cam("M-52 -2L0 -44L52 -2Z", "#fff") + cam("M-40 -2L0 -33L40 -2Z", "#8d5733") + ret(18, -46, 12, 24, "#6d6f7d") + ret(16, -50, 16, 7, "#fff", 3) + ret(-28, 8, 20, 18, "#ffd36b", 2) + tra("M-18 8V26M-28 17H-8", "#5f3820", 2) + ret(6, 10, 20, 40, "#4d2c18", 2) + circ(22, 30, 2, "#ffd36b"),
    quadrado: (c = "#6d8bff") => ret(-34, -34, 68, 68, c, 18)
  };

  // ---------- Blocos de composição ----------
  const pend = itens => itens.map(i => fio(i[0], i[1], i[4] || "#fff8") + g(i[0], i[1] + 50 * i[2], i[2], i[3])).join("");
  const monte = itens => itens.map(i => g(i[0], i[1], i[2], i[3], i[4])).join("");
  const grama = c => lista(96, i => tra(`M${i * 15 + 5} 300q${(acaso(i, 1) - .5) * 14} -${18 + acaso(i, 2) * 16} ${(acaso(i, 3) - .5) * 18} -${26 + acaso(i, 4) * 22}`, c, 3));
  // Varal de bandeirinhas: curva da lateral até o alto da tela.
  const varal = (y, x, cores) => {
    const ponto = t => [-20 * (1 - t) ** 2 + 2 * (1 - t) * t * x * .6 + x * t * t, y * (1 - t) ** 2 + 2 * (1 - t) * t * (y + 40) - 14 * t * t];
    const n = Math.round(x / 32);
    return tra(`M-20 ${y}Q${x * .6} ${y + 40} ${x} -14`, "#f2dcb0", 3) + lista(n, i => { const p = ponto((i + .7) / (n + .4)); return g(p[0], p[1] + 12, .3, S.bandeirinha(cores[i % cores.length])); });
  };
  const raminho = (cores, flor) => tra("M-10 4Q120 60 170 10Q200 -10 320 -6M-4 -10Q34 100 22 250", "#4f8f4f", 4) +
    lista(15, i => g(10 + i * 16, 10 + Math.sin(i / 2.2) * 22 + (i < 7 ? 14 : -6), .26, S.folhinha(i % 2 ? "#3f8f4f" : "#6bb36f"), i * 53)) +
    lista(12, i => g(20 + Math.sin(i * 1.4) * 12, 30 + i * 18, .24, S.folhinha(i % 2 ? "#57a866" : "#3f8f4f"), i * 71)) +
    cores.map((c, i) => g([34, 88, 24, 140, 60, 24, 190][i % 7], [34, 42, 92, 24, 78, 158, 8][i % 7], [.75, .6, .6, .45, .42, .42, .34][i % 7], flor(c), i * 23)).join("");

  // ---------- Cenário de cada tema ----------
  // icone: enfeite das molduras · centro: peça no meio da grade · particulas/modo: animação
  // guirlanda: faixa repetida (120 x 60) · pendente: cantos superiores (300 x 300)
  // torre: laterais (300 x 620, base em y=620) · cena: paisagem do rodapé (1440 x 300)
  const CORES_FESTA = ["#ef476f", "#ffd166", "#06d6a0", "#118ab2", "#9b5de5"];
  const ARTE = {
    padrao: {
      icone: () => S.brilho("#93a5ff"),
      particulas: [], modo: "piscar",
      pendente: () => circ(40, 10, 150, "#fff", 'opacity=".10"') + circ(190, 40, 70, "#fff", 'opacity=".08"') + circ(30, 220, 34, "#fff", 'opacity=".10"'),
      torre: () => circ(40, 560, 190, "#6d8bff", 'opacity=".12"') + circ(160, 470, 90, "#a06bff", 'opacity=".12"') + circ(70, 300, 48, "#34c6d3", 'opacity=".14"'),
      cena: () => morro(210, 22, 0, "#dfe5ff") + morro(236, 18, 2, "#cbd5ff") + morro(264, 12, 4, "#aebdff")
    },
    natal: {
      icone: () => S.laco("#f0b93a"),
      particulas: [S.floco(), S.ponto(), S.floco("#e8f6ff")], modo: "cair",
      guirlanda: () => tra("M0 8Q60 44 120 8", "#1f7a4a", 13) + tra("M0 8Q60 44 120 8", "#3aa268", 5, 'stroke-dasharray="2 9"') + g(0, 22, .22, S.bola("#e63946")) + g(120, 22, .22, S.bola("#e63946")) + g(60, 42, .3, S.azevinho()) + g(30, 34, .18, S.bola("#f6c945")) + g(90, 34, .18, S.bola("#4cc9f0")),
      pendente: () => pend([[40, 70, .6, S.bola("#c8202f"), "#f6d470"], [104, 24, .48, S.estrela(), "#f6d470"], [165, 82, .44, S.bola("#e2b64a"), "#f6d470"], [222, 30, .42, S.sino(), "#f6d470"], [272, 60, .3, S.bola("#4cc9f0"), "#f6d470"]]),
      torre: () => elip(150, 610, 190, 34, "#fff") + monte([[130, 400, 4.2, S.arvoreNatal()], [64, 568, 1.05, S.presente()], [150, 582, .8, S.presente("#2f6fc1", "#fff")], [238, 548, 1.4, S.boneco()], [206, 594, .5, S.presente("#1f7a4a", "#f6d470")]]),
      cena: () => morro(150, 24, 1, "#1d5f49") + lista(22, i => g(30 + i * 66, 176 + acaso(i, 1) * 24, .7 + acaso(i, 2) * .7, S.pinheiro("#1c6b48", 1))) + g(420, 196, 1.2, S.cabana()) + g(1010, 190, 1.1, S.igreja()) + morro(232, 14, 3, "#eaf6ff") + monte([[200, 232, .9, S.boneco()], [720, 220, 1.5, S.arvoreNatal()], [650, 262, .5, S.presente()], [790, 264, .55, S.presente("#2f6fc1", "#fff")], [1250, 234, .9, S.boneco()]]) + morro(274, 8, 5, "#fff")
    },
    anonovo: {
      icone: () => S.brilho("#f4d27a"),
      centro: () => S.relogio(true),
      particulas: [S.brilho("#f4d27a"), S.confete("#f4d27a"), S.confete("#c9d3ee"), S.ponto("#fff2c4")], modo: "cair",
      guirlanda: () => tra("M0 4Q60 40 120 4", "#f4d27a", 2) + lista(5, i => g(12 + i * 24, 14 + Math.sin((i + .5) / 5 * Math.PI) * 12, .13, S.ponto(i % 2 ? "#fff6da" : "#f4d27a"))) + g(60, 38, .26, S.estrela("#f4d27a")) + g(0, 16, .18, S.estrela("#c9d3ee")) + g(120, 16, .18, S.estrela("#c9d3ee")),
      pendente: () => monte([[70, 80, 1.3, S.fogos()], [200, 60, .9, S.fogos("#8ecdf0", "#fff")], [120, 200, .8, S.fogos("#c77dff", "#ffd166")], [262, 160, .4, S.brilho("#fff2c4")], [24, 210, .4, S.brilho("#f4d27a")]]),
      torre: () => monte([[90, 100, 1.5, S.fogos("#ef476f", "#ffd166")], [220, 190, 1.1, S.fogos("#4cc9f0", "#fff")], [110, 280, .8, S.fogos("#9b5de5", "#f4d27a")], [110, 480, 2.8, S.champanhe()], [222, 530, 1.8, S.taca()], [40, 570, 1, S.taca()], [264, 596, .4, S.estrela()], [170, 602, .3, S.estrela("#c9d3ee")]]),
      cena: () => lista(5, i => g(140 + i * 290, 70 + (i % 2) * 34, 1 + acaso(i, 1) * .5, S.fogos(CORES_FESTA[i], "#ffd166"))) + lista(30, i => { const h = 70 + acaso(i, 3) * 120, x = i * 49; return ret(x, 300 - h, 45, h, i % 2 ? "#141d47" : "#1a2557") + lista(12, j => acaso(i * 13 + j, 5) > .45 ? ret(x + 7 + (j % 3) * 12, 310 - h + Math.floor(j / 3) * 17, 6, 9, "#f4d27a") : ""); })
    },
    carnaval: {
      icone: () => S.mascara(),
      particulas: [...["#f72585", "#ffbe0b", "#06d6a0", "#3a86ff"].map(S.confete), S.serpentina("#ffbe0b"), S.ponto("#fff")], modo: "cair",
      guirlanda: () => ["#f72585", "#ffbe0b", "#06d6a0", "#3a86ff", "#fb5607", "#9b5de5"].map((c, i) => cam(`M${i * 20} 0H${i * 20 + 20}V${20 + (i % 2) * 14}L${i * 20 + 10} ${32 + (i % 2) * 14}L${i * 20} ${20 + (i % 2) * 14}Z`, c)).join(""),
      pendente: () => ["#f72585", "#ffbe0b", "#06d6a0", "#3a86ff", "#fb5607"].map((c, i) => `<g transform="translate(${30 + i * 56} ${70 - i * 8}) scale(1 ${2.6 - i * .3})">${S.serpentina(c)}</g>`).join("") + g(96, 110, 1.3, S.mascara("#5a189a"), -12),
      torre: () => lista(6, i => `<g transform="translate(150 610) rotate(${-50 + i * 20})">${cam("M0 0C-46 -160 -36 -330 0 -410C36 -330 46 -160 0 0Z", ["#f72585", "#fb5607", "#ffbe0b", "#06d6a0", "#3a86ff", "#9b5de5"][i])}${tra("M0 0V-380", "#fff6", 4)}${circ(0, -330, 22, "#fff8")}${circ(0, -330, 12, "#5a189a")}</g>`) + monte([[150, 420, 2, S.mascara("#5a189a")], [90, 548, 1.4, S.tambor()], [222, 566, 1, S.tambor()]]),
      cena: () => morro(190, 20, 1, "#5a189a") + lista(14, i => `<g transform="translate(${50 + i * 104} 215)">${giro(7, k => k < 3 || k > 4 ? cam("M0 0C-9 -30 -7 -60 0 -78C7 -60 9 -30 0 0Z", ["#f72585", "#ffbe0b", "#06d6a0", "#3a86ff"][(i + k) % 4]) : "")}${circ(0, 0, 13, "#fff3")}</g>`) + morro(236, 12, 3, "#7b2cbf") + lista(8, i => g(90 + i * 180, 246, .7, i % 2 ? S.mascara("#f72585") : S.tambor())) + morro(280, 6, 5, "#3c096c")
    },
    pascoa: {
      icone: () => S.flor("#f4a6c0"),
      particulas: [S.flor("#f4a6c0"), S.borboleta(), S.flor("#fff"), S.borboleta("#f08fb0")], modo: "flutuar",
      guirlanda: () => tra("M0 6Q60 40 120 6", "#7cb77f", 5) + lista(9, i => g(8 + i * 13, 12 + Math.sin((i + .5) / 9 * Math.PI) * 14, .16, S.folhinha(i % 2 ? "#5fa564" : "#8ccb8f"), i * 60)) + g(0, 18, .3, S.flor("#f4a6c0")) + g(120, 18, .3, S.flor("#f4a6c0")) + g(60, 36, .34, S.ovo("#a98bd6")) + g(30, 28, .2, S.flor("#fff")) + g(90, 28, .2, S.flor("#fff")),
      pendente: () => raminho(["#f4a6c0", "#c9a7f0", "#fff", "#f5d77a", "#f08fb0", "#fff", "#c9a7f0"], S.flor) + pend([[120, 110, .55, S.ovo("#93d3c0"), "#8a4fb5"], [190, 70, .5, S.ovo("#f5d77a"), "#8a4fb5"], [250, 40, .4, S.ovo("#f4a6c0"), "#8a4fb5"]]),
      torre: () => elip(150, 618, 200, 50, "#8ccb8f") + monte([[40, 500, 1.9, S.tulipa("#c9a7f0")], [250, 506, 1.9, S.tulipa("#f5b83d")], [130, 420, 3.1, S.coelho()], [226, 560, 1.3, S.cesta()], [58, 580, .8, S.ovo("#f4a6c0"), -14], [112, 592, .6, S.ovo("#93d3c0"), 12], [272, 588, .7, S.pintinho()], [60, 190, .7, S.borboleta("#f08fb0"), 14], [220, 250, .9, S.borboleta(), -16], [20, 330, .5, S.borboleta("#f5b83d"), 20]]),
      cena: () => morro(170, 26, 1, "#cfe8c6") + morro(212, 20, 3, "#aed9a5") + monte([[180, 196, 1, S.coelho()], [1220, 190, 1.1, S.coelho()], [720, 208, 1, S.cesta()]]) + lista(24, i => g(30 + i * 60, 248, .6, S.tulipa(["#e4577e", "#c9a7f0", "#f5b83d", "#fff"][i % 4]))) + lista(9, i => g(90 + i * 160, 268, .44, S.ovo(["#f4a6c0", "#93d3c0", "#f5d77a", "#a9c5f2"][i % 4]), (i % 3 - 1) * 14)) + morro(286, 5, 2, "#7cb77f") + grama("#6bac6e")
    },
    religioso: {
      icone: () => S.cruz(),
      particulas: [S.brilho("#f3d88c"), S.ponto("#fff1c9"), S.brilho("#fff8e4")], modo: "subir",
      guirlanda: () => tra("M0 4A60 44 0 0 0 120 4", "#d9b65c", 4) + tra("M12 4A48 32 0 0 0 108 4", "#d9b65c", 2) + g(60, 46, .22, S.cruz("#e7c66f")) + g(0, 14, .24, S.vitral()) + g(120, 14, .24, S.vitral()),
      pendente: () => lista(7, i => `<g transform="translate(-10 -10) rotate(${8 + i * 13})">${cam("M0 -6L275 -22V22L0 6Z", "#fff0c0", 'opacity=".13"')}</g>`) + monte([[84, 92, 1.5, S.vitral()], [220, 66, .95, S.pomba(), -6]]),
      torre: () => monte([[145, 300, 4.6, S.janela()], [44, 566, 1.1, S.vela()], [96, 580, .8, S.vela("#f6e6c2")], [252, 566, 1.1, S.vela()], [204, 582, .75, S.vela("#f6e6c2")], [150, 566, 1.1, S.lirio()]]) + ret(0, 608, 300, 14, "#8a6a22"),
      cena: () => lista(11, i => `<g transform="translate(720 210) rotate(${-150 + i * 12})">${cam("M0 -3L170 -13V13L0 3Z", "#fff", 'opacity=".22"')}</g>`) + morro(190, 26, 1, "#dcc9a0") + g(720, 168, 1.9, S.igreja()) + morro(236, 16, 3, "#c5ab74") + lista(7, i => i === 3 ? "" : g(150 + i * 190, 232, .8, S.lirio())) + lista(14, i => g(60 + i * 102, 262, .42, S.vela())) + morro(284, 6, 2, "#8a6a22") + monte([[420, 70, .8, S.pomba()], [1030, 56, .7, `<g transform="scale(-1 1)">${S.pomba()}</g>`]])
    },
    namorados: {
      icone: () => S.coracao("#ff5d8f"),
      centro: () => S.coracao("#d81e5b") + g(0, -2, .34, S.rosa("#ff8fab")),
      particulas: [S.coracao(), S.coracao("#ff8fab"), S.folhinha("#ff5d8f"), S.coracao("#fff")], modo: "subir",
      guirlanda: () => tra("M0 4Q60 40 120 4", "#c2185b", 2) + [[20, 18, "#ff8fab"], [60, 30, "#d81e5b"], [100, 18, "#ff8fab"]].map(p => g(p[0], p[1], .28, S.coracao(p[2]))).join("") + g(0, 12, .22, S.rosa("#c2185b")) + g(120, 12, .22, S.rosa("#c2185b")),
      pendente: () => raminho(["#d81e5b", "#ff5d8f", "#c2185b", "#ff8fab", "#ffc2d1", "#d81e5b", "#ff8fab"], S.rosa) + pend([[130, 110, .5, S.coracao(), "#c2185b"], [200, 60, .42, S.coracao("#ff5d8f"), "#c2185b"], [256, 90, .32, S.coracao("#c2185b"), "#c2185b"]]),
      torre: () => monte([[70, 110, 1.4, S.coracao("#ff5d8f"), -12], [190, 70, .9, S.coracao("#ffc2d1"), 14], [236, 200, 1.6, S.coracao("#d81e5b"), 10], [90, 260, .9, S.coracao("#ff8fab"), -8], [130, 450, 3, S.urso()], [246, 548, 1.1, S.envelope(), 8], [40, 572, .9, S.rosa("#d81e5b")], [92, 594, .6, S.rosa("#ff8fab")], [200, 592, .6, S.rosa("#c2185b")], [270, 600, .5, S.rosa("#ff5d8f")], [148, 604, .4, S.rosa("#ffc2d1")]]),
      cena: () => lista(16, i => g(50 + i * 92, 60 + acaso(i, 1) * 90, .3 + acaso(i, 2) * .6, S.coracao(["#ff8fab", "#ffc2d1", "#ff5d8f"][i % 3]), (acaso(i, 3) - .5) * 40)) + morro(200, 22, 1, "#f7a8bc") + g(720, 184, 1.4, S.urso()) + morro(242, 14, 3, "#e8708f") + lista(25, i => g(24 + i * 60, 266 + (i % 2) * 12, .56, S.rosa(["#d81e5b", "#ff5d8f", "#c2185b", "#ff8fab"][i % 4]), i * 37))
    },
    maes: {
      icone: () => S.rosa("#e98aa8"),
      particulas: [S.folhinha("#f5b5c8"), S.folhinha("#f9d3dd"), S.flor("#f7a8c0")], modo: "cair",
      guirlanda: () => tra("M0 6Q60 38 120 6", "#7fae7c", 5) + lista(9, i => g(8 + i * 13, 12 + Math.sin((i + .5) / 9 * Math.PI) * 14, .15, S.folhinha(i % 2 ? "#6a9c68" : "#9cc69a"), i * 60)) + g(0, 16, .34, S.rosa("#e98aa8")) + g(120, 16, .34, S.rosa("#e98aa8")) + g(60, 32, .3, S.rosa("#f5c3cf")) + g(30, 26, .2, S.margarida()) + g(90, 26, .2, S.margarida()),
      pendente: () => raminho(["#e98aa8", "#f5c3cf", "#d4688d", "#fff0f2", "#f5c3cf", "#e98aa8", "#fff0f2"], S.rosa),
      torre: () => [[60, 260], [110, 180], [160, 130], [205, 190], [246, 270], [90, 330], [210, 340], [150, 250]].map((p, i) => tra(`M150 470Q${(150 + p[0]) / 2} 400 ${p[0]} ${p[1]}`, "#5f9a5c", 6) + g(p[0] + (i % 2 ? 26 : -26), p[1] + 60, .6, S.folhinha("#6fae6b"), i % 2 ? 50 : -50)).join("") + [[60, 260, 1.1, "#e98aa8"], [110, 180, 1, "#f5c3cf"], [160, 130, 1.1, "#d4688d"], [205, 190, 1, "#fff0f2"], [246, 270, 1.1, "#e98aa8"], [90, 330, .95, "#fff0f2"], [210, 340, .95, "#f5c3cf"], [150, 250, 1.2, "#e0628a"]].map(p => g(p[0], p[1], p[2], S.rosa(p[3]))).join("") + cam("M90 420H210L186 612H114Z", "#f7e3d4") + cam("M150 420H210L186 612H150Z", "#0001") + ret(80, 408, 140, 24, "#efd2bd", 8) + g(150, 480, .9, S.laco("#e98aa8")) + g(40, 590, .6, S.coracao("#e98aa8")) + g(258, 590, .5, S.coracao("#f5c3cf")),
      cena: () => morro(190, 22, 1, "#f3d5d8") + morro(230, 16, 3, "#d9e4c9") + lista(20, i => g(40 + i * 72, 236 + (i % 2) * 8, .62, S.tulipa(["#e98aa8", "#f5c3cf", "#d4688d"][i % 3]))) + lista(24, i => g(20 + i * 62, 274, .34, i % 2 ? S.margarida() : S.rosa("#e98aa8"))) + grama("#8fb98a")
    },
    criancas: {
      icone: () => S.estrela("#ffd166"),
      centro: () => S.locomotiva(),
      particulas: [...["#ef476f", "#ffd166", "#06d6a0", "#118ab2"].map(S.balao), S.estrela()], modo: "subir",
      guirlanda: () => tra("M0 6Q60 26 120 6", "#073b4c", 2) + CORES_FESTA.map((c, i) => cam(`M${i * 24 + 2} ${8 + Math.sin((i + .5) / 5 * 3.14) * 8}h20l-10 28Z`, c)).join(""),
      pendente: () => monte([[60, 70, 1.2, S.balao("#ef476f")], [120, 110, 1, S.balao("#ffd166")], [38, 160, .9, S.balao("#06d6a0")], [185, 60, .8, S.balao("#118ab2")], [240, 100, .7, S.pipa(), 14]]),
      torre: () => monte([[70, 100, 1.4, S.balao("#ef476f")], [150, 60, 1.2, S.balao("#ffd166")], [215, 130, 1.3, S.balao("#118ab2")], [110, 220, 1.3, S.foguete(), 14], [240, 290, .9, S.pipa(), 20], [64, 340, .5, S.estrela()], [130, 420, 2.2, S.urso()], [60, 570, .95, S.bloco("#ef476f", "★")], [150, 574, .9, S.bloco("#06a77d", "♥")], [238, 570, .95, S.bloco("#118ab2", "●")], [240, 478, .8, S.bloco("#f4a51c", "▲")], [276, 400, 1, S.catavento()]]),
      cena: () => tra("M240 300A480 260 0 0 1 1200 300", "#ef476f", 18) + tra("M262 300A458 242 0 0 1 1178 300", "#ffd166", 18) + tra("M284 300A436 224 0 0 1 1156 300", "#06d6a0", 18) + tra("M306 300A414 206 0 0 1 1134 300", "#118ab2", 18) + morro(206, 22, 1, "#b7e4a5") + morro(240, 14, 3, "#8fd07c") + monte([[180, 206, 1, S.urso()], [520, 224, .9, S.catavento()], [720, 220, 1.2, S.locomotiva()], [940, 222, .9, S.catavento()], [1250, 204, 1, S.urso("#8b5e34")], [380, 262, .5, S.bloco("#ef476f", "A")], [425, 262, .5, S.bloco("#06a77d", "B")], [1050, 262, .5, S.bloco("#118ab2", "C")]]) + morro(282, 5, 2, "#69b558")
    },
    pais: {
      icone: () => S.bigode("#f0c36b"),
      particulas: [S.bigode("#f0c36b"), S.estrela("#f0c36b"), S.brilho("#f7dca4")], modo: "flutuar",
      guirlanda: () => lista(4, i => g(15 + i * 30, 24, .42, S.gravata(["#b4532a", "#2c6e8f", "#d9a520", "#3d7a5c"][i]))) + ret(0, 0, 120, 5, "#f0c36b"),
      pendente: () => pend([[46, 40, 1.1, S.gravata("#b4532a"), "#f0c36b"], [120, 20, .9, S.gravata("#2c6e8f"), "#f0c36b"], [184, 50, .8, S.gravata("#d9a520"), "#f0c36b"], [244, 20, .7, S.gravata("#3d7a5c"), "#f0c36b"]]),
      torre: () => ret(10, 180, 280, 12, "#8a5a33", 4) + ret(10, 370, 280, 12, "#8a5a33", 4) + ret(0, 604, 300, 16, "#6b4226", 4) + monte([[80, 138, .9, S.cartola()], [206, 126, 1.1, S.trofeu()], [70, 312, 1.1, S.caneca()], [170, 318, 1, S.caneca("#2c6e8f")], [246, 320, .9, S.estrela("#f0c36b")], [100, 500, 2.1, S.trofeu()], [228, 520, 1.6, S.presente("#2c6e8f", "#f0c36b")], [40, 450, 1, S.ferramenta()]]),
      cena: () => ret(0, 236, 1440, 64, "#5c3a21") + ret(0, 230, 1440, 12, "#7a4e2d") + lista(12, i => tra(`M${i * 124} 246V300`, "#4a2d18", 3)) + monte([[110, 190, .9, S.trofeu()], [270, 194, .8, S.caneca()], [430, 188, .9, S.presente("#2c6e8f", "#f0c36b")], [590, 206, .9, S.cartola()], [720, 170, 1.3, S.trofeu()], [860, 194, .8, S.caneca("#2c6e8f")], [1010, 188, .9, S.presente("#b4532a", "#f0c36b")], [1170, 206, .9, S.cartola()], [1330, 190, .9, S.trofeu()]]) + lista(9, i => g(80 + i * 160, 272, .34, S.bigode("#f0c36b")))
    },
    junina: {
      icone: () => S.balaoJunino(),
      particulas: [S.ponto("#ffcf5c"), S.ponto("#ff9f1c"), S.brilho("#ffe27a")], modo: "subir",
      guirlanda: () => tra("M0 5H120", "#f2dcb0", 3) + ["#e63946", "#ffd60a", "#06d6a0", "#4cc9f0", "#fb8500"].map((c, i) => cam(`M${i * 24 + 2} 5h20v38l-10 -12l-10 12Z`, c)).join(""),
      pendente: () => [[200, 320], [130, 220], [64, 130]].map(p => varal(p[0], p[1], ["#e63946", "#ffd60a", "#06d6a0", "#4cc9f0", "#fb8500"])).join("") + g(250, 170, .6, S.balaoJunino()),
      torre: () => monte([[80, 90, 1.5, S.balaoJunino()], [220, 170, 1.1, S.balaoJunino("#4361ee", "#06d6a0")], [60, 270, .8, S.balaoJunino("#fb8500", "#fff")], [196, 370, 1.5, S.barraca()], [110, 510, 2.1, S.fogueira()], [240, 540, 1.3, S.milho(), 10], [40, 480, 1, S.milho(), -10], [230, 596, .7, S.chapeu()]]),
      cena: () => lista(40, i => circ(acaso(i, 1) * 1440, acaso(i, 2) * 150, 1 + acaso(i, 3) * 2, "#fff8")) + g(1180, 60, .8, S.lua()) + morro(190, 22, 1, "#16204a") + monte([[170, 190, 1.3, S.barraca()], [430, 196, 1.2, S.barraca("#06a77d")], [1010, 196, 1.2, S.barraca("#4361ee")], [1270, 190, 1.3, S.barraca("#fb8500")], [720, 190, 1.9, S.fogueira()]]) + morro(254, 8, 3, "#7a4a24") + lista(16, i => g(40 + i * 92, 262, .5, S.milho(), (i % 3 - 1) * 8)) + morro(286, 5, 4, "#5c3519")
    },
    halloween: {
      icone: () => S.abobora(),
      particulas: [S.morcego("#9a6fd0"), S.fantasma(), S.morcego("#0d0716")], modo: "voar",
      guirlanda: () => cam("M0 0H120V10Q110 34 102 12Q96 4 90 20Q82 52 74 18Q66 2 58 26Q50 44 42 16Q34 4 28 30Q20 46 14 14Q8 6 0 10Z", "#5fb83a") + elip(82, 28, 3, 6, "#9be37c") + elip(20, 26, 3, 5, "#9be37c"),
      pendente: () => lista(7, i => tra(`M0 0L${320 * Math.cos(i * .262)} ${320 * Math.sin(i * .262)}`, "#d8ccee", 1.6, 'opacity=".6"')) + [60, 110, 165, 225, 280].map(r => tra(lista(7, i => { const a = i * .262, b = a - .131, x = r * Math.cos(a), y = r * Math.sin(a); return i ? `Q${r * .88 * Math.cos(b)} ${r * .88 * Math.sin(b)} ${x} ${y}` : `M${x} ${y}`; }), "#d8ccee", 1.6, 'opacity=".6"')).join("") + g(110, 112, .6, S.aranha()) + g(226, 80, .8, S.morcego("#0d0716"), -10),
      torre: () => monte([[150, 130, 2.4, S.lua()], [90, 110, 1, S.morcego(), -10], [220, 180, .8, S.morcego(), 14], [160, 340, 3, S.casarao()], [60, 450, 1.1, S.fantasma()], [250, 540, 1.3, S.tumulo()], [100, 550, 1.6, S.abobora()], [196, 580, .9, S.abobora()], [30, 590, .7, S.abobora()]]),
      cena: () => g(1080, 125, 1.5, S.lua()) + morro(196, 24, 1, "#2a1840") + g(340, 150, 1.8, S.casarao()) + lista(5, i => g(720 + i * 130, 60 + acaso(i, 1) * 90, .5, S.morcego("#0d0716"), (acaso(i, 2) - .5) * 30)) + lista(8, i => g(90 + i * 180, 226, .8, S.tumulo(), (i % 3 - 1) * 5)) + morro(252, 10, 3, "#1a1026") + lista(11, i => g(50 + i * 134, 264, .5 + (i % 3) * .1, S.abobora())) + g(1180, 200, 1, S.fantasma())
    },
    blackfriday: {
      icone: () => S.raio(),
      particulas: [S.raio(), S.ponto("#e10600"), S.confete("#ffd60a")], modo: "piscar",
      guirlanda: () => ret(0, 0, 120, 26, "#ffd60a") + lista(4, i => cam(`M${i * 30} 0h15l-15 26h-15Z`, "#111")),
      pendente: () => pend([[50, 40, 1.1, S.etiqueta(), "#fff6"], [130, 90, .8, S.etiqueta("#e10600"), "#fff6"], [196, 30, .9, S.etiqueta("#fff"), "#fff6"], [262, 70, .6, S.etiqueta(), "#fff6"]]),
      torre: () => monte([[90, 120, 2, S.raio("#ffd60a"), 10], [220, 220, 1.2, S.raio("#e10600"), -8], [60, 310, .9, S.raio("#fff"), 6], [130, 490, 2.4, S.sacola()], [232, 540, 1.5, S.sacola("#333")], [44, 560, 1.1, S.sacola("#b98a00")], [240, 400, 1, S.etiqueta(), 12]]),
      cena: () => lista(18, i => `<g transform="translate(${i * 90} 0)">${cam("M0 300L60 120H74L14 300Z", i % 3 ? "#1c1c1c" : "#2a0a0a")}</g>`) + lista(12, i => g(60 + i * 122, 214 + (i % 2) * 14, .9 + (i % 3) * .25, S.sacola(["#e10600", "#333", "#b98a00"][i % 3]))) + ret(0, 274, 1440, 26, "#ffd60a") + lista(49, i => cam(`M${i * 30} 274h15l-15 26h-15Z`, "#111"))
    },
    primavera: {
      icone: () => S.margarida("#ff9dbb"),
      particulas: [S.flor("#ff8fb1"), S.folhinha("#ffb3c9"), S.borboleta("#ff9e3d"), S.flor("#fff")], modo: "flutuar",
      guirlanda: () => tra("M0 6Q60 38 120 6", "#4f9d58", 5) + lista(9, i => g(8 + i * 13, 12 + Math.sin((i + .5) / 9 * Math.PI) * 14, .16, S.folhinha(i % 2 ? "#3f8f4f" : "#7cc47f"), i * 60)) + g(0, 16, .32, S.margarida()) + g(120, 16, .32, S.margarida()) + g(60, 32, .32, S.flor("#ff8fb1")) + g(30, 26, .24, S.flor("#ffb238")) + g(90, 26, .24, S.flor("#a98bf0")),
      pendente: () => raminho(["#ff8fb1", "#ffb238", "#a98bf0", "#fff", "#ff6f91", "#ffd166", "#ff8fb1"], S.flor) + monte([[160, 120, .6, S.borboleta("#ff9e3d"), 16], [230, 60, .6, S.passaro()]]),
      torre: () => elip(150, 620, 210, 46, "#7cc47f") + [[60, 300, 1.4, "#ff8fb1"], [150, 220, 1.6, "#a98bf0"], [238, 320, 1.4, "#ffb238"], [100, 420, 1.1, "#fff"], [206, 440, 1.1, "#ff6f91"]].map((p, i) => tra(`M${p[0]} ${p[1]}Q${p[0] + (i % 2 ? 24 : -24)} 480 ${130 + i * 10} 620`, "#3f8f4f", 7) + g(p[0] + 20, p[1] + 110, .7, S.folhinha(i % 2 ? "#57a866" : "#3f8f4f"), i % 2 ? 50 : -50) + g(p[0], p[1], p[2], i === 1 ? S.girassol() : S.flor(p[3]))).join("") + monte([[44, 560, 1, S.tulipa("#e4577e")], [260, 556, 1.1, S.tulipa("#ffb238")], [150, 572, .8, S.tulipa("#a98bf0")], [70, 130, .9, S.borboleta("#ff9e3d"), 16], [230, 110, 1.1, S.borboleta("#5aa9e6"), -14], [40, 220, .5, S.borboleta("#ff6f91")]]),
      cena: () => g(1200, 80, 1.2, S.sol()) + morro(176, 26, 1, "#c8ebb5") + lista(6, i => g(100 + i * 250, 170, 1, S.arvore("#ffb3c9", "#ff8fb1"))) + morro(224, 18, 3, "#9dd88a") + lista(10, i => g(70 + i * 144, 222, .8, i % 2 ? S.tulipa("#e4577e") : S.tulipa("#ffb238"))) + lista(30, i => g(20 + i * 48, 264 + (i % 3) * 8, .3, [S.margarida(), S.flor("#ff8fb1"), S.flor("#a98bf0")][i % 3])) + grama("#4f9d58")
    },
    verao: {
      icone: () => S.sol(),
      particulas: [S.ponto("#ffffffb0"), S.ponto("#d5f6ffb0"), S.estrelaMar()], modo: "subir",
      guirlanda: () => cam("M0 0H120V14Q105 34 90 14Q75 -2 60 14Q45 34 30 14Q15 -2 0 14Z", "#fff") + cam("M0 0H120V6Q105 24 90 6Q75 -8 60 6Q45 24 30 6Q15 -8 0 6Z", "#1b9aaa"),
      pendente: () => g(50, 46, 1.9, S.sol()) + monte([[180, 60, .6, S.gaivota()], [236, 100, .45, S.gaivota()], [150, 130, .4, S.gaivota()]]) + elip(230, 30, 60, 18, "#fff", 'opacity=".8"') + elip(200, 22, 34, 18, "#fff", 'opacity=".8"'),
      torre: () => elip(150, 624, 220, 56, "#f4d9a0") + monte([[110, 360, 4.6, S.palmeira()], [236, 480, 2.2, S.prancha(), 8], [196, 494, 1.9, S.prancha("#e4572e"), -4], [70, 566, .9, S.bolaPraia()], [150, 586, .6, S.estrelaMar(), 14], [262, 594, .5, S.concha()], [24, 596, .5, S.concha()]]),
      cena: () => g(720, 110, 1.5, S.sol()) + ret(0, 150, 1440, 150, "#2fb5c7") + morro(176, 5, 1, "#1b9aaa") + morro(196, 6, 4, "#137f8e") + lista(5, i => g(120 + i * 300, 60 + (i % 2) * 30, .4, S.gaivota())) + morro(232, 8, 2, "#fff") + morro(240, 8, 2, "#f4d9a0") + monte([[160, 200, 1.6, S.palmeira()], [420, 222, 1, S.guardasol()], [560, 268, .4, S.bolaPraia()], [860, 270, .4, S.estrelaMar()], [1010, 222, 1, S.guardasol()], [1270, 200, 1.6, `<g transform="scale(-1 1)">${S.palmeira()}</g>`], [720, 276, .34, S.concha()]])
    },
    outono: {
      icone: () => S.folha("#ee8f35"),
      particulas: [S.folha(), S.folhaSimples(), S.folha("#b23a1e"), S.folhaSimples("#8f9a3a"), S.folha("#e09f3e")], modo: "cair",
      guirlanda: () => tra("M0 6Q60 34 120 6", "#6b4226", 4) + lista(7, i => g(8 + i * 17, 14 + Math.sin((i + .5) / 7 * Math.PI) * 14, .26, i % 2 ? S.folhaSimples(["#e09f3e", "#8f9a3a"][i % 4 === 1 ? 0 : 1]) : S.folha(["#d9622b", "#b23a1e"][i % 4 ? 0 : 1]), i * 47)),
      pendente: () => tra("M-10 30Q120 60 320 -10M-10 10Q60 120 40 260M90 40Q120 90 170 100", "#5c3a21", 6) + lista(20, i => g([20, 60, 104, 150, 196, 240, 284, 30, 46, 52, 50, 44, 120, 150, 176, 80, 130, 14, 220, 270][i], [44, 50, 46, 38, 30, 20, 6, 80, 120, 160, 200, 240, 76, 96, 100, 74, 16, 14, 56, 40][i], .42 + acaso(i, 1) * .25, i % 3 ? S.folha(["#d9622b", "#b23a1e", "#e09f3e"][i % 3]) : S.folhaSimples(i % 2 ? "#e09f3e" : "#8f9a3a"), i * 67)),
      torre: () => elip(150, 622, 220, 44, "#8a4f24") + monte([[130, 330, 5.6, S.arvore()], [230, 548, 1.4, S.abobora("")], [160, 580, .9, S.abobora("")], [50, 560, 1.1, S.cogumelo()], [98, 586, .7, S.cogumelo("#b5763a")], [274, 592, .5, S.bolota()], [20, 596, .5, S.folha("#b23a1e"), 30], [126, 606, .4, S.folha("#e09f3e"), -40]]),
      cena: () => morro(166, 26, 1, "#e3b778") + lista(15, i => g(40 + i * 100, 176 + acaso(i, 1) * 16, .9 + acaso(i, 2) * .5, S.arvore(["#d9822b", "#b23a1e", "#e0a93e"][i % 3], ["#c25b22", "#8f2a14", "#c88a22"][i % 3]))) + morro(228, 14, 3, "#b5702f") + lista(9, i => g(90 + i * 160, 250, .55, i % 2 ? S.abobora("") : S.cogumelo())) + lista(40, i => g(acaso(i, 1) * 1440, 272 + acaso(i, 2) * 22, .24, S.folha(["#d9622b", "#b23a1e", "#e09f3e"][i % 3]), i * 41)) + morro(292, 3, 2, "#6b4226")
    },
    inverno: {
      icone: () => S.floco("#7cc4ea"),
      particulas: [S.floco(), S.ponto(), S.floco("#d5efff"), S.ponto("#eaf7ff")], modo: "cair",
      guirlanda: () => cam("M0 0H120V10L112 34L104 12L94 50L84 12L76 28L68 12L58 44L48 12L40 26L32 12L22 52L12 12L6 24L0 10Z", "#eaf7ff") + cam("M94 50L88 12H94ZM58 44L53 12H58ZM22 52L16 12H22Z", "#b9e0f5"),
      pendente: () => pend([[40, 50, .9, S.floco(), "#fff8"], [110, 20, .6, S.floco("#d5efff"), "#fff8"], [170, 80, .7, S.floco(), "#fff8"], [226, 26, .5, S.floco("#d5efff"), "#fff8"], [274, 70, .4, S.floco(), "#fff8"]]),
      torre: () => elip(150, 624, 220, 60, "#fff") + monte([[70, 400, 3.2, S.pinheiro("#2b7a86", 1)], [220, 350, 4, S.pinheiro("#1f6674", 1)], [130, 530, 1.6, S.pinguim()], [226, 570, .9, S.pinguim()], [50, 570, 1.1, S.boneco()]]),
      cena: () => cam("M0 300V200L140 90L260 190L420 50L600 210L760 100L900 200L1080 40L1260 200L1360 130L1440 190V300Z", "#8dbfdb") + cam("M140 90L100 122L130 116L150 130L174 118ZM420 50L366 98L408 88L432 108L470 94ZM760 100L716 134L752 126L776 140L806 128ZM1080 40L1024 90L1068 78L1096 98L1134 86Z", "#fff") + morro(206, 18, 1, "#cfe8f5") + lista(18, i => g(30 + i * 84, 206 + acaso(i, 1) * 18, .7 + acaso(i, 2) * .5, S.pinheiro("#2b7a86", 1))) + g(720, 204, 1.4, S.cabana()) + morro(250, 10, 3, "#fff") + monte([[300, 238, .7, S.pinguim()], [360, 246, .5, S.pinguim()], [1090, 238, .8, S.boneco()]])
    }
  };

  // ---------- Saída ----------
  const TAMANHOS = { icone: "-50 -50 100 100", centro: "-50 -50 100 100", guirlanda: "0 0 120 60", pendente: "0 0 300 300", torre: "0 0 300 620", cena: "0 0 1440 300" };
  const ENCAIXE = { pendente: "xMinYMin meet", torre: "xMinYMax meet", cena: "xMidYMax slice" };

  function svg(conteudo, caixa, encaixe) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caixa}" preserveAspectRatio="${encaixe || "xMidYMid meet"}">${conteudo}</svg>`;
  }
  function peca(tema, nome) {
    const fn = ARTE[tema] && ARTE[tema][nome];
    return fn ? svg(fn(), TAMANHOS[nome], ENCAIXE[nome]) : "";
  }
  function url(texto) {
    return texto ? `url("data:image/svg+xml,${encodeURIComponent(texto)}")` : "none";
  }

  window.Arte = {
    peca: peca,
    url: (tema, nome) => url(peca(tema, nome)),
    particulas: tema => ARTE[tema].particulas.map(c => url(svg(c, "-50 -50 100 100"))),
    modo: tema => ARTE[tema].modo
  };
})();
