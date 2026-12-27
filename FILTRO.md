# Filtro dos pensadores (frases automáticas)

Pedido do Rafael em 27/12/2026: toda frase gerada automaticamente pelo app passa por um filtro de **Francis Schaeffer, Abraham Heschel, Viktor Frankl e Cornelius Van Til** (e de pensadores na mesma linha).

Os pensadores são o **critério**, não a assinatura. As frases são originais do app ou da Karina. Nunca atribua a eles palavras que não escreveram e não copie trechos das obras deles.

## As quatro perguntas

Uma frase só entra se responder "sim" às quatro (em frases muito curtas, ao menos não pode contrariar nenhuma):

1. **Van Til, nada é neutro.** A frase parte de Deus como fundamento, ou ao menos não põe o eu, o universo ou a "energia" no lugar dEle?
2. **Schaeffer, verdade verdadeira.** A frase é verdadeira, e não só agradável? Trata a pessoa como imagem de Deus, com dignidade que não depende de desempenho, sem negar que a dor e o mal são reais? Tem beleza?
3. **Heschel, maravilha.** A frase olha o cotidiano, o tempo e o outro com reverência, lembrando que o ser humano também é procurado por Deus?
4. **Frankl, sentido.** A frase chama à responsabilidade e ao sentido, à liberdade de atitude diante do sofrimento e ao voltar-se para algo ou alguém além de si, em vez de prometer felicidade?

## O que é barrado

- Autoajuda vazia: "acredite em você", "você pode tudo", "sua melhor versão", "só depende de você".
- Positividade tóxica: "pense positivo", "tudo vai dar certo", "tudo acontece por um motivo".
- Relativismo: "sua verdade", "não existe certo ou errado".
- Culto ao eu: "você é suficiente", "a resposta está dentro de você", "seja a sua prioridade".
- Linguagem de universo, energia, vibração ou manifestação.
- Promessas terapêuticas: cura, garantia, "vai passar", prazos de resultado (ética do CFP).
- Frases genéricas, que serviriam para qualquer marca.

Linguagem: acolhedora, simples e curta, própria do Instagram de uma psicóloga cristã.

## Onde o filtro está

| Onde | O que faz |
|---|---|
| `js/lib/filtro.js` | As quatro perguntas, o texto do filtro para a IA (`FILTRO_PROMPT`) e a lista de padrões proibidos (`checarFrase`). |
| `js/lib/content.js` | Banco de frases revisado pelo filtro. `REVISADAS` guarda o texto antigo das frases trocadas. |
| `js/lib/compose.js` | Fórmulas do modo sem IA, revisadas. |
| `js/lib/weekly.js` | Lote semanal do Frankie: o pedido leva o filtro e frases reprovadas são descartadas. |
| `worker/ai-worker.js` | Prompt do Frankie (IA) com o filtro, para tudo que ele criar. |
| `js/app.js` (`reviseStored`) | Atualiza legenda e título das artes já programadas no aparelho cuja frase foi trocada. |
| `tests/filtro.test.mjs` | Roda a cada push: banco, modo sem IA e comparativos passam no filtro, sem frases repetidas, e o prompt do Frankie traz o filtro. |

## Regras para mexer no banco de frases

- Os ids das frases dependem da posição em `RAW`. **Troque no lugar** e acrescente frases novas **só no final**; nunca apague nem insira no meio.
- Ao trocar uma frase, acrescente o id e o texto antigo em `REVISADAS` e suba `filtroVersao` em `reviseStored` se for uma nova rodada de revisão.
- Ao mudar `FILTRO_PROMPT`, copie o texto novo para `worker/ai-worker.js` (o teste confere).
- As "Minhas reflexões" são da Karina: o filtro não reescreve o que ela escreveu.
