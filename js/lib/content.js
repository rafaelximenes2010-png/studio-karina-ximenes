import { LEGACY, LEGACY_TAGS } from './legacy.js';

// Banco de conteúdo ORIGINAL para as artes. Diretrizes éticas aplicadas:
// sem promessa de cura, sem diagnóstico, sem citações atribuídas a autores (apenas "inspirado em"),
// linguagem serena e reflexiva. Base cristã reformada: Deus é o ponto de partida e Cristo é o centro.
// As referências bíblicas são paráfrases conferidas ("cf."). EMDR e divulgação profissional ficam separados da mensagem de fé.
// Revisão profissional antes de publicar é sempre recomendada.

export const CATEGORIES = [
  { id: 'reflexoes', label: 'Reflexões', tags: '#fécristã #filosofiacristã #reflexão #coramdeo' },
  { id: 'minhas', label: 'Minhas reflexões', tags: '#reflexão #fécristã #karinaximenes' },
  { id: 'logoterapia', label: 'Sentido da vida', tags: '#sentidodavida #fécristã #filosofiacristã #viktorfrankl' },
  { id: 'emocional', label: 'Vida emocional', tags: '#fécristã #esperança #descanso #salmos' },
  { id: 'relacoes', label: 'Relacionamentos', tags: '#relacionamentos #família #fécristã #graça' },
  { id: 'neuro', label: 'Corpo e mente', tags: '#criação #cérebro #hábitos #fécristã' },
  { id: 'psicoeducacao', label: 'Listas práticas', tags: '#vidacristã #sabedoria #cuidado #fécristã' },
  { id: 'emdr', label: 'EMDR', tags: '#emdr #trauma #psicoterapia #reprocessamento' },
  { id: 'espiritualidade', label: 'Fé cristã reformada', tags: '#fécristã #graça #fereformada #solideogloria' },
  { id: 'datas', label: 'Datas comemorativas', tags: '#fécristã #esperança #conscientização' },
  { id: 'divulgacao', label: 'Divulgação profissional', tags: '#psicóloga #psicoterapia #atendimentopsicológico #terapia' },
];

const P = (cat, text, extra = {}) => ({ cat, text, ...extra });

const RAW = [
  // ---------------- Reflexões ----------------
  P('reflexoes', 'Antes de perguntar quem sou, preciso perguntar de quem sou.', { id: 'reflexoes-r01', credit: 'cf. Romanos 14:8' }),
  P('reflexoes', 'Não entender tudo não é fracasso. É ser criatura diante de um Deus que conhece por inteiro.', { id: 'reflexoes-r02', credit: 'cf. 1 Coríntios 13:12' }),
  P('reflexoes', 'Você sustenta tantas coisas. Mas quem sustenta você? Em Cristo, tudo subsiste.', { id: 'reflexoes-r03', credit: 'cf. Colossenses 1:17' }),
  P('reflexoes', 'A verdade não nasce em nós. Ela nos encontra, e tem um nome: Cristo.', { id: 'reflexoes-r04', credit: 'cf. João 14:6' }),
  P('reflexoes', 'O coração não é um espelho limpo. Quem o conhece por inteiro é Deus.', { id: 'reflexoes-r05', credit: 'cf. Jeremias 17:9-10' }),
  P('reflexoes', 'Pausar não é desistir. É lembrar que o mundo continua de pé sem a nossa vigília.', { id: 'reflexoes-r06', credit: 'cf. Salmo 127:2' }),
  P('reflexoes', 'O que chamamos de acaso, a fé aprende a chamar de providência.', { id: 'reflexoes-r07', credit: 'cf. Provérbios 16:33' }),
  P('reflexoes', 'Você não é o seu pior dia. Em Cristo, a última palavra sobre você é graça.', { id: 'reflexoes-r08', credit: 'cf. Romanos 8:1' }),
  P('reflexoes', 'Crescer é descobrir, sem desespero, que não somos o centro. Cristo é.', { id: 'reflexoes-r09', credit: 'cf. João 3:30' }),
  P('reflexoes', 'Toda pergunta sobre o sentido da vida é, no fundo, uma pergunta sobre Deus.', { id: 'reflexoes-r10', credit: 'cf. Eclesiastes 3:11' }),
  P('reflexoes', 'Há dias de florescer e dias de criar raízes. Quem dá o crescimento é Deus.', { id: 'reflexoes-r11', credit: 'cf. 1 Coríntios 3:7' }),
  P('reflexoes', 'Procuramos dentro de nós um descanso que só existe fora de nós.', { id: 'reflexoes-r12', credit: 'cf. Mateus 11:28' }),
  P('reflexoes', 'Começar de novo não depende da nossa força. As misericórdias do Senhor chegaram antes da manhã.', { id: 'reflexoes-r13', credit: 'cf. Lamentações 3:22-23' }),
  P('reflexoes', 'Pensar também é um ato de humildade: o temor do Senhor é o princípio do conhecimento.', { id: 'reflexoes-r14', credit: 'cf. Provérbios 1:7' }),
  P('reflexoes', 'Mudar de ideia pode ser sabedoria, quando é a verdade que nos corrige.', { id: 'reflexoes-r15', credit: 'cf. Provérbios 12:1' }),
  P('reflexoes', 'Toda pessoa que passa por você carrega a imagem de Deus. Não existe gente comum.', { id: 'reflexoes-r16', credit: 'cf. Gênesis 1:27' }),
  // ---------------- Sentido da vida (Logoterapia lida à luz da fé) ----------------
  P('logoterapia', 'Viktor Frankl ensinou que o sentido se descobre, não se inventa. A fé acrescenta: ele se descobre porque foi dado.', { id: 'logoterapia-r01', credit: 'cf. Colossenses 1:16' }),
  P('logoterapia', 'Perguntamos "por quê?" e, às vezes, só ouvimos silêncio. A cruz não explica toda dor, mas mostra que Deus não ficou longe dela.', { id: 'logoterapia-r02', credit: 'cf. Isaías 53:4' }),
  P('logoterapia', 'O "para quê?" da vida tem uma resposta antiga: glorificar a Deus e alegrar-se nele para sempre.', { id: 'logoterapia-r03', credit: 'Breve Catecismo de Westminster, pergunta 1 · cf. 1 Coríntios 10:31' }),
  P('logoterapia', 'Não escolhemos todas as circunstâncias. Mas nenhuma delas nos separa do amor de Deus que está em Cristo.', { id: 'logoterapia-r04', credit: 'cf. Romanos 8:38-39' }),
  P('logoterapia', 'A liberdade não é viver sem Senhor. É pertencer àquele que nos fez livres.', { id: 'logoterapia-r05', credit: 'cf. João 8:36' }),
  P('logoterapia', 'A vida nos faz perguntas todos os dias. Respondemos diante de Deus, e não diante do vazio.', { id: 'logoterapia-r06', credit: 'cf. 2 Coríntios 5:9-10' }),
  P('logoterapia', 'O sofrimento não é bom em si. Mas, nas mãos de Deus, também não é inútil.', { id: 'logoterapia-r07', credit: 'cf. Romanos 5:3-5' }),
  P('logoterapia', 'Só encontra a vida quem deixa de fazer de si mesmo o seu sentido.', { id: 'logoterapia-r08', credit: 'cf. Mateus 16:25' }),
  P('logoterapia', 'O vazio não é o fim da história. Pode ser a sede que aponta para a água viva.', { id: 'logoterapia-r09', credit: 'cf. João 4:14' }),
  P('logoterapia', 'O trabalho simples de hoje tem peso eterno quando é feito para o Senhor.', { id: 'logoterapia-r10', credit: 'cf. Colossenses 3:23' }),
  P('logoterapia', 'Você não é apenas o que lhe aconteceu. Em Cristo, você é nova criação.', { id: 'logoterapia-r11', credit: 'cf. 2 Coríntios 5:17' }),
  P('logoterapia', 'Sentido não é felicidade constante. É saber a quem pertencem os dias difíceis.', { id: 'logoterapia-r12', credit: 'cf. Salmo 31:15' }),
  P('logoterapia', 'Buscamos algo maior que nós porque fomos feitos por alguém maior que nós.', { id: 'logoterapia-r13', credit: 'cf. Atos 17:27-28' }),
  P('logoterapia', 'A dignidade de uma pessoa não depende do que ela produz. Vem de quem a criou.', { id: 'logoterapia-r14', credit: 'cf. Salmo 8:4-5' }),
  P('logoterapia', 'Nem tudo sai como esperamos. E nada sai das mãos de Deus.', { id: 'logoterapia-r15', credit: 'cf. Romanos 8:28' }),
  P('logoterapia', 'A esperança cristã não é otimismo. É confiança em alguém que venceu a morte.', { id: 'logoterapia-r16', credit: 'cf. 1 Pedro 1:3' }),
  P('logoterapia', 'Fomos feitos para boas obras que Deus preparou antes de nós. Vocação é caminhar nelas.', { id: 'logoterapia-r17', credit: 'cf. Efésios 2:10' }),
  P('logoterapia', 'Se tudo é passageiro, o que permanece? O mundo passa; quem faz a vontade de Deus permanece.', { id: 'logoterapia-r18', credit: 'cf. 1 João 2:17' }),
  P('logoterapia', 'Três perguntas sobre o sentido', { id: 'logoterapia-r19', credit: 'cf. Romanos 11:36', title: 'Três perguntas sobre o sentido', items: ['Diante de quem eu vivo?', 'A quem posso servir com o que recebi?', 'O que Cristo já fez que eu ainda tento conquistar?'] }),
  // ---------------- Vida emocional ----------------
  P('emocional', 'A ansiedade pergunta: "e se?". A fé não apaga a pergunta, mas entrega a resposta a quem cuida de nós.', { id: 'emocional-r01', credit: 'cf. 1 Pedro 5:7' }),
  P('emocional', 'Sentir medo não é falta de fé. O salmista disse que confiaria em Deus justamente quando tivesse medo.', { id: 'emocional-r02', credit: 'cf. Salmo 56:3' }),
  P('emocional', 'Jesus chorou. Nossas lágrimas não ofendem a Deus.', { id: 'emocional-r03', credit: 'cf. João 11:35' }),
  P('emocional', 'Por que descansar parece tão difícil? Talvez porque esquecemos que só Deus não dorme.', { id: 'emocional-r04', credit: 'cf. Salmo 121:4' }),
  P('emocional', 'O limite não é um defeito da criatura. É parte de como Deus a fez.', { id: 'emocional-r05', credit: 'cf. Salmo 103:14' }),
  P('emocional', 'Pedir ajuda não diminui a fé. Deus também cuida de nós pelas mãos de outros.', { id: 'emocional-r06', credit: 'cf. Gálatas 6:2' }),
  P('emocional', 'Há tristezas que as palavras não alcançam. O Espírito intercede por nós também nelas.', { id: 'emocional-r07', credit: 'cf. Romanos 8:26' }),
  P('emocional', 'Você pode levar a Deus a oração que ainda não sabe organizar. Os salmos também começaram assim.', { id: 'emocional-r08', credit: 'cf. Salmo 13:1' }),
  P('emocional', 'Comparar caminhadas cansa. Cada um presta contas a Deus, e não ao olhar dos outros.', { id: 'emocional-r09', credit: 'cf. Gálatas 6:4-5' }),
  P('emocional', 'A culpa diz: "pague". O evangelho anuncia: está consumado.', { id: 'emocional-r10', credit: 'cf. João 19:30' }),
  P('emocional', 'A paz que Cristo dá não depende de tudo estar resolvido.', { id: 'emocional-r11', credit: 'cf. João 14:27' }),
  P('emocional', 'Conversar com a própria alma é antigo: "por que estás abatida?". O salmista pergunta e, em seguida, espera em Deus.', { id: 'emocional-r12', credit: 'cf. Salmo 42:5' }),
  P('emocional', 'Cuidar do corpo também é gratidão. Ele não é nosso por conquista; é dom confiado.', { id: 'emocional-r13', credit: 'cf. 1 Coríntios 6:19-20' }),
  P('emocional', 'Deus não despreza o coração quebrantado. Ele se aproxima.', { id: 'emocional-r14', credit: 'cf. Salmo 34:18' }),
  P('emocional', 'O cansaço de Elias foi recebido com sono, pão e água. Deus conhece a nossa medida.', { id: 'emocional-r15', credit: 'cf. 1 Reis 19:5-8' }),
  P('emocional', 'Você pode estar cansado sem estar abandonado.', { id: 'emocional-r16', credit: 'cf. Isaías 40:29-31' }),
  // ---------------- Relacionamentos ----------------
  P('relacoes', 'Amamos porque fomos amados primeiro. Nenhum vínculo precisa carregar o peso de ser Deus.', { id: 'relacoes-r01', credit: 'cf. 1 João 4:19' }),
  P('relacoes', 'Perdoar não é dizer que não doeu. É lembrar quanto nos foi perdoado.', { id: 'relacoes-r02', credit: 'cf. Efésios 4:32' }),
  P('relacoes', 'Escutar é uma forma de humildade: o outro também tem algo que eu não vejo.', { id: 'relacoes-r03', credit: 'cf. Tiago 1:19' }),
  P('relacoes', 'O amor paciente não nasce do temperamento. É fruto do Espírito.', { id: 'relacoes-r04', credit: 'cf. Gálatas 5:22-23' }),
  P('relacoes', 'Dizer a verdade sem amor fere. Amar sem verdade ilude. Em Cristo, as duas andam juntas.', { id: 'relacoes-r05', credit: 'cf. Efésios 4:15' }),
  P('relacoes', 'Família não é perfeição. É um lugar onde pecadores aprendem a viver da graça.', { id: 'relacoes-r06', credit: 'cf. Colossenses 3:13' }),
  P('relacoes', 'Ninguém foi feito para caminhar só. Antes de qualquer solidão humana, Deus já dizia que ela não era boa.', { id: 'relacoes-r07', credit: 'cf. Gênesis 2:18' }),
  P('relacoes', 'A palavra branda não é fraqueza. É força governada pela sabedoria.', { id: 'relacoes-r08', credit: 'cf. Provérbios 15:1' }),
  P('relacoes', 'Um amigo de verdade não substitui Deus. Ele nos ajuda a lembrar dele.', { id: 'relacoes-r09', credit: 'cf. Provérbios 17:17' }),
  P('relacoes', 'Servir não é se apagar. É seguir aquele que, sendo Senhor, lavou os pés dos seus.', { id: 'relacoes-r10', credit: 'cf. João 13:14' }),
  P('relacoes', 'O maior amor já foi demonstrado. É dele que os nossos amores pequenos aprendem.', { id: 'relacoes-r11', credit: 'cf. João 15:13' }),
  P('relacoes', 'Que o seu "sim" seja sim, e o seu "não" seja não. A verdade também protege os vínculos.', { id: 'relacoes-r12', credit: 'cf. Mateus 5:37' }),
  P('relacoes', 'Quem busca aprovação de todos vive sem descanso. O olhar que nos define é o de Deus.', { id: 'relacoes-r13', credit: 'cf. Gálatas 1:10' }),
  P('relacoes', 'Alegrar-se com quem se alegra e chorar com quem chora: a presença também é teologia.', { id: 'relacoes-r14', credit: 'cf. Romanos 12:15' }),
  // ---------------- Corpo, cérebro e criação ----------------
  P('neuro', 'O cérebro forma novas conexões ao longo da vida. Fomos criados capazes de aprender, e a graça também nos ensina a viver.', { id: 'neuro-r01', credit: 'cf. Tito 2:11-12' }),
  P('neuro', 'O sono ajuda a memória e as emoções. Deitar e dormir também é confessar que Deus continua acordado.', { id: 'neuro-r02', credit: 'cf. Salmo 4:8' }),
  P('neuro', 'Hábitos se formam pela repetição. A pergunta é: a quem servem as nossas repetições?', { id: 'neuro-r03', credit: 'cf. Romanos 6:16' }),
  P('neuro', 'A atenção é limitada. Por isso, aquilo que contemplamos vai, aos poucos, nos formando.', { id: 'neuro-r04', credit: 'cf. 2 Coríntios 3:18' }),
  P('neuro', 'Mexer o corpo costuma fazer bem ao humor. Corpo e alma foram feitos pelo mesmo Deus.', { id: 'neuro-r05', credit: 'cf. Salmo 139:14' }),
  P('neuro', 'Dar nome ao que sentimos pode aliviar a sua força. Os salmos fazem isso diante de Deus.', { id: 'neuro-r06', credit: 'cf. Salmo 62:8' }),
  P('neuro', 'O estresse contínuo desgasta corpo e mente. Até no ritmo da criação, Deus incluiu o descanso.', { id: 'neuro-r07', credit: 'cf. Êxodo 20:8-11' }),
  P('neuro', 'Fazer tudo ao mesmo tempo divide a atenção. Maria escolheu uma só coisa: ouvir o Senhor.', { id: 'neuro-r08', credit: 'cf. Lucas 10:41-42' }),
  P('neuro', 'Agradecer educa o olhar. A gratidão não cria o bem: reconhece de onde ele veio.', { id: 'neuro-r09', credit: 'cf. Tiago 1:17' }),
  P('neuro', 'Respirar devagar ajuda a acalmar o corpo. Cada fôlego lembra quem dá a vida.', { id: 'neuro-r10', credit: 'cf. Atos 17:25' }),
  P('neuro', 'Telas antes de dormir roubam descanso. Terminar o dia em oração devolve a noite a Deus.', { id: 'neuro-r11', credit: 'cf. Salmo 63:6' }),
  P('neuro', 'Estudar o cérebro é ler uma parte da criação. A maravilha não explica a si mesma: aponta para o Autor.', { id: 'neuro-r12', credit: 'cf. Salmo 19:1' }),
  // ---------------- Listas práticas (carrosséis) ----------------
  P('psicoeducacao', 'Quando a ansiedade chega', { id: 'psicoeducacao-r01', credit: 'cf. Mateus 6:34', title: 'Quando a ansiedade chega', items: ['Dê nome ao que pesa, diante de Deus', 'Respire devagar: o seu fôlego é dom', 'Cuide só do dia de hoje', 'Conte a alguém de confiança', 'Se persistir, procure também ajuda profissional'] }),
  P('psicoeducacao', 'Como terminar o dia em paz', { id: 'psicoeducacao-r02', credit: 'cf. Salmo 4:8', title: 'Como terminar o dia em paz', items: ['Afaste as telas mais cedo', 'Agradeça por três dádivas de hoje', 'Confesse e descanse no perdão', 'Entregue a Deus o que ficou por fazer'] }),
  P('psicoeducacao', 'Como acompanhar quem sofre', { id: 'psicoeducacao-r03', credit: 'cf. Romanos 12:15', title: 'Como acompanhar quem sofre', items: ['Esteja perto antes de explicar', 'Escute sem corrigir a dor', 'Ore com a pessoa, se ela quiser', 'Ofereça ajuda concreta', 'Incentive o cuidado de saúde quando for preciso'] }),
  P('psicoeducacao', 'O que a fé não exige de você', { id: 'psicoeducacao-r04', credit: 'cf. 2 Coríntios 12:9', title: 'O que a fé não exige de você', items: ['Fingir que está tudo bem', 'Entender todos os motivos de Deus', 'Carregar tudo sem ajuda', 'Nunca sentir tristeza', 'A fé olha para Cristo, não para a própria força'] }),
  P('psicoeducacao', 'Limites à luz da criação', { id: 'psicoeducacao-r05', credit: 'cf. Êxodo 20:8-11', title: 'Limites à luz da criação', items: ['Só Deus é infinito', 'Dizer "não" pode ser honestidade', 'Descansar é mandamento, não prêmio', 'Servir por amor, não por medo', 'O que falta em nós não falta em Cristo'] }),
  P('psicoeducacao', 'Cuidar do que Deus confiou', { id: 'psicoeducacao-r06', credit: 'cf. 1 Coríntios 6:19-20', title: 'Cuidar do que Deus confiou', items: ['O corpo: sono, alimento e movimento', 'A mente: verdade e silêncio', 'Os vínculos: presença e perdão', 'O tempo: trabalho e descanso', 'A alma: Palavra, oração e igreja'] }),
  P('psicoeducacao', 'Cansaço: perguntas honestas', { id: 'psicoeducacao-r07', credit: 'cf. Mateus 11:28-30', title: 'Cansaço: perguntas honestas', items: ['Estou descansando ou só parando?', 'O que tento provar, e a quem?', 'Quem pode dividir este peso comigo?', 'Preciso de avaliação de saúde?', 'O que Cristo já carregou por mim?'] }),
  P('psicoeducacao', 'Como ler um salmo quando faltam palavras', { id: 'psicoeducacao-r08', credit: 'cf. Salmo 42:5', title: 'Como ler um salmo quando faltam palavras', items: ['Leia devagar, em voz alta', 'Repare no que o salmista sente', 'Note para onde ele volta o olhar', 'Faça da oração dele a sua', 'Fique um minuto em silêncio'] }),
  P('psicoeducacao', 'Ensinar as crianças a falar do que sentem', { id: 'psicoeducacao-r09', credit: 'cf. Marcos 10:14', title: 'Ensinar as crianças a falar do que sentem', items: ['Dê nome à emoção junto com elas', 'Acolha antes de corrigir', 'Mostre que Deus ouve também o choro', 'Peça perdão quando você errar', 'Ore com palavras simples'] }),
  P('psicoeducacao', 'Luto: chorar com esperança', { id: 'psicoeducacao-r10', credit: 'cf. 1 Tessalonicenses 4:13', title: 'Luto: chorar com esperança', items: ['Chorar não é falta de fé', 'Cada pessoa tem o seu tempo', 'A saudade pode virar oração', 'Aceite companhia e ajuda', 'Em Cristo, a morte não tem a última palavra'] }),
  P('psicoeducacao', 'Decidir com sabedoria', { id: 'psicoeducacao-r11', credit: 'cf. Tiago 1:5', title: 'Decidir com sabedoria', items: ['Peça sabedoria a Deus', 'Examine a Palavra no seu contexto', 'Ouça conselheiros maduros', 'Pergunte o que serve ao próximo', 'Decida e descanse na providência'] }),
  // ---------------- Fé cristã reformada ----------------
  P('espiritualidade', 'Deus não entra no fim da nossa história como consolo. Ele é o princípio de todas as coisas.', { id: 'espiritualidade-r01', credit: 'cf. Gênesis 1:1' }),
  P('espiritualidade', 'Em Cristo estão escondidos todos os tesouros da sabedoria. Conhecer é, antes de tudo, conhecê-lo.', { id: 'espiritualidade-r02', credit: 'cf. Colossenses 2:3' }),
  P('espiritualidade', 'Graça é ser amado antes de merecer. Cristo morreu por nós quando ainda éramos pecadores.', { id: 'espiritualidade-r03', credit: 'cf. Romanos 5:8' }),
  P('espiritualidade', 'Nada escapa à providência de Deus. Nem o pardal que cai, nem a noite que você atravessa.', { id: 'espiritualidade-r04', credit: 'cf. Mateus 10:29-31' }),
  P('espiritualidade', 'O Bom Pastor não promete ausência de vales. Promete presença neles.', { id: 'espiritualidade-r05', credit: 'cf. Salmo 23:4' }),
  P('espiritualidade', 'Conhecer a Deus e conhecer a si mesmo são saberes ligados. A criatura só se entende diante do Criador.', { id: 'espiritualidade-r06', credit: 'Inspirado em João Calvino, Institutas · cf. Salmo 36:9' }),
  P('espiritualidade', 'Para Cornelius Van Til, a razão não cria a verdade: procura compreender o que Deus já conhece.', { id: 'espiritualidade-r07', credit: 'Paráfrase de uma ideia de Cornelius Van Til · cf. Provérbios 1:7' }),
  P('espiritualidade', 'O nosso conhecimento é limitado e dependente. Ainda assim pode ser verdadeiro, porque Deus se revela.', { id: 'espiritualidade-r08', credit: 'cf. Deuteronômio 29:29' }),
  P('espiritualidade', 'Soli Deo Gloria: só a Deus a glória, também no trabalho que ninguém vê.', { id: 'espiritualidade-r09', credit: 'cf. 1 Coríntios 10:31' }),
  P('espiritualidade', 'Coram Deo: toda a vida acontece diante de Deus. Também a parte que ninguém aplaude.', { id: 'espiritualidade-r10', credit: 'cf. Salmo 139:7-8' }),
  P('espiritualidade', 'A fé não é a força com que seguramos a Deus. É a mão vazia que recebe Cristo.', { id: 'espiritualidade-r11', credit: 'cf. Efésios 2:8-9' }),
  P('espiritualidade', 'Se Deus é por nós, a acusação perdeu o seu tribunal.', { id: 'espiritualidade-r12', credit: 'cf. Romanos 8:31-34' }),
  P('espiritualidade', 'A salvação não é prêmio para os fortes. É o resgate dos que não podiam se salvar.', { id: 'espiritualidade-r13', credit: 'cf. Lucas 19:10' }),
  P('espiritualidade', 'A cruz mostra o peso do pecado e a medida do amor.', { id: 'espiritualidade-r14', credit: 'cf. 1 João 4:10' }),
  P('espiritualidade', 'A ressurreição não é uma metáfora de recomeço. É o fundamento de todo recomeço.', { id: 'espiritualidade-r15', credit: 'cf. 1 Coríntios 15:20' }),
  P('espiritualidade', 'Nossa mente também precisa de redenção. Ela é renovada, dia a dia, pela verdade.', { id: 'espiritualidade-r16', credit: 'cf. Romanos 12:2' }),
  P('espiritualidade', 'A beleza não explica a si mesma. Ela aponta para quem a fez.', { id: 'espiritualidade-r17', credit: 'cf. Salmo 19:1' }),
  P('espiritualidade', 'Até o comum tem um Autor. Nada é pequeno quando é recebido com gratidão.', { id: 'espiritualidade-r18', credit: 'cf. 1 Timóteo 4:4-5' }),
  P('espiritualidade', 'Antes de ser vista por alguém, eu já era conhecida por Deus.', { id: 'espiritualidade-r19', credit: 'cf. Salmo 139:1' }),
  P('espiritualidade', 'Esperar em Deus não é ficar parado. É caminhar sem fingir que controlamos o caminho.', { id: 'espiritualidade-r20', credit: 'cf. Provérbios 16:9' }),
  P('espiritualidade', 'Orar não informa a Deus. Ensina o coração a depender dele.', { id: 'espiritualidade-r21', credit: 'cf. Mateus 6:8' }),
  P('espiritualidade', 'A Palavra não ilumina a estrada inteira de uma vez. É lâmpada para os pés.', { id: 'espiritualidade-r22', credit: 'cf. Salmo 119:105' }),
  P('espiritualidade', 'Somos peregrinos. A saudade de casa também é uma forma de fé.', { id: 'espiritualidade-r23', credit: 'cf. Hebreus 11:13-16' }),
  P('espiritualidade', 'Um dia, Deus enxugará toda lágrima. A dor é real, mas não é eterna.', { id: 'espiritualidade-r24', credit: 'cf. Apocalipse 21:4' }),
  P('espiritualidade', 'Quem começou a boa obra em nós não a deixará pela metade.', { id: 'espiritualidade-r25', credit: 'cf. Filipenses 1:6' }),
  P('espiritualidade', 'Fomos feitos por Deus e para Deus. Fora dele, até o muito é pouco.', { id: 'espiritualidade-r26', credit: 'cf. Romanos 11:36' }),
  // ---------------- Datas comemorativas ----------------
  P('datas', 'Janeiro Branco: antes de perguntar "como estou?", lembre diante de quem você está. Deus nos conhece por inteiro.', { id: 'datas-r01', credit: 'cf. Salmo 139:23', month: 1, campaign: 'Janeiro Branco' }),
  P('datas', 'Janeiro Branco: a mente também é criação de Deus. Cuidar dela, com a ajuda necessária, é zelar por um dom.', { id: 'datas-r02', credit: 'cf. Marcos 12:30', month: 1, campaign: 'Janeiro Branco' }),
  P('datas', 'Janeiro Branco: metas mudam com o ano. Aquele que nos sustenta não muda.', { id: 'datas-r03', credit: 'cf. Hebreus 13:8', month: 1, campaign: 'Janeiro Branco' }),
  P('datas', 'Ano novo não pede uma nova versão perfeita de você. Em Cristo, a novidade é graça antes de ser meta.', { id: 'datas-r04', credit: 'cf. 2 Coríntios 5:17', month: 1, day: 1, campaign: 'Ano novo' }),
  P('datas', 'Dia Internacional da Mulher: a dignidade da mulher não é concessão de ninguém. Ela traz a imagem de Deus.', { id: 'datas-r05', credit: 'cf. Gênesis 1:27', month: 3, day: 8, campaign: 'Dia Internacional da Mulher' }),
  P('datas', '2 de abril, Conscientização do Autismo: cada pessoa é obra admirável de Deus. Respeito e inclusão começam aí.', { id: 'datas-r06', credit: 'cf. Salmo 139:14', month: 4, day: 2, campaign: 'Conscientização do Autismo' }),
  P('datas', 'Dia Mundial da Saúde: corpo e mente são dons confiados por Deus. Cuidar deles também é gratidão.', { id: 'datas-r07', credit: 'cf. 1 Coríntios 6:19-20', month: 4, day: 7, campaign: 'Dia Mundial da Saúde' }),
  P('datas', '18 de maio, Luta Antimanicomial: nenhum sofrimento apaga a imagem de Deus em alguém. Cuidado pede liberdade e dignidade.', { id: 'datas-r08', credit: 'cf. Gênesis 1:27', month: 5, day: 18, campaign: 'Luta Antimanicomial' }),
  P('datas', 'Deus comparou o seu consolo ao de uma mãe. Que as mães também sejam cuidadas hoje. Feliz Dia das Mães.', { id: 'datas-r09', credit: 'cf. Isaías 66:13', month: 5, weekday: [0, 2], campaign: 'Dia das Mães' }),
  P('datas', 'O amor não busca apenas o próprio interesse. Ele aprende com Cristo a se doar. Feliz Dia dos Namorados.', { id: 'datas-r10', credit: 'cf. 1 Coríntios 13:4-5', month: 6, day: 12, campaign: 'Dia dos Namorados' }),
  P('datas', 'Cristo chamou os seus de amigos. Toda amizade fiel é um sinal pequeno dessa graça.', { id: 'datas-r11', credit: 'cf. João 15:15', month: 7, day: 20, campaign: 'Dia do Amigo' }),
  P('datas', 'Agosto Lilás: violência não é amor nem vontade de Deus. Quem agride fere alguém feito à imagem dele. Denuncie: 180.', { id: 'datas-r12', credit: 'cf. Salmo 11:5', month: 8, campaign: 'Agosto Lilás' }),
  P('datas', 'Todo pai é limitado. O Pai do céu não é. Que a sua compaixão ensine a nossa presença. Feliz Dia dos Pais.', { id: 'datas-r13', credit: 'cf. Salmo 103:13', month: 8, weekday: [0, 2], campaign: 'Dia dos Pais' }),
  P('datas', 'Agosto Lilás: palavras também ferem. A fé nunca pede que alguém suporte violência em silêncio. Ligue 180.', { id: 'datas-r14', credit: 'cf. Provérbios 12:18', month: 8, campaign: 'Agosto Lilás' }),
  P('datas', '27 de agosto, Dia do Psicólogo: ouvir alguém com respeito é reconhecer uma dignidade que não fomos nós que demos.', { id: 'datas-r15', credit: 'cf. Gênesis 1:27', month: 8, day: 27, campaign: 'Dia do Psicólogo' }),
  P('datas', 'Setembro Amarelo: a sua vida tem valor porque vem de Deus. Se a dor está grande demais, fale com alguém. CVV: 188, 24 horas.', { id: 'datas-r16', credit: 'cf. Salmo 139:13-14', month: 9, campaign: 'Setembro Amarelo' }),
  P('datas', 'Setembro Amarelo: pergunte "como você está?" e fique para ouvir. Carregar o peso do outro é lei de Cristo. Apoio: CVV 188.', { id: 'datas-r17', credit: 'cf. Gálatas 6:2', month: 9, campaign: 'Setembro Amarelo' }),
  P('datas', 'Setembro Amarelo: sofrer não é falta de fé, e buscar tratamento não é falta de confiança em Deus. Procure ajuda. CVV: 188.', { id: 'datas-r18', credit: 'cf. Salmo 34:18', month: 9, campaign: 'Setembro Amarelo' }),
  P('datas', 'Você não está sozinho. Deus está perto de quem tem o coração quebrantado, e há pessoas prontas para ouvir. CVV: 188, ligação gratuita.', { id: 'datas-r19', credit: 'cf. Salmo 34:18', month: 9, day: 10, campaign: 'Prevenção do Suicídio' }),
  P('datas', '10 de outubro, Dia Mundial da Saúde Mental: a mente cansada também é cuidada por Deus, muitas vezes por meio de pessoas.', { id: 'datas-r20', credit: 'cf. 2 Coríntios 7:6', month: 10, day: 10, campaign: 'Dia Mundial da Saúde Mental' }),
  P('datas', 'Outubro Rosa: o corpo é obra de Deus. Fazer os exames em dia é cuidar do que ele confiou.', { id: 'datas-r21', credit: 'cf. 1 Coríntios 6:19-20', month: 10, campaign: 'Outubro Rosa' }),
  P('datas', 'Outubro Rosa: um diagnóstico assusta. Deus não solta a mão de quem atravessa o vale, e ninguém deveria atravessá-lo só.', { id: 'datas-r22', credit: 'cf. Salmo 23:4', month: 10, campaign: 'Outubro Rosa' }),
  P('datas', 'Jesus recebeu as crianças sem pressa. Que elas encontrem em nós a mesma acolhida. Feliz Dia das Crianças.', { id: 'datas-r23', credit: 'cf. Marcos 10:14', month: 10, day: 12, campaign: 'Dia das Crianças' }),
  P('datas', 'Novembro Azul: Davi foi rei, guerreiro e chorou diante de Deus. Homens também podem pedir ajuda.', { id: 'datas-r24', credit: 'cf. Salmo 6:6', month: 11, campaign: 'Novembro Azul' }),
  P('datas', 'Novembro Azul: a força do homem não está em nunca precisar. A graça basta, e a fraqueza pode ser dita.', { id: 'datas-r25', credit: 'cf. 2 Coríntios 12:9', month: 11, campaign: 'Novembro Azul' }),
  P('datas', 'Novembro Azul: não somos donos do corpo, somos cuidadores dele. Consultas em dia também são zelo.', { id: 'datas-r26', credit: 'cf. 1 Coríntios 6:19-20', month: 11, campaign: 'Novembro Azul' }),
  P('datas', 'Dezembro é tempo de balanço. A nossa conta não fecha pelo que fizemos, mas pelo que Cristo fez.', { id: 'datas-r27', credit: 'cf. Tito 3:5', month: 12, campaign: 'Fim de ano' }),
  P('datas', 'Natal: o Verbo se fez carne e habitou entre nós. Deus não mandou apenas uma mensagem. Ele veio.', { id: 'datas-r28', credit: 'cf. João 1:14', month: 12, day: 25, campaign: 'Natal' }),
  P('datas', 'Fim de ano: olhe para trás e conte as misericórdias. Até aqui nos ajudou o Senhor.', { id: 'datas-r29', credit: 'cf. 1 Samuel 7:12', month: 12, campaign: 'Fim de ano' }),
  // ---------------- EMDR (informação técnica, sem mistura com fé; só entra quando a Karina escolhe) ----------------
  P('emdr', 'EMDR é uma abordagem de psicoterapia que ajuda a reprocessar memórias perturbadoras.', { id: 'emdr-081', credit: 'Psicoeducação sobre EMDR' }),
  P('emdr', 'O EMDR é recomendado pela Organização Mundial da Saúde para o tratamento do estresse pós-traumático.', { id: 'emdr-082', credit: 'OMS, diretrizes de 2013' }),
  P('emdr', 'No EMDR, a memória não é apagada: ela passa a ser lembrada com menos perturbação.', { id: 'emdr-083', credit: 'Psicoeducação sobre EMDR' }),
  P('emdr', 'EMDR significa Eye Movement Desensitization and Reprocessing: dessensibilização e reprocessamento por movimentos oculares.', { id: 'emdr-084' }),
  P('emdr', 'O processo de EMDR segue fases estruturadas, com preparação e segurança antes de acessar memórias difíceis.', { id: 'emdr-085' }),
  P('emdr', 'Estimulação bilateral pode ser feita com movimentos oculares, toques alternados ou sons.', { id: 'emdr-086', credit: 'Psicoeducação sobre EMDR' }),
  P('emdr', 'EMDR não é hipnose: você permanece consciente e no controle durante toda a sessão.', { id: 'emdr-087' }),
  P('emdr', 'Trauma não é só o que aconteceu, mas o que ficou guardado sem ser processado.', { id: 'emdr-088' }),
  P('emdr', 'O EMDR deve ser conduzido por profissional habilitado e com formação específica.', { id: 'emdr-089' }),
  P('emdr', 'Como o EMDR funciona', { id: 'emdr-090', title: 'Como o EMDR funciona', items: ['Histórico e planejamento', 'Preparação e recursos de estabilização', 'Reprocessamento com estimulação bilateral', 'Integração e reavaliação'] }),
  P('emdr', 'Memórias difíceis podem ser reprocessadas. Com segurança e cuidado, o passado deixa de invadir o presente com a mesma força.', { id: 'emdr-091', credit: 'Psicoeducação sobre EMDR' }),
  P('emdr', 'No EMDR, também fortalecemos recursos internos: lugar seguro, pessoas de apoio e memórias de cuidado.', { id: 'emdr-092', credit: 'Psicoeducação sobre EMDR' }),
  P('emdr', 'EMDR e sentido de vida podem caminhar juntos: aliviar o peso do trauma abre espaço para novos propósitos.', { id: 'emdr-093' }),
  P('emdr', 'Sinais de que uma memória ainda não foi processada', { id: 'emdr-094', title: 'Quando uma memória ainda dói', items: ['Lembranças intrusivas', 'Reações intensas a gatilhos', 'Evitação de lugares ou assuntos', 'Sensação de perigo constante'] }),
  // ---------------- Divulgação profissional (só entra quando a Karina escolhe) ----------------
  P('divulgacao', 'Psicoterapia é um espaço seguro para compreender sua história e construir novos caminhos.', { id: 'divulgacao-147' }),
  P('divulgacao', 'Atendimento psicológico com escuta, ética e base científica. Agende sua conversa inicial.', { id: 'divulgacao-148' }),
  P('divulgacao', 'Abordagens: Logoterapia, EMDR e psicoterapia baseada em evidências.', { id: 'divulgacao-149' }),
  P('divulgacao', 'Atendimento presencial e on-line, com sigilo e acolhimento.', { id: 'divulgacao-150' }),
  P('divulgacao', 'Cada pessoa é única. O cuidado também deve ser.', { id: 'divulgacao-151' }),
  P('divulgacao', 'Pessoas, histórias e recomeços: é para isso que existe a psicoterapia.', { id: 'divulgacao-152' }),
  P('divulgacao', 'Sua saúde emocional merece um espaço só seu. Vamos conversar?', { id: 'divulgacao-153' }),
  P('divulgacao', 'Psicóloga Karina Ximenes: cuidado humano com fundamento científico.', { id: 'divulgacao-154' }),
  P('divulgacao', 'Como funciona o atendimento', { id: 'divulgacao-155', title: 'Como funciona o atendimento', items: ['Contato inicial e acolhimento', 'Primeira sessão de escuta', 'Combinados do processo terapêutico', 'Acompanhamento com sigilo e ética'] }),
];

export const PHRASES = RAW;

/** Reflexões escritas pela Karina (armazenadas no aparelho) entram no banco e têm prioridade na programação */
export function registerCustomPhrases(list = []) {
  for (let i = PHRASES.length - 1; i >= 0; i--) if (PHRASES[i].custom) PHRASES.splice(i, 1);
  for (const c of list) if (c.active !== false && c.text?.trim()) PHRASES.push({ id: c.id, cat: c.cat || 'minhas', text: c.text.trim(), title: c.items?.length ? c.title : undefined, items: c.items?.length ? c.items : undefined, credit: c.credit || undefined, custom: true });
}

export const byCategory = (cat) => PHRASES.filter((p) => p.cat === cat);
export const phraseById = (id) => PHRASES.find((p) => p.id === id) || LEGACY.find((p) => p.id === id);

// Desenvolvimento da legenda: pressuposto, fundamento em Cristo e repouso. A frase da arte é a pergunta ou a tese.
const DEVELOP = {
  reflexoes: [
    'Costumamos procurar em nós mesmos a medida de tudo. Mas a criatura só se entende diante do Criador.\n\nEm Cristo, a identidade deixa de ser uma obra a terminar. Ela é recebida, e por isso podemos descansar.',
    'Há uma ideia escondida em quase toda pressa: a de que tudo depende de nós.\n\nMas todas as coisas subsistem em Cristo. Quem é sustentado por ele pode trabalhar, parar e recomeçar em paz.',
    'Pensar com seriedade é admitir que não começamos do zero: vivemos num mundo que Deus fez e conhece.\n\nPor isso a verdade não é um peso a inventar. É um dom a receber, e Cristo é o seu centro.',
  ],
  logoterapia: [
    'Quando o sentido depende só de nós, ele muda conforme o dia.\n\nSe todas as coisas foram criadas em Cristo e para ele, o sentido vem antes das nossas perguntas. Hoje, basta responder com fidelidade ao que está diante de nós.',
    'Viktor Frankl percebeu que o ser humano procura sentido mesmo na dor. A fé cristã pergunta de onde vem essa procura.\n\nFomos feitos por Deus e para Deus. Em Cristo, essa busca encontra um rosto.',
  ],
  emocional: [
    'É comum pensar que quem crê não deveria sentir tanto. Os salmos mostram outra coisa: a dor também pode ser dita diante de Deus.\n\nCristo conhece o sofrimento por dentro. Nele, somos acolhidos sem precisar fingir. Se o peso persistir, buscar ajuda também é cuidado.',
    'Muitas vezes medimos a fé pela ausência de fraqueza.\n\nO evangelho começa em outro lugar: na graça de Cristo para quem não dá conta. Hoje, leve a Deus o que pesa e conte também a alguém de confiança.',
  ],
  relacoes: [
    'Esperamos dos outros, às vezes, o que só Deus pode dar. Então o vínculo fica pesado demais.\n\nEm Cristo, fomos amados primeiro. Quem recebe esse amor pode oferecer presença, verdade e perdão, sem aceitar a violência como se fosse amor.',
    'Um relacionamento não vive de pessoas perfeitas.\n\nCristo se aproximou de nós pela graça. É dela que aprendemos a escutar, reparar e recomeçar, um gesto de cada vez.',
  ],
  neuro: [
    'Conhecer como o corpo funciona não diminui o mistério da vida. Descrever um mecanismo não é o mesmo que explicar por que existimos.\n\nO corpo é criação de Deus, e em Cristo tudo subsiste. Cuidar dele, com atenção e limites, é uma forma de gratidão.',
  ],
  psicoeducacao: [
    'Nenhum desses passos compra a paz. Eles são modos simples de viver o que já recebemos.\n\nCristo nos sustenta também nos dias em que não conseguimos cumprir a lista. Comece por um.',
  ],
  espiritualidade: [
    'Deus não é um enfeite no fim da nossa história. Ele é o princípio, e por isso as outras coisas fazem sentido.\n\nEm Cristo, esse Deus se fez próximo. Hoje, podemos viver diante dele com reverência e descanso.',
    'A fé reformada começa por uma confissão simples: não somos a fonte de nós mesmos.\n\nTudo vem de Deus, é sustentado por Cristo e volta para a sua glória. Aí está o nosso repouso. Soli Deo Gloria.',
  ],
};
const developFor = (p) => { const list = DEVELOP[p.cat]; if (!list || p.legacy || p.custom || p.generated) return ''; return list[[...p.id].reduce((h, c) => h + c.charCodeAt(0), 0) % list.length]; };

export function captionFor(p, { signature = 'Karina Ximenes | Psicóloga' } = {}) {
  const cat = CATEGORIES.find((c) => c.id === p.cat);
  const body = p.items ? `${p.title}\n\n${p.items.map((it) => `• ${it}`).join('\n')}` : p.text;
  const credit = p.credit ? `\n\n${p.credit}.` : '';
  const develop = developFor(p) ? `\n\n${developFor(p)}` : '';
  const cta = p.cat === 'divulgacao' ? '\n\n📩 Agende pelo link da bio.' : '\n\n💬 Salve este post e compartilhe com quem precisa ler isso hoje.';
  return `${body}${develop}${credit}${cta}\n\n${signature}\n\n${(p.legacy ? LEGACY_TAGS[p.cat] : cat?.tags) || ''}`.trim();
}


/** A legenda ainda é a gerada pelo app para esta frase? (a assinatura pode ter mudado) */
export function isOriginalCaption(caption, p) {
  const [head, tail] = captionFor(p, { signature: '\u0000' }).split('\u0000');
  const c = String(caption || '');
  return c.startsWith(head) && c.endsWith(tail) && !c.slice(head.length, c.length - tail.length).includes('\n\n');
}
