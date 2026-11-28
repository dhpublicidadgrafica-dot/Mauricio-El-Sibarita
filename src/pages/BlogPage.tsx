import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  loadBlogArticles,
  resetBlogArticlesToDemo,
  saveBlogArticles,
  type BlogArticle,
  type BlogCategory,
} from '../data/blogData';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { BlogCard } from '../components/BlogCard';
import { TextReveal } from '../components/TextReveal';

export function BlogPage() {
  const [articles, setArticles] = useState<BlogArticle[]>(() => loadBlogArticles());
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [cmsOpen, setCmsOpen] = useState(false);

  // Estado del formulario CMS para añadir publicaciones fácilmente
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<BlogCategory>('Cultura del vino');
  const [newSummary, setNewSummary] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newQuote, setNewQuote] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageUpload, setNewImageUpload] = useState('');
  const [newImageFileName, setNewImageFileName] = useState('');
  const [newImageAlt, setNewImageAlt] = useState('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [cmsFeedback, setCmsFeedback] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const normalizeImageUrl = (rawUrl: string): string => {
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (driveMatch?.[1]) {
      return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
    }
    return trimmed;
  };

  const compressImageFile = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('El archivo no es una imagen válida.'));
        img.onload = () => {
          const maxWidth = 1200;
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const width = Math.round(img.width * scale);
          const height = Math.round(img.height * scale);
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(String(reader.result));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

  const handleImageFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setCmsFeedback('Selecciona un archivo de imagen válido (JPG, PNG o WebP).');
      return;
    }

    setIsProcessingImage(true);
    setCmsFeedback('');
    try {
      const dataUrl = await compressImageFile(file);
      setNewImageUpload(dataUrl);
      setNewImageFileName(file.name);
      setNewImageUrl('');
    } catch {
      setCmsFeedback('No se pudo procesar la imagen seleccionada. Intenta con otro archivo.');
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleClearImage = () => {
    setNewImageUpload('');
    setNewImageFileName('');
    setNewImageUrl('');
    setNewImageAlt('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const activeImagePreview = newImageUpload || normalizeImageUrl(newImageUrl);

  useDocumentMeta({
    title: 'Blog | EL MUNDO DEL VINO | MAURICIO EL SIBARITA',
    description:
      'Conocimiento, historias, tendencias y experiencias para descubrir y disfrutar la cultura del vino.',
    ogImage: siteConfig.images.brandCulture,
  });

  const filteredArticles =
    selectedCategory === 'Todas'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  const handleAddArticle = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim() || !newBody.trim()) {
      setCmsFeedback('Completa título, resumen y contenido para publicar el artículo.');
      return;
    }

    const slug = newTitle
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const created: BlogArticle = {
      id: `cms-${Date.now()}`,
      slug: `${slug || 'articulo'}-${Date.now().toString().slice(-4)}`,
      title: newTitle.trim(),
      category: newCategory,
      publishedAt: new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      readTime: '3 min de lectura',
      author: siteConfig.brand.shortName,
      summary: newSummary.trim(),
      image: activeImagePreview || siteConfig.images.brandCulture,
      imageAlt: newImageAlt.trim() || newTitle.trim(),
      isDemoContent: false,
      pullQuote: newQuote.trim() || siteConfig.brand.heroQuote,
      sections: [
        {
          paragraphs: newBody
            .split('\n\n')
            .map((p) => p.trim())
            .filter(Boolean),
        },
      ],
    };

    const nextList = [created, ...articles];
    setArticles(nextList);
    saveBlogArticles(nextList);
    setNewTitle('');
    setNewSummary('');
    setNewBody('');
    setNewQuote('');
    handleClearImage();
    setCmsFeedback('Artículo añadido al listado editorial.');
  };

  const handleResetDemo = () => {
    const restored = resetBlogArticlesToDemo();
    setArticles(restored);
    setCmsFeedback('Se restauraron los artículos editoriales de demostración.');
  };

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
                Publicación editorial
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

            <TextReveal immediate delay={0.3} y={16} className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setCmsOpen((prev) => !prev);
                  setCmsFeedback('');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-white/30 hover:border-[#C2363C] text-white text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer transition-colors"
              >
                {cmsOpen ? (
                  <>
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span>CERRAR PANEL CMS</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-[#C2363C]" aria-hidden="true" />
                    <span>GESTIONAR ARTÍCULOS (CMS)</span>
                  </>
                )}
              </button>
            </TextReveal>
          </div>
        </div>
      </section>

      {/* Panel CMS administrable */}
      {cmsOpen && (
        <section aria-label="Panel editorial CMS" className="bg-neutral-50 border-b border-neutral-200 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-black">
                  Publicar nuevo artículo editorial
                </h2>
                <p className="text-xs text-neutral-600 mt-1">
                  Arquitectura preparada para conectar con CMS headless o gestionar borradores locales.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-neutral-600 hover:text-black cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restaurar demostración</span>
              </button>
            </div>

            <form onSubmit={handleAddArticle} className="space-y-4 bg-white p-6 sm:p-8 border border-neutral-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cms-title" className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5">
                    Título del artículo *
                  </label>
                  <input
                    id="cms-title"
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ej. Claves de la cata a ciegas"
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cms-category" className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5">
                    Categoría *
                  </label>
                  <select
                    id="cms-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as BlogCategory)}
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none bg-white"
                  >
                    {BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cms-summary" className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5">
                  Resumen editorial *
                </label>
                <input
                  id="cms-summary"
                  type="text"
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Breve síntesis de 1 o 2 líneas para la tarjeta del blog"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              {/* Imagen destacada del artículo */}
              <div className="p-4 border border-neutral-200 bg-neutral-50/70 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-black">
                    <ImagePlus className="w-4 h-4 text-[#C2363C]" aria-hidden="true" />
                    <span>Imagen del artículo (opcional)</span>
                  </span>
                  {activeImagePreview && (
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-[#C2363C] cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Quitar imagen</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                  <div>
                    <label
                      htmlFor="cms-image-file"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-700 mb-1.5"
                    >
                      Subir desde tu dispositivo
                    </label>
                    <input
                      ref={fileInputRef}
                      id="cms-image-file"
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="sr-only"
                    />
                    <label
                      htmlFor="cms-image-file"
                      className="inline-flex w-full items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-white border border-neutral-300 hover:border-black text-xs font-semibold uppercase tracking-[0.14em] text-black cursor-pointer transition-colors"
                    >
                      <Upload className="w-4 h-4 text-[#C2363C] shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {isProcessingImage
                          ? 'PROCESANDO IMAGEN...'
                          : newImageFileName || 'SELECCIONAR IMAGEN'}
                      </span>
                    </label>
                  </div>

                  <div>
                    <label
                      htmlFor="cms-image-url"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-700 mb-1.5"
                    >
                      O pegar URL de imagen
                    </label>
                    <input
                      id="cms-image-url"
                      type="url"
                      value={newImageUrl}
                      onChange={(e) => {
                        setNewImageUrl(e.target.value);
                        if (e.target.value.trim()) {
                          setNewImageUpload('');
                          setNewImageFileName('');
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }
                      }}
                      placeholder="https://... o enlace de Google Drive"
                      className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                {activeImagePreview && (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-2 border-t border-neutral-200">
                    <div className="sm:col-span-5 aspect-[16/10] overflow-hidden bg-neutral-200 border border-neutral-200">
                      <img
                        src={activeImagePreview}
                        alt={newImageAlt.trim() || newTitle.trim() || 'Vista previa del artículo'}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <label
                        htmlFor="cms-image-alt"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-700 mb-1.5"
                      >
                        Descripción de la imagen (opcional)
                      </label>
                      <input
                        id="cms-image-alt"
                        type="text"
                        value={newImageAlt}
                        onChange={(e) => setNewImageAlt(e.target.value)}
                        placeholder="Ej. Copa de vino tinto en cata de viñedos"
                        className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="cms-quote" className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5">
                  Cita destacada (opcional)
                </label>
                <input
                  id="cms-quote"
                  type="text"
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder="Frase editorial destacada del artículo"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cms-body" className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5">
                  Contenido *
                </label>
                <textarea
                  id="cms-body"
                  rows={4}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Escribe el texto del artículo (separa párrafos con doble salto de línea)"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              {cmsFeedback && (
                <p role="status" className="text-xs font-medium text-[#C2363C]">
                  {cmsFeedback}
                </p>
              )}

              <button
                type="submit"
                disabled={isProcessingImage}
                className="inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer transition-colors"
              >
                PUBLICAR EN VISTA PREVIA
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Filtros de categoría y listado */}
      <section className="bg-white text-black py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-neutral-200">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar artículos por categoría">
              {['Todas', ...BLOG_CATEGORIES].map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-black text-white'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-black'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="py-16 text-center border border-neutral-200">
              <p className="font-serif text-2xl text-black mb-2">
                No hay artículos en esta categoría todavía.
              </p>
              <p className="text-sm text-neutral-600 mb-6">
                Puedes seleccionar otra categoría o crear una nueva publicación desde el panel CMS.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('Todas')}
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
      </section>
    </div>
  );
}
