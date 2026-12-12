import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { BlogArticle } from '../data/blogData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedCategoryLabel } from '../i18n/blogTranslations';
import { EditorialImage } from './EditorialImage';

interface BlogCardProps {
  article: BlogArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  const { language, t } = useLanguage();

  return (
    <article className="group flex flex-col justify-between bg-white border border-neutral-200 hover:border-black/40 transition-colors duration-200">
      <div>
        <Link to={`/blog/${article.slug}`} className="block aspect-[4/3] w-full overflow-hidden bg-neutral-100">
          <EditorialImage
            src={article.image}
            alt={article.imageAlt}
            darkFallback={false}
            className={`w-full h-full object-cover ${article.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
          />
        </Link>

        <div className="p-6 sm:p-7 text-center md:text-left">
          {/* Metadatos editoriales sin cápsulas ni pills */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs text-neutral-500 mb-3">
            <span className="font-medium uppercase tracking-[0.14em] text-[#C2363C]">
              {getLocalizedCategoryLabel(article.category, language)}
            </span>
          </div>

          <h3 className="font-serif text-2xl font-medium leading-snug text-black mb-3">
            <Link
              to={`/blog/${article.slug}`}
              className="hover:text-[#C2363C] transition-colors duration-200"
            >
              {article.title}
            </Link>
          </h3>

          <p className="text-sm text-neutral-600 leading-relaxed text-center md:text-justify mb-4">
            {article.summary}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-3 border-t border-neutral-100 flex flex-col md:flex-row items-center md:justify-between gap-2.5 md:gap-4 text-center md:text-left">
        <span className="text-xs text-neutral-500 truncate">{article.author}</span>

        <Link
          to={`/blog/${article.slug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-black hover:text-[#C2363C] whitespace-nowrap shrink-0 transition-colors duration-200"
        >
          <span>{t.blogPage.readArticleCta}</span>
          <ArrowRight
            className="w-3.5 h-3.5 text-[#C2363C] transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
