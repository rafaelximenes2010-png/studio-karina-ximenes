// Gerador de frases e textos a partir de um tema livre (funciona sem internet e sem IA).
// Base cristã reformada: Deus é o ponto de partida e Cristo é o centro. Temas técnicos (EMDR, divulgação) ficam sem mensagem de fé.
import { CATEGORIES, PHRASES } from './content.js';

const KEYS = {
  espiritualidade: ['fé', 'fe', 'deus', 'graça', 'oração', 'igreja', 'natal', 'páscoa', 'pascoa', 'esperança', 'perdão', 'cristo', 'jesus', 'bíblia', 'evangelho', 'providência', 'culto', 'salmo'],
  emdr: ['emdr'],
  logoterapia: ['sentido', 'propósito', 'proposito', 'frankl', 'logoterapia', 'sofrimento', 'liberdade', 'vocação', 'missão', 'escolha', 'escolhas', 'responsabilidade'],
  relacoes: ['casamento', 'relacionamento', 'relacionamentos', 'família', 'familia', 'filho', 'filhos', 'filha', 'maternidade', 'paternidade', 'amizade', 'amor', 'namoro', 'pais', 'mãe', 'pai', 'casal', 'adolescência', 'infância', 'limites', 'perdão'],
  neuro: ['cérebro', 'cerebro', 'hábito', 'hábitos', 'sono', 'dopamina', 'celular', 'telas', 'redes', 'foco', 'atenção', 'memória'],
  emocional: ['trauma', 'traumas', 'pânico', 'gatilho', 'gatilhos', 'acidente', 'ansiedade', 'tristeza', 'depressão', 'luto', 'raiva', 'medo', 'culpa', 'burnout', 'estresse', 'cansaço', 'solidão', 'vergonha', 'insegurança', 'perfeccionismo', 'comparação'],
};
const FEM_EXCEPT = ['solidão', 'gratidão', 'mão', 'fé', 'dor', 'paz', 'luz', 'mãe', 'cruz', 'voz', 'vez', 'ordem', 'imagem', 'viagem'];
const MASC_EXCEPT = ['dia', 'mapa', 'problema', 'sistema', 'tema', 'trauma', 'clima', 'planeta', 'pijama', 'drama'];

const norm = (s) => s.normalize('NFC').trim().replace(/\s+/g, ' ');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Artigos e contrações em português para um tema digitado ("ansiedade" → "a ansiedade", "da ansiedade"). */
export function grammar(raw) {
  let t = norm(raw).replace(/[.!?;:]+$/, '');
  t = t.replace(/^(a|o|as|os)\s+/i, '');
  const low = t.toLowerCase();
  const head = low.split(' ')[0];
  const plural = /[^ê]s$/.test(head) && head.length > 3 && !/(ês|is|us)$/.test(head);
  const base = plural ? head.replace(/e?s$/, '') : head;
  let fem = FEM_EXCEPT.includes(base) || (!MASC_EXCEPT.includes(base) && /(a|ade|ção|são|xão|çõ|sõ|xõ|gem|ude|ice|ez)$/.test(base));
  if (base.endsWith('ão') && !FEM_EXCEPT.includes(base) && !/(ção|são|xão)$/.test(base)) fem = false;
  const art = (fem ? 'a' : 'o') + (plural ? 's' : '');
  // O celular põe maiúscula sozinho: só mantém em nomes próprios (Natal, Páscoa, Deus) e siglas
  const PROPER = /^(natal|páscoa|pascoa|deus|jesus|cristo|bíblia|biblia|advento|pentecostes|brasil|recife)$/i;
  const word = /^(emdr|tdah|tea|toc|tag)$/i.test(head) ? t.toUpperCase()
    : PROPER.test(head) ? cap(t) : /^[A-ZÁÉÍÓÚÂÊÔÃÕ][a-zà-ú]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t;
  return {
    t: word, T: cap(word), o: `${art} ${word}`, O: cap(`${art} ${word}`),
    do: `d${art} ${word}`, no: `n${art} ${word}`, ao: (art.startsWith('a') ? 'à' + art.slice(1) : 'a' + art) + ' ' + word,
    plural, fem,
  };
}

export function guessCategory(raw) {
  const words = norm(raw).toLowerCase().split(/[^a-zà-ú0-9]+/);
  if (HARD.test(raw)) return 'emocional';
  for (const [cat, keys] of Object.entries(KEYS)) if (words.some((w) => keys.includes(w))) return cat;
  return 'reflexoes';
}

const GENERAL = [
  (g) => `${g.O} não ${g.plural ? 'têm' : 'tem'} a última palavra sobre você. Cristo tem.`,
  (g) => `Falar sobre ${g.o} diante de Deus não é falta de fé. Os salmos fazem isso.`,
  (g) => `Ninguém precisa atravessar ${g.o} sozinho. Deus também cuida de nós por meio de pessoas.`,
  (g) => `${g.O} ${g.plural ? 'pesam' : 'pesa'}. A graça não nega o peso: ela nos sustenta debaixo dele.`,
  (g) => `Quando o assunto é ${g.t}, acolher vem antes de explicar. Jesus chorou com os seus.`,
  (g) => `Levar ${g.o} a Deus não é fingir calma. É derramar o coração diante dele.`,
  (g) => `Deus não espera que você supere ${g.o} para então se aproximar.`,
  (g) => `${g.O} não ${g.plural ? 'definem' : 'define'} quem você é. Em Cristo, a identidade é recebida, e não conquistada.`,
  (g) => `Diante ${g.do}, um dia de cada vez. O amanhã também pertence a Deus.`,
  (g) => `Buscar ajuda para lidar com ${g.o} também é receber o cuidado de Deus.`,
];
// Temas de violência ou abuso nunca recebem frases que soem como incentivo
const HARD = /(abus|tóxic|toxic|violên|violen|agress|assédio|assedio|traição|traicao|manipula|bullying|vício|vicio|dependência química)/i;
const HARD_PHRASES = [
  (g) => `${g.O} não ${g.plural ? 'são' : 'é'} culpa de quem sofre. Pedir ajuda é um ato de coragem.`,
  (g) => `Reconhecer ${g.o} é o primeiro passo para se proteger.`,
  () => 'Amor de verdade não machuca, não controla e não humilha. Cristo nunca tratou alguém assim.',
  () => 'Você traz a imagem de Deus. Merece segurança, respeito e uma rede de apoio por perto.',
];
// Temas que pedem cuidado (dor, perda, sofrimento); os demais recebem frases luminosas
const DIFFICULT = /(ansiedade|depress|luto|perda|crise|doença|dor\b|separação|divórcio|medo|culpa|vergonha|solidão|tristeza|raiva|burnout|estresse|cansaço|trauma|pânico|insônia|sofrimento|frustra|rejeição|abandono|insegurança|comparação|perfeccionismo)/i;
const POSITIVE = [
  (g) => `Cristo também é Senhor ${g.do}.`,
  (g) => `Em Cristo, ${g.o} ${g.plural ? 'encontram' : 'encontra'} o seu devido lugar.`,
  (g) => `O que ${g.o} ${g.plural ? 'revelam' : 'revela'} sobre aquilo em que ponho a minha confiança?`,
  (g) => `Pensar ${g.no} com seriedade é começar por Deus, e não por nós.`,
  (g) => `Nada é pequeno diante de Deus. Nem ${g.o}.`,
  (g) => `Antes de ter opinião sobre ${g.o}, vale perguntar: o que Deus já disse?`,
  (g) => `A graça de Deus também alcança ${g.o}.`,
  (g) => `Diante ${g.do}, a sabedoria começa pelo temor do Senhor.`,
  (g) => `Que ${g.o} nos ${g.plural ? 'levem' : 'leve'} a agradecer, a confessar ou a pedir. Tudo isso é oração.`,
  (g) => `Falar sobre ${g.o} é falar também do coração, e Deus conhece o nosso por inteiro.`,
  (g) => `Olhar para ${g.o} diante de Deus muda a pergunta: não só "o que eu quero?", mas "a quem eu pertenço?".`,
];
const BY_CAT = {
  logoterapia: [
    (g) => `Nem sempre sabemos por que ${g.o}. Sabemos diante de quem perguntamos.`,
    (g) => `O sentido não nasce ${g.do}. Ele vem de Deus, que nos sustenta também ali.`,
    (g) => `Diante ${g.do}, a pergunta muda: a quem pertence a minha vida?`,
  ],
  espiritualidade: [
    (g) => `Diante ${g.do}, a graça nem sempre nos poupa da dor, mas nos sustenta nela.`,
    (g) => `A fé não apaga ${g.o}; ela nos lembra de quem caminha conosco.`,
    (g) => `Em meio ${g.ao}, Deus continua sendo refúgio e fortaleza.`,
  ],
  relacoes: [
    (g) => `${g.O} se ${g.plural ? 'sustentam' : 'sustenta'} melhor na graça do que na perfeição.`,
    (g) => `${cap(g.no)}, ninguém acerta sempre. Em Cristo, há perdão para recomeçar.`,
    (g) => `Fomos amados primeiro. É daí que aprendemos a viver ${g.o}.`,
  ],
  neuro: [
    (g) => `Entender ${g.o} é olhar com atenção para uma parte do mundo que Deus fez.`,
    (g) => `Aquilo que repetimos nos forma. Sobre ${g.t}, vale perguntar: a quem isso serve?`,
    (g) => `Cuidar ${g.do} também é tratar o corpo como dom, e não como máquina.`,
  ],
  emocional: [
    (g) => `Viver ${g.o} não diminui a fé. Até os salmos choram, perguntam e esperam em Deus.`,
    (g) => `${g.O} ${g.plural ? 'podem' : 'pode'} ser ${g.fem ? 'dita' : 'dito'}${g.plural ? 's' : ''} em oração, sem frases bonitas.`,
    (g) => `Cristo conhece o sofrimento por dentro. Você pode falar com ele sobre ${g.o}.`,
  ],
  reflexoes: [
    (g) => `O que ${g.o} ${g.plural ? 'mostram' : 'mostra'} sobre os limites de quem é criatura?`,
    (g) => `${g.O} não ${g.plural ? 'estão' : 'está'} fora das mãos de Deus.`,
    (g) => `Olhar para ${g.o} com honestidade é mais fácil quando já somos conhecidos por Deus.`,
  ],
};

/** Gera frases, uma lista de cuidados, perguntas para refletir e uma legenda a partir de um tema livre. */
export function composeFromTheme(raw, { cat, context = '' } = {}) {
  const g = grammar(raw);
  const c = cat || guessCategory(raw);
  const hard = HARD.test(raw + ' ' + context);
  const bright = !hard && !DIFFICULT.test(raw + ' ' + context) && !['emocional', 'emdr', 'divulgacao'].includes(c);
  const tech = ['emdr', 'divulgacao'].includes(c); // informação profissional: sem mensagem de fé
  const own = (hard ? HARD_PHRASES : bright ? [...(['relacoes', 'neuro'].includes(c) ? BY_CAT[c] : []), ...POSITIVE] : BY_CAT[c] || BY_CAT.reflexoes).map((f) => f(g));
  const texts = [...own, ...(bright ? [] : GENERAL.filter((_, i) => !hard || [1, 5, 9].includes(i)).map((f) => f(g)))].filter((v, i, a) => a.indexOf(v) === i);
  const id = (i) => `tema-${g.t.toLowerCase().replace(/[^a-z0-9à-ú]+/g, '-')}-${i}`;
  const bank = tech ? PHRASES.filter((p) => p.cat === c && !p.custom) : [];
  const phrases = tech ? bank.filter((p) => !p.items) : texts.map((text, i) => ({ id: id(i), cat: c, text, generated: true }));
  const list = tech ? bank.find((p) => p.items)
    : hard ? { id: id('lista'), cat: 'psicoeducacao', generated: true, title: 'Se você vive isso', text: 'Se você vive isso',
      items: ['A culpa não é sua', 'Conte a alguém de confiança', 'Procure um lugar seguro', 'Peça ajuda: 180 ou, em risco, 190', 'Deus não pede que você suporte violência'] }
    : { id: id('lista'), cat: 'psicoeducacao', generated: true, title: `Quando ${g.o} ${g.plural ? 'pesam' : 'pesa'}`, text: `Quando ${g.o} ${g.plural ? 'pesam' : 'pesa'}`,
      items: ['Dê nome ao que sente, diante de Deus', 'Leia um salmo devagar', 'Conte a alguém de confiança', 'Cuide do sono e do corpo', 'Procure ajuda profissional se persistir'] };
  const questions = tech ? bank.findLast((p) => p.items)
    : hard ? { id: id('perguntas'), cat: 'reflexoes', generated: true, title: 'Perguntas para se proteger', text: 'Perguntas para se proteger',
      items: ['Estou em segurança agora?', 'A quem posso contar?', 'Que ajuda posso procurar hoje?', 'Que culpa não é minha?'] }
    : { id: id('perguntas'), cat: 'reflexoes', generated: true, title: `Perguntas para refletir sobre ${g.o}`, text: `Perguntas para refletir sobre ${g.o}`,
      items: ['Em que tenho posto a minha confiança?', 'O que estou tentando controlar?', 'O que muda se Deus é o ponto de partida?', 'O que Cristo já fez que eu ainda tento conquistar?'] };
  const tag = '#' + g.t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  const tags = (CATEGORIES.find((x) => x.id === c)?.tags || '#psicologia') + ' ' + tag;
  const text = tech ? [
    `Falar sobre ${g.t} com informação clara ajuda a entender o processo e a tirar dúvidas, sem pressa e sem julgamento.`,
    'Cada pessoa tem uma história, e a avaliação é sempre individual.',
    'Salve este post e compartilhe com quem precisa desta informação.',
  ].join(' ') : hard ? [
    `${g.O} ${g.plural ? 'ferem' : 'fere'} alguém que traz a imagem de Deus. Nada disso é vontade dele, nem culpa de quem sofre.`,
    'A fé não pede silêncio diante da violência. Buscar proteção é legítimo e necessário.',
    'Se você vive isso, procure ajuda: você não está sozinho. Em situação de risco, ligue 190 ou 180 (Central de Atendimento à Mulher).',
    'cf. Salmo 11:5.',
  ].join(' ') : bright ? [
    `Costumamos pensar ${g.no} a partir de nós: do que queremos, do que sentimos, do que falta.`,
    'Mas todas as coisas foram criadas em Cristo e para ele. Quando Deus é o ponto de partida, a pergunta muda, e o coração descansa.',
    'Hoje, leve isso a ele em oração, com gratidão e sinceridade.',
    'cf. Colossenses 1:16-17.',
  ].join('\n\n') : [
    `${g.O} ${g.plural ? 'fazem' : 'faz'} parte da vida de muita gente, e quase sempre em silêncio. Às vezes pensamos que a fé deveria nos impedir de sentir.`,
    'Os salmos mostram outro caminho: derramar o coração diante de Deus. Em Cristo, ele não está longe da nossa dor.',
    'Você pode descansar um pouco desse peso hoje. Conte a alguém de confiança e, se persistir, procure também ajuda profissional.',
    'cf. Salmo 62:8.',
  ].join('\n\n');
  // Várias listas e perguntas para os carrosséis não se repetirem
  const mk = (suffix, title, items, cat = 'psicoeducacao') => ({ id: id(suffix), cat, generated: true, title, text: title, items });
  const questionSets = [questions,
    mk('perg-b', 'Antes de dormir, diante de Deus', ['O que pesou hoje?', 'Que misericórdia eu quase não notei?', 'O que preciso confessar?', 'O que posso entregar a Deus esta noite?'], 'reflexoes'),
    mk('perg-c', 'Uma conversa honesta com a alma', ['Por que estou abatido?', 'O que tenho evitado dizer a Deus?', 'Que verdade do evangelho esqueci hoje?', 'Quem pode orar comigo?'], 'reflexoes'),
    mk('perg-d', `Diário: ${g.t}`, [`O que penso sobre ${g.o}?`, 'O que a Palavra diz sobre isso?', 'Onde vejo a graça de Deus aqui?', 'Qual é o próximo passo fiel?'], 'reflexoes')];
  const listSets = [list,
    bright ? mk('lista-b', 'Pequenos hábitos de gratidão', ['Comece o dia com um salmo', 'Faça uma pausa para orar', 'Escreva 3 misericórdias de hoje', 'Agradeça antes de pedir', 'Termine o dia em descanso'])
      : mk('lista-b', 'Quando faltam forças', ['Respire devagar por um minuto', 'Ore com uma frase só', 'Beba água e descanse', 'Fale com alguém de confiança', 'Busque ajuda profissional se persistir']),
    bright ? mk('lista-c', 'Viver o dia diante de Deus', ['Trabalhe como quem serve ao Senhor', 'Escute antes de responder', 'Perdoe com a graça que recebeu', 'Olhe a criação sem pressa', 'Agradeça pelo que é simples'])
      : mk('lista-c', `O que evitar quando ${g.o} ${g.plural ? 'aparecem' : 'aparece'}`, ['Fingir diante de Deus', 'Isolar-se por muito tempo', 'Comparar a sua dor', 'Tratar o cansaço como culpa', 'Desistir de pedir ajuda'])];
  if (tech || hard) { questionSets.length = 1; listSets.length = 1; }
  if (bright) { list.title = `Pensar ${g.no} a partir de Deus`; list.text = list.title; list.items = ['Comece pela pergunta: o que Deus já disse?', 'Reconheça o que é dom', 'Confesse o que virou ídolo', 'Agradeça por algo concreto', 'Escolha um gesto de amor ao próximo']; }
  return { g, bright, questionSets, listSets, theme: g.T, cat: c, phrases, list, questions, caption: `${text}\n\n${tags}`, text };
}
