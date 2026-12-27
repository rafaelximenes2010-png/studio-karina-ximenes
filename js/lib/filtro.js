// Filtro dos pensadores (Van Til, Schaeffer, Heschel, Frankl): toda frase gerada automaticamente
// pelo app passa por aqui. O critério completo está em FILTRO.md; esta é a parte verificável por máquina.
// As frases são originais do app ou da Karina: nada aqui é citação desses autores.

/** As quatro perguntas do filtro (usadas no prompt do Frankie e na tela de ajuda) */
export const PERGUNTAS = [
  'Van Til (nada é neutro): a frase parte de Deus como fundamento, ou ao menos não põe o eu, o universo ou a "energia" no lugar dEle?',
  'Schaeffer (verdade verdadeira): a frase é verdadeira, e não só agradável? Trata a pessoa como imagem de Deus, com dignidade que não depende de desempenho, sem negar que a dor e o mal são reais?',
  'Heschel (maravilha): a frase olha o cotidiano, o tempo e o outro com reverência, lembrando que o ser humano também é procurado por Deus?',
  'Frankl (sentido): a frase chama à responsabilidade e ao sentido, à liberdade de atitude diante do sofrimento e ao voltar-se para algo ou alguém além de si, em vez de prometer felicidade?',
];

// Padrões que reprovam uma frase. Cada um traz o motivo, mostrado no teste e no app.
export const PROIBIDOS = [
  // Relativismo (Van Til, Schaeffer)
  [/\b(sua|minha|tua) (pr[oó]pria )?verdade\b/i, 'relativismo: "sua verdade"'],
  [/cada um tem (a )?sua verdade/i, 'relativismo'],
  [/n[aã]o existe (certo|errado|verdade)/i, 'relativismo'],
  [/\b(o|ao|do|pelo|pro) universo\b/i, 'o universo no lugar de Deus'],
  [/\benergias?\b/i, 'linguagem de "energia" (culto ao eu / esoterismo)'],
  [/\bvibra(ç[aã]o|ç[oõ]es|r)\b|\bgood vibes\b|\bboas vibes\b/i, 'esoterismo'],
  [/\bmanifest(ar|e|a[çc][aã]o)\b|lei da atra[çc][aã]o/i, 'esoterismo'],
  [/\bgratiluz\b|\bnamast[eê]\b/i, 'esoterismo'],
  // Culto ao eu (Van Til, Schaeffer)
  [/acredite (mais )?em (voc[eê]|si)\b/i, 'culto ao eu'],
  [/voc[eê] (j[aá] )?[eé] suficiente/i, 'culto ao eu'],
  [/voc[eê] (pode|consegue) tudo/i, 'autoajuda vazia'],
  [/(s[oó]|tudo) depende (s[oó] )?de voc[eê]/i, 'autoajuda vazia'],
  [/(a resposta|o poder|a for[çc]a) est[aá] (dentro de|em) voc[eê]/i, 'o eu como fonte da verdade ou da força'],
  [/olh(e|ar) para dentro( de si)?\b/i, 'introspecção como fonte de sentido'],
  [/ame-se (acima|em primeiro|antes)/i, 'culto ao eu'],
  [/seja (a )?sua (maior )?prioridade/i, 'culto ao eu'],
  [/voc[eê] merece tudo/i, 'culto ao eu'],
  [/(melhor|nova) vers[aã]o( \p{L}+)? de (voc[eê]|si)|sua melhor vers[aã]o/iu, 'autoajuda vazia'],
  [/siga (o )?seu cora[çc][aã]o/i, 'o eu como fonte da verdade'],
  // Positividade tóxica (Schaeffer: a dor é real)
  [/pens(e|ar|amento) positiv/i, 'positividade tóxica'],
  [/foco no positivo|s[oó] (coisas|pensamentos) bons/i, 'positividade tóxica'],
  [/tudo (vai dar|d[aá]) certo/i, 'positividade tóxica'],
  [/tudo acontece por um motivo/i, 'positividade tóxica'],
  [/gratid[aã]o (sempre|é tudo)/i, 'positividade tóxica'],
  [/n[aã]o (fique|fiquem) triste/i, 'positividade tóxica'],
  // Promessas terapêuticas (ética do CFP)
  [/\bcur(a|ar|ado|ada|as)\b/i, 'promessa de cura'],
  [/\bgarant(e|ia|ido|ida|imos)\b/i, 'promessa de resultado'],
  [/vai passar\b/i, 'promessa de resultado'],
  [/nunca mais (vai )?(sofrer|sentir)/i, 'promessa de resultado'],
  [/em \d+ (sess[oõ]es|dias|semanas)/i, 'promessa de resultado'],
  [/\bliberte-se\b/i, 'promessa de resultado'],
  // Citações inventadas: os pensadores são o filtro, não autores das frases
  [/(disse|escreveu|afirmou|ensinou que)[^.]{0,40}\b(frankl|schaeffer|heschel|van til|calvino|kuyper)\b/i, 'citação atribuída a autor'],
  [/["“][^"”]{10,}["”]\s*[—–-]\s*(viktor frankl|frankl|francis schaeffer|schaeffer|abraham heschel|heschel|cornelius van til|van til)/i, 'citação atribuída a autor'],
];

const PENSADORES = /\b(schaeffer|heschel|van til)\b/i;

/** Confere uma frase. Devolve a lista de motivos (vazia = passou no filtro). */
export function checarFrase(texto, { credit = '' } = {}) {
  const t = String(texto || '').trim();
  const motivos = [];
  if (t.length < 15) motivos.push('frase genérica ou curta demais');
  for (const [re, motivo] of PROIBIDOS) if (re.test(t)) motivos.push(motivo);
  // O app não credita frases a Schaeffer, Heschel ou Van Til: eles orientam o filtro, não assinam as frases
  if (PENSADORES.test(credit) || (PENSADORES.test(t) && /["“”]/.test(t))) motivos.push('frase creditada a um pensador do filtro');
  return [...new Set(motivos)];
}

export const passaNoFiltro = (texto, opts) => checarFrase(texto, opts).length === 0;

/** Texto do filtro para o prompt do Frankie (IA) */
export const FILTRO_PROMPT = `FILTRO DOS PENSADORES (vale para toda frase que você criar; reescreva a frase até ela passar nas quatro perguntas):
${PERGUNTAS.map((p, i) => `${i + 1}. ${p}`).join('\n')}
Nunca escreva: autoajuda vazia ("acredite em você", "você pode tudo", "sua melhor versão"), positividade tóxica ("pense positivo", "tudo vai dar certo"), relativismo ("sua verdade"), culto ao eu ("você é suficiente", "a resposta está dentro de você"), linguagem de universo, energia ou vibração, promessas terapêuticas (cura, garantia, "vai passar") nem frases genéricas que serviriam para qualquer marca.
As frases são originais. Nunca atribua a Schaeffer, Heschel, Frankl ou Van Til palavras que eles não escreveram e não copie trechos de obras deles. Eles são o critério, não a assinatura.
Linguagem acolhedora, simples e curta, própria do Instagram de uma psicóloga cristã.`;
