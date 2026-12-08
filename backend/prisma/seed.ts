import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding expanded GG News editorial database (25 stories)...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. Editorial Team & Admin accounts
  const admin = await prisma.user.upsert({
    where: { email: 'admin@nexuswire.gg' },
    update: { name: 'Lucas Andrade', password: hashedPassword, role: 'ADMIN' },
    create: {
      email: 'admin@nexuswire.gg',
      name: 'Lucas Andrade',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin@coreloopnews.com' },
    update: { name: 'Redação GG News', password: hashedPassword, role: 'ADMIN' },
    create: {
      email: 'admin@coreloopnews.com',
      name: 'Redação GG News',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin@ggnews.com.br' },
    update: { name: 'Redação GG News', password: hashedPassword, role: 'ADMIN' },
    create: {
      email: 'admin@ggnews.com.br',
      name: 'Redação GG News',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  const editorReviews = await prisma.user.upsert({
    where: { email: 'marina@ggnews.com.br' },
    update: { name: 'Marina Costa', password: hashedPassword, role: 'AUTHOR' },
    create: {
      email: 'marina@ggnews.com.br',
      name: 'Marina Costa',
      password: hashedPassword,
      role: 'AUTHOR',
    },
  });

  const editorTech = await prisma.user.upsert({
    where: { email: 'rafael@ggnews.com.br' },
    update: { name: 'Rafael Moura', password: hashedPassword, role: 'AUTHOR' },
    create: {
      email: 'rafael@ggnews.com.br',
      name: 'Rafael Moura',
      password: hashedPassword,
      role: 'AUTHOR',
    },
  });

  const editorWorld = await prisma.user.upsert({
    where: { email: 'camila@ggnews.com.br' },
    update: { name: 'Camila Saito', password: hashedPassword, role: 'AUTHOR' },
    create: {
      email: 'camila@ggnews.com.br',
      name: 'Camila Saito',
      password: hashedPassword,
      role: 'AUTHOR',
    },
  });

  // 2. Editorial & Platform Categories
  const categoriesToCreate = [
    { name: 'Notícias', slug: 'games' },
    { name: 'Reviews', slug: 'reviews' },
    { name: 'Guias', slug: 'guias' },
    { name: 'Lançamentos', slug: 'lancamentos' },
    { name: 'Vídeos', slug: 'videos' },
    { name: 'PlayStation', slug: 'playstation' },
    { name: 'Xbox', slug: 'xbox' },
    { name: 'Nintendo', slug: 'nintendo' },
    { name: 'PC Gaming', slug: 'pc-gaming' },
  ];

  const categoryMap: { [key: string]: any } = {};
  for (const cat of categoriesToCreate) {
    categoryMap[cat.slug] = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name },
      create: cat,
    });
  }

  try {
    await prisma.category.deleteMany({
      where: {
        slug: { in: ['hardware', 'tecnologia', 'esports', 'cyberspace'] },
      },
    });
  } catch {}

  // 3. Site Settings
  const settings = [
    { key: 'site_name', value: 'GG News' },
    {
      key: 'site_description',
      value:
        'Cobertura editorial independente com notícias, análises aprofundadas, guias, trailers e lançamentos do universo dos videogames.',
    },
    { key: 'contact_email', value: 'contato@ggnews.com.br' },
    {
      key: 'social_links',
      value: JSON.stringify([
        { platform: 'twitter', url: 'https://x.com/ggnews' },
        { platform: 'youtube', url: 'https://youtube.com/ggnews' },
        { platform: 'instagram', url: 'https://instagram.com/ggnews' },
        { platform: 'discord', url: 'https://discord.gg/ggnews' },
      ]),
    },
    {
      key: 'footer_links',
      value: JSON.stringify([
        { title: 'Sobre Nós', url: '/sobre' },
        { title: 'Contato', url: '/contato' },
        { title: 'Anuncie Conosco', url: '/anuncie' },
        { title: 'Política de Privacidade', url: '/politica-de-privacidade' },
        { title: 'Termos de Uso', url: '/termos' },
      ]),
    },
  ];

  for (const set of settings) {
    await prisma.setting.upsert({
      where: { key: set.key },
      update: { value: set.value },
      create: set,
    });
  }

  // 4. 25 High-Quality Journalistic Articles (100% Local Offline Cover Images)
  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 3600 * 1000);

  const articlesData = [
    {
      slug: 'gta-6-gameplay-trailer-analise',
      title: 'GTA VI: Simulação Urbana de Leonida, Dupla Protagonista e o Salto Geracional da Rockstar',
      excerpt:
        'De Vice City aos pântanos de Grassrivers: detalhamos a escala inédita de IA, clima dinâmico e mecânicas cooperativas entre Lucia e Jason no lançamento mais aguardado da década.',
      categorySlug: 'games',
      authorId: admin.id,
      publishedAt: hoursAgo(0.5),
      coverImage: '/images/cover-04.jpg',
      viewsCount: 38420,
      content: `
        <p class="lead-text">Grand Theft Auto VI não é apenas o jogo mais aguardado da atual geração — é o projeto sobre o qual toda a indústria de entretenimento calibra seu calendário. Com retorno triunfal a Vice City no estado fictício de Leonida, a Rockstar Games prepara sua simulação de mundo aberto mais densa até hoje.</p>
        <h2>Um Ecossistema Urbano Vivo em Leonida</h2>
        <p>Diferente de mapas vastos porém estáticos, Leonida foi projetada em blocos regionais com identidades distintas: a metrópole litorânea de Vice City, as ilhas conectadas por pontes extensas ao sul, zonas industriais portuárias e os pântanos selvagens de Grassrivers.</p>
        <p>Os sistemas de rotina de NPCs, tráfego dinâmico e eventos emergentes reagem ao horário, às condições meteorológicas extremas — como tempestades tropicais — e às próprias repercussões dos crimes cometidos nas redes sociais dentro do universo do jogo.</p>
        <blockquote>"Cada quarteirão de Vice City foi construído para contar histórias ambientais sem depender de marcadores artificiais no minimapa."</blockquote>
        <h2>Lucia e Jason: Dinâmica de Dupla</h2>
        <p>Pela primeira vez na era moderna da série, a narrativa gira em torno de um casal com habilidades complementares. Jogadores poderão alternar entre Lucia e Jason tanto livremente na exploração quanto em momentos coreografados de assaltos, fugas e negociações de risco.</p>
        <h2>Trailer Oficial Revelado</h2>
        <div class="video-container">
          <iframe src="https://www.youtube.com/embed/QdBZY2fkU-0" title="GTA VI Trailer Oficial" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        <h2>Plataformas e Otimização</h2>
        <p>Confirmado para PlayStation 5 e Xbox Series X|S na estreia, o motor RAGE atualizado utiliza iluminação global por ray tracing e streaming contínuo via SSD para eliminar transições entre ambientes internos e externos.</p>
      `,
    },
    {
      slug: 'the-witcher-4-ciri-protagonista-producao-cd-projekt',
      title: 'The Witcher IV com Ciri Protagonista: CD Projekt Red Detalha Nova Saga e Escolhas Morais',
      excerpt:
        'Em produção total na Unreal Engine 5, novo capítulo acompanha Ciri já formada como bruxa profissional enfrentando monstros inéditos e dilemas sombrios no Norte.',
      categorySlug: 'games',
      authorId: editorWorld.id,
      publishedAt: hoursAgo(2),
      coverImage: '/images/cover-11.jpg',
      viewsCount: 34190,
      content: `
        <p class="lead-text">A nova trilogia do universo The Witcher tem rosto, espada de prata e identidade definidos: Ciri assume oficialmente o protagonismo absoluto de The Witcher IV, inaugurando uma nova era para a CD Projekt Red.</p>
        <h2>Por Que Ciri é a Escolha Natural</h2>
        <p>Diferente de Geralt de Rívia — um veterano cínico com décadas de estrada —, Ciri inicia sua jornada como bruxa em formação de código próprio, permitindo que o jogador molde diretamente sua postura diante de superstições camponesas, intrigas políticas e contratos brutais.</p>
        <h2>Combate com Correntes, Magia e Alquimia</h2>
        <p>Além das duas espadas tradicionais e poções tóxicas, Ciri canaliza energia elemental bruta do ambiente, adicionando mobilidade vertical e controle de grupo inéditos ao combate da franquia.</p>
        <blockquote>"Queremos honrar o final de Wild Hunt sem invalidar as decisões que milhões de jogadores tomaram há quase dez anos."</blockquote>
        <h2>Tecnologia Customizada na Unreal Engine 5</h2>
        <p>Desenvolvido em colaboração direta com engenheiros da Epic Games, o pipeline de folhagem densa e aldeias interativas promete eliminar os gargalos de streaming em mundos abertos gigantescos.</p>
      `,
    },
    {
      slug: 'nintendo-switch-2-jogos-e-detalhes',
      title: 'Nintendo Switch 2: Tudo Sobre Tela Maior, Joy-Con Magnéticos e Retrocompatibilidade',
      excerpt:
        'Sucessor híbrido da Big N aposta em continuidade total da biblioteca atual, salto expressivo de performance portátil e novo Mario Kart com 24 corredores.',
      categorySlug: 'nintendo',
      authorId: editorWorld.id,
      publishedAt: hoursAgo(3.5),
      coverImage: '/images/cover-07.jpg',
      viewsCount: 29840,
      content: `
        <p class="lead-text">Após mais de 145 milhões de unidades vendidas do modelo original, a Nintendo revelou oficialmente a evolução de sua plataforma híbrida: um hardware mais maduro, ergonômico e totalmente integrado ao ecossistema atual.</p>
        <h2>Design Refinado e Encaixe Magnético</h2>
        <p>Os novos controles abandonam os trilhos deslizantes metálicos em favor de um sistema de acoplamento magnético firme com botão dedicado de liberação traseira, além de sensores ópticos que abrem possibilidades inéditas de controle em superfícies planas.</p>
        <h2>Retrocompatibilidade Físico e Digital</h2>
        <p>Tanto cartuchos físicos quanto a biblioteca digital adquirida na eShop do Nintendo Switch original funcionam diretamente no novo console, protegendo anos de coleção dos jogadores.</p>
        <h2>Nova Geração de Exclusivos</h2>
        <p>O primeiro vislumbre de um novo Mario Kart rodando nativamente no aparelho exibiu pistas largas, efeitos volumétricos de poeira e disputas simultâneas para até 24 pilotos.</p>
      `,
    },
    {
      slug: 'ghost-of-yotei-atsu-japao-1603-sucker-punch',
      title: 'Ghost of Yōtei: Conheça Atsu e a Nova Fronteira Selvagem de Hokkaido em 1603',
      excerpt:
        'Três séculos após Jin Sakai, Sucker Punch leva sua direção de arte cinematográfica às planícies geladas ao redor do Monte Yōtei com armas de fogo antigas e katanas duplas.',
      categorySlug: 'playstation',
      authorId: admin.id,
      publishedAt: hoursAgo(5),
      coverImage: '/images/cover-12.jpg',
      viewsCount: 24910,
      content: `
        <p class="lead-text">Em vez de prolongar artificialmente a jornada encerrada em Tsushima, a Sucker Punch optou por um salto temporal corajoso de mais de 300 anos para apresentar Ghost of Yōtei.</p>
        <h2>Ezo em 1603: Uma Terra Sem Lei</h2>
        <p>Situada nas terras ao norte que hoje correspondem a Hokkaido, a região de Ezo no início do período Edo ficava fora do controle centralizado dos xoguns, atraindo mercenários, caçadores de recompensas e foragidos em busca de recomeço.</p>
        <h2>Novo Arsenal: Armas de Mecha e Duas Lâminas</h2>
        <p>A evolução histórica permite que Atsu combine furtividade, kusarigama, katanas duplas e arcabuzes tanegashima, mudando completamente o ritmo dos duelos nas tundras nevadas e campos floridos ao pé do vulcão Yōtei.</p>
      `,
    },
    {
      slug: 'ps5-pro-analise-desempenho-jogos',
      title: 'PlayStation 5 Pro na Prática: Como o PSSR Transforma a Nitidez a 60 FPS',
      excerpt:
        'Colocamos os principais títulos otimizados à prova para medir ganhos reais de reconstrução por IA, Ray Tracing avançado e estabilidade em TVs OLED 120 Hz.',
      categorySlug: 'playstation',
      authorId: editorTech.id,
      publishedAt: hoursAgo(7),
      coverImage: '/images/cover-10.jpg',
      viewsCount: 22400,
      content: `
        <p class="lead-text">Durante a primeira metade da geração, muitos jogadores se viram forçados a escolher entre imagem nítida a 30 quadros ou fluidez a 60 FPS com reconstrução borrada. O PS5 Pro ataca exatamente essa dor.</p>
        <h2>O Salto do Upscaling por Hardware (PSSR)</h2>
        <p>Ao substituir soluções puramente espaciais por aprendizado de máquina dedicado, o PlayStation Spectral Super Resolution preserva geometrias finas como grades, fios de cabelo e vegetação distante em movimento rápido.</p>
        <blockquote>"Final Fantasy VII Rebirth é o caso mais emblemático: o ganho de clareza mantendo 60 FPS cravados muda a percepção visual do mundo aberto."</blockquote>
        <h2>Vale o Upgrade?</h2>
        <p>Para quem joga em telas 4K de grande diagonal com VRR e 120 Hz, a consistência extra nos mais de 80 jogos aprimorados entrega a versão definitiva da biblioteca atual.</p>
      `,
    },
    {
      slug: 'elden-ring-shadow-erdtree-review-completo',
      title: 'Review — Elden Ring: Shadow of the Erdtree Redefine o Padrão de Expansões Modernas',
      excerpt:
        'Com level design vertical brilhante, chefes inesquecíveis e oito novas classes de armas, a FromSoftware entrega uma obra do porte de um jogo completo. Nota: 9.8',
      categorySlug: 'reviews',
      authorId: editorReviews.id,
      publishedAt: hoursAgo(9),
      coverImage: '/images/cover-02.jpg',
      viewsCount: 27350,
      content: `
        <p class="lead-text">Chamar Shadow of the Erdtree apenas de DLC parece injusto diante da densidade geográfica e artística do Reino das Sombras. Hidetaka Miyazaki e sua equipe construíram o mapa mais vertical e interconectado da história do estúdio.</p>
        <h2>Exploração Vertical de Tirar o Fôlego</h2>
        <p>Abismos que parecem meros fundos decorativos revelam rios subterrâneos, jardins ocultos e fortalezas inteiras conectadas por passagens secretas dignas do primeiro Dark Souls.</p>
        <h2>Duelos no Limite da Habilidade</h2>
        <p>Confrontos como Messmer, o Empalador, Rellana e Bayle combinam trilha orquestral apoteótica com padrões exigentes que recompensam domínio total do sistema de Bênçãos da Umbrárvore.</p>
        <h2>Veredito Final — Nota: 9.8 / 10</h2>
        <p>Uma aula magistral de fantasia sombria que consolida Elden Ring no panteão definitivo da história dos videogames.</p>
      `,
    },
    {
      slug: 'death-stranding-2-on-the-beach-clima-extremo-kojima',
      title: 'Death Stranding 2: On the Beach — Desastres Naturais em Tempo Real Mudam Rotas e Combate',
      excerpt:
        'Enchentes repentinas, deslizamentos de rochas e tempestades de areia alteram a topografia do mapa dinamicamente na sequência dirigida por Hideo Kojima.',
      categorySlug: 'games',
      authorId: admin.id,
      publishedAt: hoursAgo(11),
      coverImage: '/images/cover-13.jpg',
      viewsCount: 21340,
      content: `
        <p class="lead-text">Se o primeiro Death Stranding transformou o ato de caminhar por terrenos acidentados em mecânica principal, On the Beach adiciona uma variável imprevisível: a própria terra se transforma diante dos olhos de Sam Bridges.</p>
        <h2>Terreno Dinâmico na Decima Engine</h2>
        <p>Rios transbordam durante tempestades levando pontes recém-construídas, enquanto tremores sísmicos abrem novas fendas e bloqueiam estradas pavimentadas pela comunidade assíncrona.</p>
        <h2>Mais Liberdade Furtiva e Tática</h2>
        <p>Jogadores agora podem tirar a mochila pesada das costas antes de entrar em acampamentos hostis, ganhando agilidade imediata para abordagens furtivas ou confrontos diretos.</p>
      `,
    },
    {
      slug: 'astro-bot-review-completo-ps5',
      title: 'Review — Astro Bot é Pura Magia e um dos Melhores Jogos de Plataforma da Década',
      excerpt:
        'A Team Asobi transforma cada fase em uma aula de design criativo, uso brilhante do DualSense e celebração apaixonada dos videogames. Nota: 9.6',
      categorySlug: 'reviews',
      authorId: editorReviews.id,
      publishedAt: hoursAgo(13),
      coverImage: '/images/cover-06.jpg',
      viewsCount: 18750,
      content: `
        <p class="lead-text">Astro Bot expande a fórmula encantadora de Astro's Playroom em mais de oitenta planetas repletos de física inventiva, segredos bem escondidos e homenagens carinhosas a trinta anos de história dos games.</p>
        <h2>Criatividade Mecânica Sem Repetição</h2>
        <p>Esponjas gigantes que absorvem rios inteiros, ratos miniaturizados que exploram fechaduras por dentro e manipulação temporal mantêm um sorriso constante no rosto do início aos créditos.</p>
        <h2>O Uso Definitivo do DualSense</h2>
        <p>Cada superfície — vidro, areia, neve fofa, metal magnetizado ou chuva — possui assinatura tátil e sonora própria no controle sem fio.</p>
        <h2>Veredito Final — Nota: 9.6 / 10</h2>
        <p>Um clássico instantâneo de plataforma 3D que lembra a todos por que nos apaixonamos por videogames.</p>
      `,
    },
    {
      slug: 'doom-the-dark-ages-combate-escudo-serra-id-software',
      title: 'DOOM: The Dark Ages Troca Acrobacias Aéreas por Combate Brutal de Escudo-Serra e Mechas',
      excerpt:
        'Prelúdio medieval techno-gótico transforma o Slayer em um tanque imparável com aparos perfeitos, mangual de ferro e batalhas colossais contra titãs.',
      categorySlug: 'xbox',
      authorId: editorTech.id,
      publishedAt: hoursAgo(15),
      coverImage: '/images/cover-14.jpg',
      viewsCount: 17890,
      content: `
        <p class="lead-text">Se DOOM Eternal era um caça a jato exigindo malabarismos aéreos constantes, a id Software define DOOM: The Dark Ages como um tanque de guerra blindado marchando pelo campo de batalha.</p>
        <h2>A Revolução da Shield Saw</h2>
        <p>O novo escudo com lâminas giratórias permite bloquear projéteis pesados, rebater energia esverdeada de volta às hordas demoníacas e ser arremessado para estraçalhar armaduras à distância usando apenas um gatilho.</p>
        <h2>Estreia Day One Multiplataforma</h2>
        <p>Com lançamento simultâneo no Xbox Series X|S (incluindo Game Pass Day One), PC e PlayStation 5, o jogo também inclui sliders inéditos de velocidade de projéteis e janela de parry.</p>
      `,
    },
    {
      slug: 'guia-elden-ring-shadow-erdtree-preparar-build',
      title: 'Guia Completo — Como Preparar Sua Build e Encontrar Fragmentos em Shadow of the Erdtree',
      excerpt:
        'Passo a passo essencial para dominar o Reino das Sombras: nível ideal, Bênçãos da Umbrárvore, melhores talismãs defensivos e novas categorias de armas.',
      categorySlug: 'guias',
      authorId: editorReviews.id,
      publishedAt: hoursAgo(17),
      coverImage: '/images/cover-15.jpg',
      viewsCount: 23420,
      content: `
        <p class="lead-text">Entrar no Reino das Sombras sem preparação adequada pode transformar até personagens de nível 150 em alvos frágeis. Este guia reúne os pilares essenciais para equilibrar dano e sobrevivência desde a primeira hora.</p>
        <h2>Pré-requisitos e Nível Recomendado</h2>
        <p>Para acessar o conteúdo da expansão, derrote <strong>Radahn, o Flagelo Estelar</strong> em Caelid e <strong>Mohg, Lorde do Sangue</strong> no Palácio de Mohgwyn. Recomendamos iniciar entre os níveis 130 e 150, com 55 a 60 pontos em Vitalidade.</p>
        <h2>Como Funcionam os Fragmentos da Umbrárvore</h2>
        <p>Os <strong>Fragmentos da Umbrárvore</strong> aumentam percentualmente o ataque e a absorção de dano dentro das áreas da expansão, sendo muito mais importantes que subir níveis comuns com runas.</p>
        <h3>Onde Encontrar os Primeiros Fragmentos</h3>
        <ul>
          <li><strong>Igreja da Consolação:</strong> Dois fragmentos logo ao sul da Planície das Sepulturas.</li>
          <li><strong>Cruzes de Miquella:</strong> Sempre inspecione o brilho dourado ao lado dos novos locais de graça.</li>
          <li><strong>Sombras com Potes Brilhantes:</strong> Elimine-as rápido antes que desapareçam no chão.</li>
        </ul>
        <h2>Melhores Talismãs Defensivos para Chefes</h2>
        <ul>
          <li><strong>Escudo Grande com Brasão de Dragão:</strong> Mitigação física indispensável contra combos longos.</li>
          <li><strong>Tartaruga de Duas Cabeças:</strong> Regeneração acelerada de vigor para rolagens consecutivas.</li>
          <li><strong>Trança Dourada:</strong> Redução máxima contra dano sagrado nos chefes finais.</li>
        </ul>
        <h2>Novas Armas Recomendadas</h2>
        <p>Teste a <strong>Milady</strong> (Espada Grande Leve) com a Cinza da Guerra Postura Alada para encaixar contra-ataques velozes e elegantes.</p>
      `,
    },
    {
      slug: 'monster-hunter-wilds-ecossistema-dinamico-capcom',
      title: 'Monster Hunter Wilds Impulsiona Nova Fase da Capcom com Caçadas Contínuas sem Loading',
      excerpt:
        'Transições instantâneas entre acampamento e deserto vivo, montaria Seikret com duas armas e tempestades de raios elevam a escala da franquia.',
      categorySlug: 'games',
      authorId: editorWorld.id,
      publishedAt: hoursAgo(19),
      coverImage: '/images/cover-16.jpg',
      viewsCount: 19680,
      content: `
        <p class="lead-text">Monster Hunter Wilds leva a filosofia introduzida em World ao seu ápice natural: um mundo contínuo onde aldeias, acampamentos temporários e biomas hostis coexistem sem telas de carregamento.</p>
        <h2>Troca de Armas na Montaria Seikret</h2>
        <p>Carregar uma segunda arma no alforje da montaria permite começar a caçada com um Fuzilarco à distância e trocar para uma Grande Espada assim que o monstro tiver suas feridas expostas pelo novo Modo Foco.</p>
        <h2>Clima Trifásico nos Biomas</h2>
        <p>Cada região alterna entre períodos de escassez brutal, tempestades extremas e abundância exuberante, mudando completamente quais predadores dominam a cadeia alimentar.</p>
      `,
    },
    {
      slug: 'metaphor-refantazio-review-analise',
      title: 'Review — Metaphor: ReFantazio Consagra o Novo Auge dos RPGs da Atlus',
      excerpt:
        'Dos criadores de Persona 5, uma fantasia política madura com sistema de Arquétipos viciante, interface estilosa e elenco memorável. Nota: 9.4',
      categorySlug: 'reviews',
      authorId: editorReviews.id,
      publishedAt: hoursAgo(21),
      coverImage: '/images/cover-05.jpg',
      viewsCount: 15840,
      content: `
        <p class="lead-text">Metaphor: ReFantazio combina a gestão estratégica de calendário que consagrou a Atlus com um mundo de alta fantasia politicamente tenso e combate híbrido extremamente ágil.</p>
        <h2>Combate Híbrido e Sistema de Arquétipos</h2>
        <p>Eliminar inimigos menores em tempo real antes de iniciar batalhas táticas por turnos contra ameaças maiores elimina o desgaste do grinding tradicional e valoriza a preparação da equipe.</p>
        <h2>Direção Artística Inconfundível</h2>
        <p>Cada menu é uma peça de design editorial em movimento, acompanhada por coros épicos que elevam a corrida pelo trono de Euchronia.</p>
        <h2>Veredito Final — Nota: 9.4 / 10</h2>
        <p>Um RPG monumental que se firma como o novo terceiro pilar da Atlus ao lado de Persona e Shin Megami Tensei.</p>
      `,
    },
    {
      slug: 'metroid-prime-4-beyond-gameplay-samus-viewros',
      title: 'Metroid Prime 4: Beyond — Poderes Psíquicos de Samus e Exploração Clássica em 60 FPS',
      excerpt:
        'Retro Studios mostra domínio técnico com atmosfera alienígena densa no planeta Viewros, scanner ágil e novas habilidades mentais para manipular feixes.',
      categorySlug: 'nintendo',
      authorId: editorWorld.id,
      publishedAt: hoursAgo(24),
      coverImage: '/images/cover-17.jpg',
      viewsCount: 16380,
      content: `
        <p class="lead-text">Após anos de espera silenciosa, a Retro Studios provou que a essência solitária e atmosférica de Metroid Prime permanece intacta em Beyond.</p>
        <h2>Novas Habilidades Psíquicas em Viewros</h2>
        <p>Isolada nas selvas bioluminescentes do planeta misterioso Viewros, Samus Aran adquire artefatos que lhe permitem controlar a trajetória de disparos carregados e ativar mecanismos ancestrais à distância.</p>
        <h2>Fluidez Impecável</h2>
        <p>Fiel à tradição da trilogia original, a aventura prioriza resposta imediata de mira a 60 quadros por segundo constantes e trilha sonora hipnótica.</p>
      `,
    },
    {
      slug: 'black-myth-wukong-review-tecnica',
      title: 'Review — Black Myth: Wukong Entrega Combate Visceral e Direção de Arte Monumental',
      excerpt:
        'A jornada inspirada em Jornada ao Oeste impressiona pela variedade absurda de chefes, sistema de posturas ágil e cenários inesquecíveis. Nota: 9.2',
      categorySlug: 'reviews',
      authorId: editorTech.id,
      publishedAt: hoursAgo(27),
      coverImage: '/images/cover-01.jpg',
      viewsCount: 20150,
      content: `
        <p class="lead-text">Desenvolvido pela Game Science na Unreal Engine 5, Black Myth: Wukong é um triunfo de ação e espetáculo mitológico que conquista pelo ritmo agressivo e pela identidade artística única.</p>
        <h2>Oitenta Chefes Memoráveis</h2>
        <p>Poucos títulos na história recente oferecem tamanha variedade de confrontos únicos, alternando duelos marciais técnicos na neve com batalhas colossais dignas de lendas clássicas.</p>
        <h2>Veredito Final — Nota: 9.2 / 10</h2>
        <p>Mesmo com leves limitações de navegação em áreas abertas, Wukong brilha intensamente no combate e na apresentação audiovisual.</p>
      `,
    },
    {
      slug: 'steam-recorde-historico-39-milhoes-jogadores-pc',
      title: 'Steam Ultrapassa Marca Histórica de 39 Milhões de Jogadores Simultâneos no PC',
      excerpt:
        'Crescimento global do PC Gaming, popularização do Steam Deck e lançamentos cooperativos impulsionam novo pico histórico na plataforma da Valve.',
      categorySlug: 'pc-gaming',
      authorId: editorTech.id,
      publishedAt: hoursAgo(30),
      coverImage: '/images/cover-03.jpg',
      viewsCount: 18510,
      content: `
        <p class="lead-text">O ecossistema de jogos para computador vive sua fase mais vibrante: a Steam voltou a quebrar seu próprio recorde mundial de usuários conectados simultaneamente, superando a barreira dos 39 milhões de contas ativas.</p>
        <h2>O Efeito dos Portáteis e Lançamentos Globais</h2>
        <p>Além dos tradicionais líderes competitivos como Counter-Strike 2 e Dota 2, o lançamento simultâneo de grandes RPGs japoneses, sucessos chineses e indies cooperativos manteve mais de 12 milhões de pessoas efetivamente dentro de partidas ao mesmo tempo.</p>
      `,
    },
    {
      slug: 'gears-of-war-e-day-origens-marcus-dom-unreal-5',
      title: 'Gears of War: E-Day Resgata o Terror do Dia da Emergência com Marcus e Dom Jovens',
      excerpt:
        'The Coalition abandona o tom colorido recente para reconstruir o pânico das primeiras horas da invasão Locust em Kalona na Unreal Engine 5.',
      categorySlug: 'xbox',
      authorId: admin.id,
      publishedAt: hoursAgo(33),
      coverImage: '/images/cover-18.jpg',
      viewsCount: 15920,
      content: `
        <p class="lead-text">Quatorze anos antes dos eventos do primeiro Gears of War, a humanidade em Sera não sabia o que espreitava sob o solo. É exatamente nesse choque brutal que Gears of War: E-Day ancora sua narrativa.</p>
        <h2>Locust Como Monstros Temíveis Novamente</h2>
        <p>Segundo a The Coalition, cada Drone Locust volta a ser tratado como uma ameaça física intimidadora em combates claustrofóbicos pelas ruínas urbanas, acompanhando o nascimento da Lancer com motosserra.</p>
      `,
    },
    {
      slug: 'intergalactic-the-heretic-prophet-naughty-dog-ps5',
      title: 'Intergalactic: The Heretic Prophet — Tudo Sobre a Nova Franquia Sci-Fi da Naughty Dog',
      excerpt:
        'Com estética retrofuturista dos anos 80, trilha de Trent Reznor e combate corpo a corpo intenso no planeta Sempiria, estúdio estreia sua primeira IP em uma década.',
      categorySlug: 'playstation',
      authorId: editorWorld.id,
      publishedAt: hoursAgo(36),
      coverImage: '/images/cover-08.jpg',
      viewsCount: 17490,
      content: `
        <p class="lead-text">Em desenvolvimento desde 2020 sob direção de Neil Druckmann, Intergalactic: The Heretic Prophet leva a Naughty Dog para a ficção científica espacial pela primeira vez em sua história moderna.</p>
        <h2>Caçadora de Recompensas em Sempiria</h2>
        <p>Interpretada por Tati Gabrielle, a protagonista Jordan A. Mun fica presa em Sempiria — um planeta isolado de qualquer comunicação externa há seiscentos anos — precisando usar engenhosidade e combate ágil com espada energética para sobreviver.</p>
      `,
    },
    {
      slug: 'xbox-game-pass-novidades-jogos',
      title: 'Calendário de Lançamentos 2026: Os Grandes Jogos Confirmados para PS5, Xbox, Switch 2 e PC',
      excerpt:
        'Organizamos mês a mês as estreias mais quentes confirmadas e as janelas estratégicas das principais publicadoras mundiais para você planejar o ano.',
      categorySlug: 'lancamentos',
      authorId: admin.id,
      publishedAt: hoursAgo(39),
      coverImage: '/images/cover-09.jpg',
      viewsCount: 21190,
      content: `
        <p class="lead-text">Com blockbusters aguardados há quase uma década convergindo na mesma temporada, o calendário de lançamentos promete ser um dos mais disputados da história moderna dos videogames.</p>
        <h2>Principais Janelas Confirmadas</h2>
        <ul>
          <li><strong>Primeiro Semestre:</strong> RPGs japoneses de peso, DOOM: The Dark Ages e grandes atualizações competitivas.</li>
          <li><strong>Meio do Ano:</strong> Aventuras cinematográficas na Decima Engine e lançamentos híbridos da nova geração portátil.</li>
          <li><strong>Segundo Semestre:</strong> GTA VI, Ghost of Yōtei e os principais candidatos a Jogo do Ano.</li>
        </ul>
      `,
    },
    {
      slug: 'cyberpunk-orion-unreal-engine-detalhes',
      title: 'Projeto Orion: Sequência de Cyberpunk 2077 Avança em Produção com Foco em Multidões Reativas',
      excerpt:
        'Estúdio da CD Projekt Red em Boston reúne veteranos de Phantom Liberty para expandir verticalidade urbana e consequências de longo prazo.',
      categorySlug: 'pc-gaming',
      authorId: editorTech.id,
      publishedAt: hoursAgo(43),
      coverImage: '/images/cover-16.jpg',
      viewsCount: 14210,
      content: `
        <p class="lead-text">Com a reputação restaurada após a Atualização 2.0 e a aclamada expansão Phantom Liberty, a CD Projekt Red estrutura o Projeto Orion para realizar a visão mais ambiciosa do universo cyberpunk.</p>
        <h2>Path Tracing de Segunda Geração</h2>
        <p>No PC, o estúdio continua liderando a adoção de iluminação totalmente traçada por raios em parceria com arquiteturas gráficas de nova geração.</p>
      `,
    },
    {
      slug: 'resident-evil-9-capcom-bastidores-re-engine',
      title: 'Próximo Resident Evil: Bastidores Apontam para Evolução da RE Engine em Cenários Abertos',
      excerpt:
        'Após o sucesso de Resident Evil 4 Remake e Village, Capcom prepara o capítulo numerado mais ambicioso da franquia de survival horror.',
      categorySlug: 'games',
      authorId: editorWorld.id,
      publishedAt: hoursAgo(47),
      coverImage: '/images/cover-12.jpg',
      viewsCount: 22610,
      content: `
        <p class="lead-text">Com uma sequência impecável de sucessos críticos e comerciais desde Resident Evil 7, a Capcom trata o nono capítulo numerado como o fechamento e a renovação de toda uma era do survival horror moderno.</p>
        <h2>Exploração Mais Conectada Sem Perder a Tensão</h2>
        <p>A evolução da tecnologia REX (RE neXt Engine) permite zonas interligadas maiores sem sacrificar a iluminação claustrofóbica e o gerenciamento tenso de munição que definem a série.</p>
      `,
    },
    {
      slug: 'guia-otimizacao-pc-gaming-60-120-fps-sem-stutter',
      title: 'Guia Técnico — 7 Ajustes Essenciais para Eliminar Travamentos em Jogos na Unreal Engine 5 no PC',
      excerpt:
        'Aprenda quais configurações realmente pesam na VRAM de placas de 8 GB e 12 GB sem sacrificar a qualidade visual percebida em 1440p e 4K.',
      categorySlug: 'guias',
      authorId: editorTech.id,
      publishedAt: hoursAgo(51),
      coverImage: '/images/cover-14.jpg',
      viewsCount: 16850,
      content: `
        <p class="lead-text">Muitos lançamentos modernos no PC colocam presets "Ultra" que consomem 35% de desempenho em troca de diferenças quase invisíveis em movimento. Veja onde ganhar quadros reais.</p>
        <h2>1. Sombras Globais e Iluminação Lumen</h2>
        <p>Reduzir a Iluminação Global de Épico para Alto costuma liberar até 22% de tempo de GPU mantendo reflexos difusos praticamente idênticos.</p>
        <h2>2. Texturas vs. Capacidade de VRAM</h2>
        <p>Em placas de 8 GB, mantenha texturas em Alto em vez de Ultra para evitar estouro de buffer no barramento PCIe durante giros rápidos de câmera.</p>
        <h2>3. Travamento Inteligente de Frame-Time</h2>
        <p>Limitar a taxa de quadros via driver com margem de 10% na GPU entrega resposta muito mais suave do que oscilar entre 75 e 115 FPS.</p>
      `,
    },
    {
      slug: 'marvels-wolverine-insomniac-combate-ps5',
      title: 'Marvel’s Wolverine no PS5: Insomniac Aposta em Narrativa Madura e Dano Corporal Realista',
      excerpt:
        'Aventura solo de Logan percorrerá locações icônicas como Madripoor e o deserto gelado canadense com foco em combate feroz a curta distância.',
      categorySlug: 'playstation',
      authorId: admin.id,
      publishedAt: hoursAgo(55),
      coverImage: '/images/cover-11.jpg',
      viewsCount: 16120,
      content: `
        <p class="lead-text">Depois de consolidar a trilogia Marvel's Spider-Man como referência em super-heróis nos videogames, a Insomniac Games adota um tom drasticamente mais cru e intimista para contar uma história original de Logan.</p>
        <h2>Fator de Cura Como Mecânica Visual</h2>
        <p>O sistema de combate próximo valoriza agressividade contínua, refletindo impactos em tempo real e a regeneração característica do mutante.</p>
      `,
    },
    {
      slug: 'xbox-studios-foco-rpgs-nova-geracao',
      title: 'Fable, Avowed e Clockwork Revolution: Como o Xbox Construiu Sua Maior Vitrine de RPGs',
      excerpt:
        'Playground Games, Obsidian e inXile lideram uma ofensiva inédita de mundos reativos, humor afiado e escolhas profundas no ecossistema Microsoft.',
      categorySlug: 'xbox',
      authorId: editorReviews.id,
      publishedAt: hoursAgo(60),
      coverImage: '/images/cover-15.jpg',
      viewsCount: 12940,
      content: `
        <p class="lead-text">Poucas publicadoras reuniram tantos estúdios lendários do RPG ocidental sob o mesmo teto quanto o Xbox Game Studios nos últimos anos — e os frutos dessa estratégia começam a chegar em sequência.</p>
        <h2>O Retorno de Albion pela Playground Games</h2>
        <p>Usando a mesma base tecnológica ForzaTech adaptada para fantasia exuberante, o novo Fable combina iluminação de conto de fadas com o humor ácido britânico clássico da série.</p>
      `,
    },
    {
      slug: 'melhores-trailers-showcase-temporada-games',
      title: 'Especial Vídeos: Os 8 Trailers de Gameplay Mais Impressionantes da Temporada de Showcases',
      excerpt:
        'De capturas reais em 4K a revelações surpresa: selecionamos e analisamos quadro a quadro as demonstrações que definiram o ano.',
      categorySlug: 'videos',
      authorId: editorWorld.id,
      publishedAt: hoursAgo(65),
      coverImage: '/images/cover-13.jpg',
      viewsCount: 13310,
      content: `
        <p class="lead-text">Acabou a era dos trailers puramente em CGI que nada diziam sobre o jogo real: os principais estúdios voltaram a exibir gameplay capturado diretamente das plataformas finais.</p>
        <h2>Destaques Técnicos Analisados</h2>
        <p>Entre os momentos mais comentados pela comunidade estão a transição sem cortes de câmera em Ghost of Yōtei, a física de destruição medieval de DOOM: The Dark Ages e a iluminação costeira de Leonida em GTA VI.</p>
      `,
    },
    {
      slug: 'civilization-7-nova-era-estrategia-4x-pc',
      title: 'Civilization VII Reinventa a Estratégia no PC com Sistema de Três Eras e Líderes Flexíveis',
      excerpt:
        'Firaxis Games corrige a fadiga de final de partida dividindo campanhas em capítulos históricos dinâmicos com crises e legados evolutivos.',
      categorySlug: 'pc-gaming',
      authorId: editorReviews.id,
      publishedAt: hoursAgo(70),
      coverImage: '/images/cover-18.jpg',
      viewsCount: 11480,
      content: `
        <p class="lead-text">Todo veterano de Civilization conhece o fenômeno: as primeiras cem rodadas são hipnóticas, mas o final da campanha muitas vezes vira burocracia. Civilization VII ataca esse desafio pela raiz.</p>
        <h2>Evolução Cultural Através das Eras</h2>
        <p>Ao concluir a Antiguidade e a Era das Explorações, seu império atravessa uma crise histórica e evolui para uma nova cultura na era seguinte, mantendo cada ato da partida competitivo e imprevisível.</p>
      `,
    },
  ];

  for (const art of articlesData) {
    await prisma.article.upsert({
      where: { slug: art.slug },
      update: {
        title: art.title,
        excerpt: art.excerpt,
        content: art.content,
        categoryId: categoryMap[art.categorySlug].id,
        authorId: art.authorId,
        publishedAt: art.publishedAt,
        coverImage: art.coverImage,
        viewsCount: art.viewsCount,
        status: 'PUBLISHED',
      },
      create: {
        title: art.title,
        slug: art.slug,
        excerpt: art.excerpt,
        content: art.content,
        categoryId: categoryMap[art.categorySlug].id,
        authorId: art.authorId,
        publishedAt: art.publishedAt,
        coverImage: art.coverImage,
        viewsCount: art.viewsCount,
        status: 'PUBLISHED',
      },
    });
  }

  console.log(`GG News seeded successfully with ${articlesData.length} rich editorial stories!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
