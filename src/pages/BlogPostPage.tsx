import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Share2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getLocalizedBlogArticles,
  getLocalizedCategoryLabel,
} from '../i18n/blogTranslations';
import { getLocalizedServiceBySlug } from '../i18n/servicesTranslations';
import { EditorialImage } from '../components/EditorialImage';
import { BlogCard } from '../components/BlogCard';
import { TextReveal } from '../components/TextReveal';

export function BlogPostPage() {
  const { language, t } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const allArticles = useMemo(() => getLocalizedBlogArticles(language), [language]);
  const article = allArticles.find((a) => a.slug === slug);
  const localizedCategory = article
    ? getLocalizedCategoryLabel(article.category, language)
    : '';
  const [copied, setCopied] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, [slug]);

  useDocumentMeta({
    title: article
      ? `${article.title} | ${siteConfig.brand.name}`
      : `${t.blogPostPage.notFoundMetaTitle} | ${siteConfig.brand.name}`,
    description: article ? article.summary : t.brand.heroSubcopy,
    ogType: 'article',
    ogImage: article?.image,
    schema: article
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.summary,
          author: {
            '@type': 'Person',
            name: article.author,
          },
          articleSection: localizedCategory,
        }
      : undefined,
  });

  if (!article) {
    return (
      <section className="bg-black text-white min-h-[75vh] flex items-center justify-center pt-28 pb-20">
        <div className="max-w-xl mx-auto px-4 text-center">
          <p className="text-[13px] sm:text-sm font-bold uppercase tracking-[0.2em] text-[#DF454C] mb-4">
            {t.blogPostPage.notFoundEyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl mb-5">
            {t.blogPostPage.notFoundHeading}
          </h1>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 min-h-[44px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.blogPostPage.backToBlogCta}</span>
          </Link>
        </div>
      </section>
    );
  }

  const sameCategoryArticles = allArticles.filter(
    (item) => item.id !== article.id && item.category === article.category
  );
  const otherCategoryArticles = allArticles.filter(
    (item) => item.id !== article.id && item.category !== article.category
  );
  const relatedArticles = [...sameCategoryArticles, ...otherCategoryArticles].slice(0, 3);
  const relatedService = article.relatedServiceSlug
    ? getLocalizedServiceBySlug(article.relatedServiceSlug, language)
    : undefined;

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      {/* Indicador sutil de progreso de lectura */}
      <div
        aria-hidden="true"
        className="fixed top-[92px] sm:top-[100px] md:top-[112px] left-0 right-0 z-30 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#C2363C] transition-[width] duration-100"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Cabecera del artículo */}
      <header className="bg-black text-white pt-32 pb-14 lg:pt-40 lg:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C2363C]" aria-hidden="true" />
            <span>{t.blogPostPage.backToWorldOfWine}</span>
          </Link>

          <TextReveal
            immediate
            delay={0.05}
            className="flex flex-wrap items-center gap-3 text-xs text-white/70 mb-4"
          >
            <Link
              to={`/blog?categoria=${encodeURIComponent(article.category)}`}
              className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#DF454C] hover:underline"
            >
              {localizedCategory}
            </Link>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </TextReveal>

          <TextReveal
            as="h1"
            immediate
            delay={0.14}
            className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal leading-[1.12] text-white mb-6"
          >
            {article.title}
          </TextReveal>

          <TextReveal as="p" immediate delay={0.22} className="text-sm text-white/75">
            {t.blogPostPage.byAuthorPrefix} {article.author}
          </TextReveal>
        </div>
      </header>

      {/* Imagen destacada y cuerpo editorial */}
      <article className="bg-white text-black pb-20 lg:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 pt-10">
          <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-100">
            <EditorialImage
              src={article.image}
              alt={article.imageAlt}
              darkFallback={false}
              priority
              className={`w-full h-full object-cover ${article.imagePosition || 'object-center'}`}
            />
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16">
          <TextReveal
            as="p"
            delay={0.08}
            className="font-serif text-2xl sm:text-[26px] leading-relaxed text-justify text-neutral-800 mb-10 pb-8 border-b border-neutral-200"
          >
            {article.summary}
          </TextReveal>

          <div className="space-y-8">
            {article.sections.map((section, sIdx) => (
              <section key={sIdx} className="space-y-5">
                {section.heading && (
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-black pt-4">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-base sm:text-[17px] text-neutral-800 leading-[1.85] text-justify ${
                      sIdx === 0 && pIdx === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#C2363C]'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Tabla editorial de maridaje (si el artículo la incluye) */}
          {article.pairingTable && (
            <div className="my-12">
              {article.pairingTable.title && (
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-black mb-5">
                  {article.pairingTable.title}
                </h2>
              )}
              <div className="overflow-x-auto border border-neutral-200 rounded-lg">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-[#C2363C] text-white">
                      {article.pairingTable.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="py-3.5 px-4 text-xs font-semibold uppercase tracking-[0.14em] border-r border-white/15 last:border-r-0"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 text-sm">
                    {article.pairingTable.rows.map(([dish, region, pairing], idx) => (
                      <tr
                        key={dish}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-neutral-50'}
                      >
                        <td className="py-3 px-4 font-semibold text-black border-r border-neutral-200 align-top">
                          {dish}
                        </td>
                        <td className="py-3 px-4 text-neutral-700 border-r border-neutral-200 align-top">
                          {region}
                        </td>
                        <td className="py-3 px-4 text-neutral-800 align-top">
                          {pairing}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Calendario mundial de cepas (si el artículo lo incluye) */}
          {article.grapeCalendar && (
            <section
              aria-label={article.grapeCalendar.title}
              className="my-12 border border-neutral-200 rounded-lg overflow-hidden bg-white"
            >
              <div className="bg-black text-white px-6 py-5 border-b border-white/10">
                <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-wide uppercase">
                  {t.blogPostPage.calendarTitleLead}{' '}
                  <span className="text-[#DF454C]">{t.blogPostPage.calendarTitleAccent}</span>
                </h2>
                {article.grapeCalendar.subtitle && (
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    {article.grapeCalendar.subtitle}
                  </p>
                )}
              </div>

              <div className="divide-y divide-neutral-200">
                {article.grapeCalendar.months.map((row, idx) => (
                  <div
                    key={row.month}
                    className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 px-5 py-4 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-neutral-50'
                    }`}
                  >
                    <div className="sm:w-36 shrink-0">
                      <span className="inline-block w-full sm:w-32 text-center px-3 py-1.5 rounded-lg bg-[#C2363C] text-white text-xs font-bold uppercase tracking-[0.16em]">
                        {row.month}
                      </span>
                    </div>

                    <div className="flex-1 text-sm sm:text-[15px] text-neutral-800 leading-relaxed">
                      {row.entries.length === 0 ? (
                        <span className="italic text-neutral-500">
                          {row.emptyNote || t.blogPostPage.calendarEmptyFallback}
                        </span>
                      ) : (
                        <ul className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                          {row.entries.map((entry, eIdx) => (
                            <li
                              key={`${row.month}-${entry.day}-${entry.variety}`}
                              className="inline-flex items-center"
                            >
                              <span className="font-bold text-black">{entry.day}:</span>
                              <span className="ml-1 text-neutral-800">{entry.variety}</span>
                              {eIdx < row.entries.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="ml-2 text-[#C2363C] font-bold select-none"
                                >
                                  •
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Consejo editorial de cierre */}
          {article.tip && (
            <aside
              aria-label={t.blogPostPage.tipAriaLabel}
              className="my-12 p-6 sm:p-8 bg-neutral-50 border-l-4 border-[#C2363C] border-y border-r border-neutral-200"
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#C2363C] mb-3">
                {t.blogPostPage.tipHeading}
              </p>
              <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-black mb-4">
                {article.tip}
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 text-right">
                {t.blogPostPage.byAuthorPrefix} {article.author}
              </p>
            </aside>
          )}

          {/* Cita destacada editorial (solo si existe y es distinta del consejo) */}
          {article.pullQuote && article.pullQuote !== article.tip && (
            <TextReveal
              as="blockquote"
              delay={0.1}
              className="my-12 py-8 border-y border-neutral-200 text-center"
            >
              <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-black">
                “{article.pullQuote}”
              </p>
            </TextReveal>
          )}

          {/* Enlace interno al servicio relacionado */}
          {relatedService && (
            <div className="my-10 p-6 sm:p-8 bg-neutral-50 border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2363C] mb-1">
                  {t.blogPostPage.relatedServiceEyebrow}
                </p>
                <h3 className="font-serif text-2xl text-black">
                  {relatedService.number}. {relatedService.title}
                </h3>
              </div>
              <Link
                to={`/servicios#${relatedService.slug}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-black hover:bg-[#C2363C] text-white text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors"
              >
                <span>{t.blogPostPage.exploreServiceCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Compartir en redes sociales */}
          <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-black">
              <Share2 className="w-4 h-4 text-[#C2363C]" aria-hidden="true" />
              <span>{t.blogPostPage.shareArticle}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center px-4 py-2 rounded-lg border border-neutral-300 hover:border-black text-xs font-medium uppercase tracking-[0.14em] transition-colors"
              >
                Facebook
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center px-4 py-2 rounded-lg border border-neutral-300 hover:border-black text-xs font-medium uppercase tracking-[0.14em] transition-colors"
              >
                X / Twitter
              </a>
              <a
                href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center px-4 py-2 rounded-lg border border-neutral-300 hover:border-black text-xs font-medium uppercase tracking-[0.14em] transition-colors"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-300 hover:border-black text-xs font-medium uppercase tracking-[0.14em] cursor-pointer transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C2363C]" aria-hidden="true" />
                    <span>{t.blogPostPage.linkCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.blogPostPage.copyLink}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Artículos relacionados */}
      {relatedArticles.length > 0 && (
        <section className="bg-neutral-50 text-black py-16 lg:py-24 border-t border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <TextReveal
              as="h2"
              delay={0.08}
              className="font-serif text-3xl sm:text-4xl font-normal text-black mb-10"
            >
              {t.blogPostPage.relatedArticlesHeading}
            </TextReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {relatedArticles.map((rel) => (
                <BlogCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
