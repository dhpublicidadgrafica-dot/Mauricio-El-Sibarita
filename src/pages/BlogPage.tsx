import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_CATEGORY_DESCRIPTIONS,
  loadBlogArticles,
  type BlogArticle,
  type BlogCategory,
} from '../data/blogData';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { BlogCard } from '../components/BlogCard';
import { TextReveal } from '../components/TextReveal';

export function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [articles] = useState<BlogArticle[]>(() => loadBlogArticles());

  const initialCategoryParam = searchParams.get('categoria');
  const validInitialCategory =
    initialCategoryParam && BLOG_CATEGORIES.includes(initialCategoryParam as BlogCategory)
      ? initialCategoryParam
      : 'Todas';

  const [selectedCategory, setSelectedCategory] = useState<string>(validInitialCategory);

  useEffect(() => {
    const param = searchParams.get('categoria');
    if (param && BLOG_CATEGORIES.includes(param as BlogCategory)) {
      setSelectedCategory(param);
    } else if (!param) {
      setSelectedCategory('Todas');
    }
  }, [searchParams]);
  const [searchQuery, setSearchQuery] = useState('');
  const listingTopRef = useRef<HTMLElement | null>(null);

  const handleSelectCategory = (category: string, shouldScroll = false) => {
    setSelectedCategory(category);
    if (category === 'Todas') {
      searchParams.delete('categoria');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ categoria: category }, { replace: true });
    }
    if (shouldScroll && listingTopRef.current) {
      const y = listingTopRef.current.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  useDocumentMeta({
    title: 'Blog | EL MUNDO DEL VINO | MAURICIO EL SIBARITA',
    description:
      'Conocimiento, historias, tendencias y experiencias para descubrir y disfrutar la cultura del vino.',
    ogImage: siteConfig.images.brandCulture,
  });

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todas: articles.length };
    for (const cat of BLOG_CATEGORIES) {
      counts[cat] = articles.filter((article) => article.category === cat).length;
    }
    return counts;
  }, [articles]);

  const normalizedQuery = searchQuery
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'Todas' || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchable = `${article.title} ${article.summary} ${article.category} ${article.tip ?? ''}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return searchable.includes(normalizedQuery);
    });
  }, [articles, selectedCategory, normalizedQuery]);

  const groupedByCategory = useMemo(() => {
    return BLOG_CATEGORIES.map((category, index) => ({
      category,
      number: String(index + 1).padStart(2, '0'),
      description: BLOG_CATEGORY_DESCRIPTIONS[category],
      items: articles.filter((article) => article.category === category),
    })).filter((group) => group.items.length > 0);
  }, [articles]);

  const showGroupedView = selectedCategory === 'Todas' && !normalizedQuery;

  return (
    <div>
      {/* Cabecera editorial */}
      <section className="bg-black text-white pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <TextReveal
                as="p"
                immediate
                delay={0.05}
                className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.22em] text-[#DF454C] mb-4"
              >
                Publicación editorial · {articles.length} artículos en {BLOG_CATEGORIES.length} categorías
              </TextReveal>
              <TextReveal
                as="h1"
                immediate
                delay={0.12}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white mb-5"
              >
                EL MUNDO DEL VINO
              </TextReveal>
              <TextReveal
                as="p"
                immediate
                delay={0.22}
                className="text-base sm:text-lg text-white/80 leading-relaxed text-justify"
              >
                Conocimiento, historias, tendencias y experiencias para descubrir y disfrutar la
                cultura del vino.
              </TextReveal>
            </div>

          </div>
        </div>
      </section>

      {/* Filtros de categoría, buscador y listado organizado */}
      <section ref={listingTopRef} className="bg-white text-black py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Barra superior de categorías + buscador */}
          <div className="space-y-6 pb-8 mb-12 border-b border-neutral-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2363C] mb-1">
                  Explora por temática
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-black">
                  Categorías editoriales
                </h2>
              </div>

              {/* Buscador editorial */}
              <div className="relative w-full lg:w-80">
                <Search
                  className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar artículo o tema..."
                  aria-label="Buscar artículos del blog"
                  className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-lg border border-neutral-300 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-neutral-500 hover:text-black cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filtrar artículos por categoría"
            >
              {['Todas', ...BLOG_CATEGORIES].map((category) => {
                const isActive = selectedCategory === category;
                const count = categoryCounts[category] ?? 0;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category)}
                    className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium uppercase tracking-[0.13em] whitespace-nowrap cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-black text-white'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-black'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`ml-2 text-[11px] ${
                        isActive ? 'text-[#DF454C]' : 'text-neutral-500'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vista organizada por las 8 categorías cuando está en "Todas" sin búsqueda */}
          {showGroupedView ? (
            <div className="space-y-20">
              {groupedByCategory.map((group) => (
                <section
                  key={group.category}
                  aria-labelledby={`cat-${group.number}`}
                  className="scroll-mt-24"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#C2363C]">
                          {group.number}
                        </span>
                        <span className="w-8 h-px bg-[#C2363C]" aria-hidden="true" />
                        <span className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
                          {group.items.length}{' '}
                          {group.items.length === 1 ? 'artículo' : 'artículos'}
                        </span>
                      </div>
                      <h3
                        id={`cat-${group.number}`}
                        className="font-serif text-3xl sm:text-4xl font-normal text-black mb-2"
                      >
                        {group.category}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {group.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectCategory(group.category, true)}
                      className="inline-flex items-center gap-2 self-start md:self-auto min-h-[40px] px-4 py-2 rounded-lg border border-neutral-300 hover:border-black text-xs font-semibold uppercase tracking-[0.14em] text-black hover:text-[#C2363C] whitespace-nowrap cursor-pointer transition-colors"
                    >
                      <span>Ver solo esta categoría</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C2363C]" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                    {group.items.map((article) => (
                      <BlogCard key={article.id} article={article} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div>
              {/* Cabecera del filtro activo o búsqueda */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2363C] mb-1.5">
                    {normalizedQuery
                      ? `Resultados de búsqueda (${filteredArticles.length})`
                      : `${filteredArticles.length} ${
                          filteredArticles.length === 1 ? 'artículo' : 'artículos'
                        } en esta categoría`}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-black">
                    {selectedCategory === 'Todas'
                      ? `Resultados para “${searchQuery.trim()}”`
                      : selectedCategory}
                  </h3>
                  {selectedCategory !== 'Todas' &&
                    BLOG_CATEGORY_DESCRIPTIONS[selectedCategory as BlogCategory] && (
                      <p className="text-sm text-neutral-600 leading-relaxed mt-2">
                        {BLOG_CATEGORY_DESCRIPTIONS[selectedCategory as BlogCategory]}
                      </p>
                    )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleSelectCategory('Todas');
                  }}
                  className="inline-flex items-center justify-center self-start sm:self-auto min-h-[40px] px-5 py-2 rounded-lg border border-neutral-300 hover:border-black text-xs font-semibold uppercase tracking-[0.14em] text-black hover:text-[#C2363C] whitespace-nowrap cursor-pointer transition-colors"
                >
                  Ver todas las categorías
                </button>
              </div>

              {filteredArticles.length === 0 ? (
                <div className="py-16 text-center border border-neutral-200 px-6">
                  <p className="font-serif text-2xl text-black mb-2">
                    No encontramos artículos que coincidan con tu búsqueda.
                  </p>
                  <p className="text-sm text-neutral-600 mb-6">
                    Prueba con otras palabras clave o explora las 8 categorías editoriales del blog.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      handleSelectCategory('Todas');
                    }}
                    className="min-h-[40px] px-6 py-2 rounded-lg bg-black hover:bg-[#C2363C] text-white text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer transition-colors"
                  >
                    VER TODOS LOS ARTÍCULOS
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                  {filteredArticles.map((article) => (
                    <BlogCard key={article.id} article={article} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
