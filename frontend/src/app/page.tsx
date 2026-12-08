import Link from 'next/link';
import { api, Article } from '@/lib/api';
import ReviewCard from '@/components/ReviewCard';
import MostReadLists from '@/components/MostReadLists';
import MostAnticipatedGames from '@/components/MostAnticipatedGames';
import HomeNewsFeed from '@/components/HomeNewsFeed';
import {
  BRAND,
  PLATFORM_NAV_ITEMS,
  MOST_ANTICIPATED_GAMES,
  estimateReadTime,
  formatViewsCompact,
  getCategoryEditorialStyle,
} from '@/styles/design-tokens';
import {
  ArrowRight,
  Clock,
  Eye,
  Flame,
  BookOpen,
  Award,
  Sparkles,
  ChevronRight,
  Gamepad2,
} from 'lucide-react';

export const revalidate = 60;

const nowIso = new Date().toISOString();
const editorAuthor = (id: number, name: string) => ({
  id,
  name,
  role: 'ADMIN',
});

const FALLBACK_ARTICLES: Article[] = [
  {
    id: 1,
    title: 'GTA VI: Simulação Urbana de Leonida, Dupla Protagonista e o Salto Geracional da Rockstar',
    slug: 'gta-6-gameplay-trailer-analise',
    excerpt:
      'De Vice City aos pântanos de Grassrivers: detalhamos a escala inédita de IA, clima dinâmico e mecânicas cooperativas entre Lucia e Jason.',
    content: '',
    cover_image: '/images/cover-04.jpg',
    views_count: 38420,
    published_at: nowIso,
    status: 'published',
    category_id: 1,
    author_id: 1,
    author: editorAuthor(1, 'Lucas Andrade'),
    category: { id: 1, name: 'Notícias', slug: 'games' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 2,
    title: 'The Witcher IV com Ciri Protagonista: CD Projekt Red Detalha Nova Saga e Escolhas Morais',
    slug: 'the-witcher-4-ciri-protagonista-producao-cd-projekt',
    excerpt:
      'Em produção total na Unreal Engine 5, novo capítulo acompanha Ciri já formada como bruxa profissional enfrentando monstros inéditos.',
    content: '',
    cover_image: '/images/cover-11.jpg',
    views_count: 34190,
    published_at: nowIso,
    status: 'published',
    category_id: 1,
    author_id: 4,
    author: editorAuthor(4, 'Camila Saito'),
    category: { id: 1, name: 'Notícias', slug: 'games' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 3,
    title: 'Nintendo Switch 2: Tudo Sobre Tela Maior, Joy-Con Magnéticos e Retrocompatibilidade',
    slug: 'nintendo-switch-2-jogos-e-detalhes',
    excerpt:
      'Sucessor híbrido da Big N aposta em continuidade total da biblioteca atual, salto expressivo de performance portátil e novo Mario Kart.',
    content: '',
    cover_image: '/images/cover-07.jpg',
    views_count: 29840,
    published_at: nowIso,
    status: 'published',
    category_id: 8,
    author_id: 4,
    author: editorAuthor(4, 'Camila Saito'),
    category: { id: 8, name: 'Nintendo', slug: 'nintendo' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 4,
    title: 'Ghost of Yōtei: Conheça Atsu e a Nova Fronteira Selvagem de Hokkaido em 1603',
    slug: 'ghost-of-yotei-atsu-japao-1603-sucker-punch',
    excerpt:
      'Três séculos após Jin Sakai, Sucker Punch leva sua direção de arte cinematográfica às planícies geladas ao redor do Monte Yōtei.',
    content: '',
    cover_image: '/images/cover-12.jpg',
    views_count: 24910,
    published_at: nowIso,
    status: 'published',
    category_id: 6,
    author_id: 1,
    author: editorAuthor(1, 'Lucas Andrade'),
    category: { id: 6, name: 'PlayStation', slug: 'playstation' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 5,
    title: 'PlayStation 5 Pro na Prática: Como o PSSR Transforma a Nitidez a 60 FPS',
    slug: 'ps5-pro-analise-desempenho-jogos',
    excerpt:
      'Colocamos os principais títulos otimizados à prova para medir ganhos reais de reconstrução por IA, Ray Tracing avançado e estabilidade.',
    content: '',
    cover_image: '/images/cover-10.jpg',
    views_count: 22400,
    published_at: nowIso,
    status: 'published',
    category_id: 6,
    author_id: 3,
    author: editorAuthor(3, 'Rafael Moura'),
    category: { id: 6, name: 'PlayStation', slug: 'playstation' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 6,
    title: 'Review — Elden Ring: Shadow of the Erdtree Redefine o Padrão de Expansões Modernas',
    slug: 'elden-ring-shadow-erdtree-review-completo',
    excerpt:
      'Com level design vertical brilhante, chefes inesquecíveis e oito novas classes de armas, a FromSoftware entrega uma obra colossal. Nota: 9.8',
    content: '',
    cover_image: '/images/cover-02.jpg',
    views_count: 27350,
    published_at: nowIso,
    status: 'published',
    category_id: 2,
    author_id: 2,
    author: editorAuthor(2, 'Marina Costa'),
    category: { id: 2, name: 'Reviews', slug: 'reviews' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 7,
    title: 'Death Stranding 2: On the Beach — Desastres Naturais em Tempo Real Mudam Rotas e Combate',
    slug: 'death-stranding-2-on-the-beach-clima-extremo-kojima',
    excerpt:
      'Enchentes repentinas, deslizamentos de rochas e tempestades de areia alteram a topografia do mapa dinamicamente na sequência de Kojima.',
    content: '',
    cover_image: '/images/cover-13.jpg',
    views_count: 21340,
    published_at: nowIso,
    status: 'published',
    category_id: 1,
    author_id: 1,
    author: editorAuthor(1, 'Lucas Andrade'),
    category: { id: 1, name: 'Notícias', slug: 'games' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 8,
    title: 'Review — Astro Bot é Pura Magia e um dos Melhores Jogos de Plataforma da Década',
    slug: 'astro-bot-review-completo-ps5',
    excerpt:
      'A Team Asobi transforma cada fase em uma aula de design criativo, uso brilhante do DualSense e celebração apaixonada dos videogames. Nota: 9.6',
    content: '',
    cover_image: '/images/cover-06.jpg',
    views_count: 18750,
    published_at: nowIso,
    status: 'published',
    category_id: 2,
    author_id: 2,
    author: editorAuthor(2, 'Marina Costa'),
    category: { id: 2, name: 'Reviews', slug: 'reviews' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 9,
    title: 'DOOM: The Dark Ages Troca Acrobacias Aéreas por Combate Brutal de Escudo-Serra e Mechas',
    slug: 'doom-the-dark-ages-combate-escudo-serra-id-software',
    excerpt:
      'Prelúdio medieval techno-gótico transforma o Slayer em um tanque imparável com aparos perfeitos, mangual de ferro e batalhas colossais.',
    content: '',
    cover_image: '/images/cover-14.jpg',
    views_count: 17890,
    published_at: nowIso,
    status: 'published',
    category_id: 7,
    author_id: 3,
    author: editorAuthor(3, 'Rafael Moura'),
    category: { id: 7, name: 'Xbox', slug: 'xbox' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 10,
    title: 'Guia Completo — Como Preparar Sua Build e Encontrar Fragmentos em Shadow of the Erdtree',
    slug: 'guia-elden-ring-shadow-erdtree-preparar-build',
    excerpt:
      'Passo a passo essencial para dominar o Reino das Sombras: nível ideal, Bênçãos da Umbrárvore, melhores talismãs defensivos e armas.',
    content: '',
    cover_image: '/images/cover-15.jpg',
    views_count: 23420,
    published_at: nowIso,
    status: 'published',
    category_id: 3,
    author_id: 2,
    author: editorAuthor(2, 'Marina Costa'),
    category: { id: 3, name: 'Guias', slug: 'guias' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 11,
    title: 'Monster Hunter Wilds Impulsiona Nova Fase da Capcom com Caçadas Contínuas sem Loading',
    slug: 'monster-hunter-wilds-ecossistema-dinamico-capcom',
    excerpt:
      'Transições instantâneas entre acampamento e deserto vivo, montaria Seikret com duas armas e tempestades de raios elevam a franquia.',
    content: '',
    cover_image: '/images/cover-16.jpg',
    views_count: 19680,
    published_at: nowIso,
    status: 'published',
    category_id: 1,
    author_id: 4,
    author: editorAuthor(4, 'Camila Saito'),
    category: { id: 1, name: 'Notícias', slug: 'games' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 12,
    title: 'Review — Metaphor: ReFantazio Consagra o Novo Auge dos RPGs da Atlus',
    slug: 'metaphor-refantazio-review-analise',
    excerpt:
      'Dos criadores de Persona 5, uma fantasia política madura com sistema de Arquétipos viciante, interface estilosa e elenco memorável. Nota: 9.4',
    content: '',
    cover_image: '/images/cover-05.jpg',
    views_count: 15840,
    published_at: nowIso,
    status: 'published',
    category_id: 2,
    author_id: 2,
    author: editorAuthor(2, 'Marina Costa'),
    category: { id: 2, name: 'Reviews', slug: 'reviews' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 13,
    title: 'Metroid Prime 4: Beyond — Poderes Psíquicos de Samus e Exploração Clássica em 60 FPS',
    slug: 'metroid-prime-4-beyond-gameplay-samus-viewros',
    excerpt:
      'Retro Studios mostra domínio técnico com atmosfera alienígena densa no planeta Viewros, scanner ágil e novas habilidades mentais.',
    content: '',
    cover_image: '/images/cover-17.jpg',
    views_count: 16380,
    published_at: nowIso,
    status: 'published',
    category_id: 8,
    author_id: 4,
    author: editorAuthor(4, 'Camila Saito'),
    category: { id: 8, name: 'Nintendo', slug: 'nintendo' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 14,
    title: 'Review — Black Myth: Wukong Entrega Combate Visceral e Direção de Arte Monumental',
    slug: 'black-myth-wukong-review-tecnica',
    excerpt:
      'A jornada inspirada em Jornada ao Oeste impressiona pela variedade absurda de chefes, sistema de posturas ágil e cenários inesquecíveis. Nota: 9.2',
    content: '',
    cover_image: '/images/cover-01.jpg',
    views_count: 20150,
    published_at: nowIso,
    status: 'published',
    category_id: 2,
    author_id: 3,
    author: editorAuthor(3, 'Rafael Moura'),
    category: { id: 2, name: 'Reviews', slug: 'reviews' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 15,
    title: 'Steam Ultrapassa Marca Histórica de 39 Milhões de Jogadores Simultâneos no PC',
    slug: 'steam-recorde-historico-39-milhoes-jogadores-pc',
    excerpt:
      'Crescimento global do PC Gaming, popularização do Steam Deck e lançamentos cooperativos impulsionam novo pico histórico na plataforma.',
    content: '',
    cover_image: '/images/cover-03.jpg',
    views_count: 18510,
    published_at: nowIso,
    status: 'published',
    category_id: 9,
    author_id: 3,
    author: editorAuthor(3, 'Rafael Moura'),
    category: { id: 9, name: 'PC Gaming', slug: 'pc-gaming' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 16,
    title: 'Gears of War: E-Day Resgata o Terror do Dia da Emergência com Marcus e Dom Jovens',
    slug: 'gears-of-war-e-day-origens-marcus-dom-unreal-5',
    excerpt:
      'The Coalition abandona o tom colorido recente para reconstruir o pânico das primeiras horas da invasão Locust em Kalona na Unreal Engine 5.',
    content: '',
    cover_image: '/images/cover-18.jpg',
    views_count: 15920,
    published_at: nowIso,
    status: 'published',
    category_id: 7,
    author_id: 1,
    author: editorAuthor(1, 'Lucas Andrade'),
    category: { id: 7, name: 'Xbox', slug: 'xbox' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 17,
    title: 'Intergalactic: The Heretic Prophet — Tudo Sobre a Nova Franquia Sci-Fi da Naughty Dog',
    slug: 'intergalactic-the-heretic-prophet-naughty-dog-ps5',
    excerpt:
      'Com estética retrofuturista dos anos 80, trilha de Trent Reznor e combate corpo a corpo intenso no planeta Sempiria, estúdio estreia nova IP.',
    content: '',
    cover_image: '/images/cover-08.jpg',
    views_count: 17490,
    published_at: nowIso,
    status: 'published',
    category_id: 6,
    author_id: 4,
    author: editorAuthor(4, 'Camila Saito'),
    category: { id: 6, name: 'PlayStation', slug: 'playstation' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 18,
    title: 'Calendário de Lançamentos 2026: Os Grandes Jogos Confirmados para PS5, Xbox, Switch 2 e PC',
    slug: 'xbox-game-pass-novidades-jogos',
    excerpt:
      'Organizamos mês a mês as estreias mais quentes confirmadas e as janelas estratégicas das principais publicadoras mundiais.',
    content: '',
    cover_image: '/images/cover-09.jpg',
    views_count: 21190,
    published_at: nowIso,
    status: 'published',
    category_id: 4,
    author_id: 1,
    author: editorAuthor(1, 'Lucas Andrade'),
    category: { id: 4, name: 'Lançamentos', slug: 'lancamentos' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 19,
    title: 'Próximo Resident Evil: Bastidores Apontam para Evolução da RE Engine em Cenários Abertos',
    slug: 'resident-evil-9-capcom-bastidores-re-engine',
    excerpt:
      'Após o sucesso de Resident Evil 4 Remake e Village, Capcom prepara o capítulo numerado mais ambicioso da franquia de survival horror.',
    content: '',
    cover_image: '/images/cover-12.jpg',
    views_count: 22610,
    published_at: nowIso,
    status: 'published',
    category_id: 1,
    author_id: 4,
    author: editorAuthor(4, 'Camila Saito'),
    category: { id: 1, name: 'Notícias', slug: 'games' },
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: 20,
    title: 'Guia Técnico — 7 Ajustes Essenciais para Eliminar Travamentos na Unreal Engine 5 no PC',
    slug: 'guia-otimizacao-pc-gaming-60-120-fps-sem-stutter',
    excerpt:
      'Aprenda quais configurações realmente pesam na VRAM de placas de 8 GB e 12 GB sem sacrificar a qualidade visual percebida.',
    content: '',
    cover_image: '/images/cover-14.jpg',
    views_count: 16850,
    published_at: nowIso,
    status: 'published',
    category_id: 3,
    author_id: 3,
    author: editorAuthor(3, 'Rafael Moura'),
    category: { id: 3, name: 'Guias', slug: 'guias' },
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export default async function HomePage() {
  let allArticles: Article[] = [];
  let featuredArticle: Article | null = null;

  try {
    const [fetchedFeatured, fetchedArticles] = await Promise.all([
      api.getFeaturedArticle().catch(() => null),
      api.getArticles({ per_page: 28 }).catch(() => ({ data: [] })),
    ]);

    featuredArticle = fetchedFeatured;
    allArticles = (fetchedArticles?.data || []).filter(
      (a: any) =>
        !['hardware', 'tecnologia', 'esports'].includes(a.category?.slug)
    );
  } catch {
    // Graceful offline / build fallback
  }

  if (allArticles.length === 0) {
    allArticles = FALLBACK_ARTICLES;
    featuredArticle = FALLBACK_ARTICLES[0];
  } else if (!featuredArticle) {
    featuredArticle = allArticles[0];
  }

  const remaining = allArticles.filter((a) => a.id !== featuredArticle?.id);

  // 1. Bento Grid Secondary Highlights (3 stories)
  const bentoSecondary = remaining.slice(0, 3);

  // 2. Quick Spotlight Strip right below Hero (4 distinct stories)
  const quickSpotlights = remaining.slice(3, 7);

  // 3. Editorial Pulse Headlines (Top 4 most viewed overall for quick ticker)
  const pulseHeadlines = [...allArticles]
    .sort((a, b) => (b.views_count || 0) - (a.views_count || 0))
    .slice(0, 4);

  // 4. Main Interactive News Feed pool (excludes primary hero so everything stays fresh, or includes rich pool)
  const feedPool = remaining.slice(3).length >= 8 ? remaining.slice(3) : remaining;

  // 5. Reviews Showcase (4 scored reviews)
  const reviewArticles = allArticles
    .filter((a) => a.category?.slug === 'reviews')
    .slice(0, 4);

  // 6. Sidebar Lists: Most Read in Consoles & PC + Practical Guides
  const consoleMostRead = [...allArticles]
    .filter((a) =>
      ['playstation', 'xbox', 'nintendo', 'pc-gaming'].includes(
        a.category?.slug || ''
      )
    )
    .sort((a, b) => (b.views_count || 0) - (a.views_count || 0))
    .slice(0, 5);

  const guideArticles = allArticles
    .filter((a) => a.category?.slug === 'guias')
    .slice(0, 2);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-14 sm:space-y-16">
      {/* ====================================================================
          0. EDITORIAL PULSE BAR (EM ALTA AGORA)
          ==================================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          <span className="font-display font-bold uppercase tracking-wider text-brand-text">
            Em Alta
          </span>
        </div>

        <div className="flex flex-1 items-center gap-4 overflow-x-auto no-scrollbar">
          {pulseHeadlines.map((item) => (
            <Link
              key={item.id}
              href={`/${item.category?.slug || 'games'}/${item.slug}`}
              className="inline-flex items-center gap-2 whitespace-nowrap text-ink-secondary hover:text-ink transition-colors shrink-0"
            >
              <span className="text-brand">•</span>
              <span className="font-medium truncate max-w-[260px] sm:max-w-[300px]">
                {item.title}
              </span>
            </Link>
          ))}
        </div>

        <a
          href="#jogos-mais-esperados"
          className="hidden xl:inline-flex items-center gap-1 font-semibold text-brand-text hover:underline shrink-0"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Ranking Mais Esperados</span>
        </a>
      </div>

      {/* ====================================================================
          1. EDITORIAL BENTO HERO GRID (1 Main Lead + 3 Secondary Highlights)
          + 4-CARD QUICK SPOTLIGHT STRIP (8 Featured Stories Near the Fold!)
          ==================================================================== */}
      <section aria-label="Destaques Principais" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-ink-secondary">
            <span className="font-display text-sm font-extrabold uppercase tracking-wider text-ink">
              Manchetes do Dia
            </span>
            <span className="hidden sm:inline text-ink-muted">
              • Redação {BRAND.name} ({allArticles.length} reportagens no ar)
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {PLATFORM_NAV_ITEMS.map((plat) => (
              <Link
                key={plat.slug}
                href={plat.href}
                className="rounded-lg border border-line bg-surface hover:border-brand/40 hover:text-brand-text px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors shrink-0"
              >
                {plat.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid (1 + 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {featuredArticle && (
            <Link
              href={`/${featuredArticle.category?.slug || 'games'}/${featuredArticle.slug}`}
              className="group relative lg:col-span-7 min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] flex flex-col justify-end overflow-hidden rounded-2xl border border-line bg-[#0D0E12]"
            >
              <img
                src={featuredArticle.cover_image || '/images/cover-04.jpg'}
                alt={featuredArticle.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/5" />

              <div className="relative z-10 p-6 sm:p-8 lg:p-9 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center rounded-md bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {
                      getCategoryEditorialStyle(
                        featuredArticle.category?.slug,
                        featuredArticle.category?.name
                      ).label
                    }
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-black/55 backdrop-blur-md px-2.5 py-1 text-white/85 border border-white/10">
                    <Clock className="h-3.5 w-3.5" />
                    {estimateReadTime(
                      featuredArticle.content,
                      featuredArticle.excerpt
                    )}{' '}
                    min de leitura
                  </span>
                  {featuredArticle.views_count ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-black/55 backdrop-blur-md px-2.5 py-1 text-white/85 border border-white/10">
                      <Eye className="h-3.5 w-3.5 text-brand" />
                      {formatViewsCompact(featuredArticle.views_count)}
                    </span>
                  ) : null}
                </div>

                <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-[1.15] tracking-tight text-white group-hover:text-[#FF8559] transition-colors">
                  {featuredArticle.title}
                </h1>

                <p className="text-sm sm:text-base text-white/80 leading-relaxed line-clamp-2 max-w-2xl">
                  {featuredArticle.excerpt}
                </p>

                <div className="pt-1 flex items-center gap-3 text-xs text-white/65">
                  <span className="font-semibold text-white/90">
                    Por {featuredArticle.author?.name || 'Redação GG News'}
                  </span>
                  <span>•</span>
                  <time dateTime={featuredArticle.published_at}>
                    {new Date(featuredArticle.published_at).toLocaleDateString(
                      'pt-BR',
                      { day: '2-digit', month: 'long' }
                    )}
                  </time>
                </div>
              </div>
            </Link>
          )}

          {/* Secondary Bento Column (1 Top Wide + 2 Bottom Split) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {bentoSecondary.map((item, idx) => {
              const isTopWide = idx === 0;
              const cat = getCategoryEditorialStyle(
                item.category?.slug,
                item.category?.name
              );
              return (
                <Link
                  key={item.id}
                  href={`/${item.category?.slug || 'games'}/${item.slug}`}
                  className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-line bg-[#0D0E12] ${
                    isTopWide
                      ? 'sm:col-span-2 min-h-[230px] lg:min-h-[250px]'
                      : 'min-h-[220px] lg:min-h-[250px]'
                  }`}
                >
                  <img
                    src={item.cover_image || '/images/cover-10.jpg'}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-transparent" />

                  <div className="relative z-10 p-5 space-y-2">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="rounded bg-white/15 backdrop-blur-md border border-white/15 px-2 py-0.5 font-semibold uppercase tracking-wider text-white">
                        {cat.label}
                      </span>
                      <span className="text-white/75 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {estimateReadTime(item.content, item.excerpt)} min
                      </span>
                    </div>

                    <h2
                      className={`font-display font-bold leading-snug text-white group-hover:text-[#FF8559] transition-colors line-clamp-3 ${
                        isTopWide ? 'text-lg sm:text-xl' : 'text-base'
                      }`}
                    >
                      {item.title}
                    </h2>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 4-Column Quick Spotlight Strip (Destaques da Redação) */}
        {quickSpotlights.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            {quickSpotlights.map((spot) => {
              const cat = getCategoryEditorialStyle(
                spot.category?.slug,
                spot.category?.name
              );
              return (
                <Link
                  key={spot.id}
                  href={`/${spot.category?.slug || 'games'}/${spot.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-line hover:border-line-strong bg-surface p-4 space-y-3 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={`rounded border px-2 py-0.5 font-bold uppercase tracking-wider text-[10px] ${cat.pillClass}`}
                      >
                        {cat.label}
                      </span>
                      <span className="text-ink-muted">
                        {estimateReadTime(spot.content, spot.excerpt)} min
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-3">
                      {spot.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between border-t border-line pt-2.5 text-[11px] text-ink-muted">
                    <span className="truncate">
                      {spot.author?.name || 'Redação GG News'}
                    </span>
                    {spot.views_count ? (
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <Eye className="h-3 w-3 text-brand" />
                        {formatViewsCompact(spot.views_count)}
                      </span>
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* ====================================================================
          2. LISTAS DE MAIS LIDAS (INTERACTIVE 3-TAB PODIUM + TOP 8 RANKING)
          ==================================================================== */}
      <MostReadLists articles={allArticles} />

      {/* ====================================================================
          3. AMPLIFIED INTERACTIVE NEWS FEED (COLS 1-8) + SIDEBAR LISTS (9-12)
          ==================================================================== */}
      <section
        aria-labelledby="latest-news-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* Main Interactive Multi-Format Feed */}
        <div className="lg:col-span-8">
          <HomeNewsFeed articles={feedPool} />
        </div>

        {/* Sticky Editorial Lists Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Sidebar List 1: Mais Lidas em Consoles & PC */}
          <div className="rounded-2xl border border-line bg-surface p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-line pb-3.5">
              <div className="flex items-center gap-2">
                <Gamepad2 className="h-4 w-4 text-brand" />
                <h3 className="font-display text-base font-bold text-ink">
                  Mais Lidas • Consoles & PC
                </h3>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                Top 5
              </span>
            </div>

            <ol className="divide-y divide-line">
              {consoleMostRead.map((item, idx) => (
                <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                  <Link
                    href={`/${item.category?.slug || 'games'}/${item.slug}`}
                    className="group flex items-start gap-3.5"
                  >
                    <span className="font-display text-xl font-extrabold leading-none text-brand pt-0.5 w-6 shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold uppercase tracking-wider text-ink-muted">
                          {
                            getCategoryEditorialStyle(
                              item.category?.slug,
                              item.category?.name
                            ).label
                          }
                        </span>
                        <span className="text-ink-muted">
                          {formatViewsCompact(item.views_count)} leituras
                        </span>
                      </div>
                      <h4 className="font-display text-sm font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          {/* Sidebar List 2: Top 5 Jogos Mais Esperados (Quick Radar) */}
          <div className="rounded-2xl border border-line bg-surface p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3.5">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-brand" />
                <h3 className="font-display text-base font-bold text-ink">
                  Termômetro de Hype
                </h3>
              </div>
              <a
                href="#jogos-mais-esperados"
                className="text-xs font-semibold text-brand-text hover:underline"
              >
                Ver Top 8
              </a>
            </div>

            <ol className="space-y-3">
              {MOST_ANTICIPATED_GAMES.slice(0, 5).map((game) => (
                <li key={game.rank}>
                  <Link
                    href={game.articleHref}
                    className="group flex items-center gap-3 rounded-xl border border-line hover:border-brand/40 bg-canvas p-2.5 transition-colors"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/12 font-display text-xs font-extrabold text-brand-text shrink-0">
                      #{game.rank}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate font-display text-xs sm:text-sm font-bold text-ink group-hover:text-brand-text transition-colors">
                        {game.title}
                      </h4>
                      <span className="block text-[11px] text-ink-muted">
                        {game.studio} • {game.releaseWindow}
                      </span>
                    </div>
                    <span className="rounded-md bg-brand/10 px-2 py-0.5 font-display text-xs font-extrabold text-brand-text shrink-0">
                      {game.hypeScore}%
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          {/* Sidebar List 3: Guias & Detonados */}
          {guideArticles.length > 0 && (
            <div className="rounded-2xl border border-line bg-surface p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-amber-500" />
                  <h3 className="font-display text-base font-bold text-ink">
                    Guias & Dicas
                  </h3>
                </div>
                <Link
                  href="/guias"
                  className="text-xs font-semibold text-brand-text hover:underline"
                >
                  Todos
                </Link>
              </div>

              <div className="space-y-3.5">
                {guideArticles.map((guide) => (
                  <Link
                    key={guide.id}
                    href={`/${guide.category?.slug || 'guias'}/${guide.slug}`}
                    className="group block space-y-1 border-b border-line last:border-b-0 pb-3 last:pb-0"
                  >
                    <h4 className="font-display text-sm font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-2">
                      {guide.title}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-text">
                      <span>Ler passo a passo</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </section>

      {/* ====================================================================
          4. LISTA OFICIAL DE JOGOS MAIS ESPERADOS (FULL INTERACTIVE RANKING)
          ==================================================================== */}
      <div id="jogos-mais-esperados" className="scroll-mt-24">
        <MostAnticipatedGames />
      </div>

      {/* ====================================================================
          5. REVIEWS & NOTAS DA REDAÇÃO (4 SCORED GAME REVIEWS)
          ==================================================================== */}
      {reviewArticles.length > 0 && (
        <section aria-labelledby="reviews-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-text">
                <Award className="h-4 w-4 text-brand" />
                <span>Análises & Vereditos</span>
              </div>
              <h2
                id="reviews-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
              >
                Reviews da Redação
              </h2>
            </div>

            <Link
              href="/reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-text hover:underline"
            >
              <span>Ver todas as análises</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviewArticles.map((review) => (
              <ReviewCard key={review.id} article={review} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
