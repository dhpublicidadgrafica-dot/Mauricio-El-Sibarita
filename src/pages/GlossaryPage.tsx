import { useMemo, useState } from 'react';
import { Download, Search, X } from 'lucide-react';
import { glossaryTerms, type GlossaryTerm } from '../data/glossaryData';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { EditorialImage } from '../components/EditorialImage';
import { TextReveal } from '../components/TextReveal';

const GLOSSARY_PDF_DOWNLOAD_URL =
  'https://drive.google.com/uc?export=download&id=1jolm98uxt-CLtKlnEcxX93ab0c3CKcOP';

export function GlossaryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string>('Todas');

  useDocumentMeta({
    title: 'Glosario Sibarita | MAURICIO EL SIBARITA',
    description:
      'Glosario Sibarita: 210 palabras y conceptos esenciales del mundo del vino explicados con rigor, claridad y lenguaje cercano de la A a la Z.',
    ogImage: siteConfig.images.glossaryHeader,
  });

  const availableLetters = useMemo(() => {
    const letters = Array.from(new Set(glossaryTerms.map((item) => item.letter)));
    return letters.sort((a, b) => a.localeCompare(b, 'es'));
  }, []);

  const filteredTerms = useMemo(() => {
    const normalizedQuery = searchQuery
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    return glossaryTerms.filter((item) => {
      if (selectedLetter !== 'Todas' && item.letter !== selectedLetter) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = `${item.term} ${item.definition}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return haystack.includes(normalizedQuery);
    });
  }, [searchQuery, selectedLetter]);

  const groupedByLetter = useMemo(() => {
    const groups = new Map<string, GlossaryTerm[]>();
    for (const item of filteredTerms) {
      const list = groups.get(item.letter) ?? [];
      list.push(item);
      groups.set(item.letter, list);
    }
    return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b, 'es'));
  }, [filteredTerms]);

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedLetter !== 'Todas';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedLetter('Todas');
  };

  return (
    <div>
      {/* Cabecera editorial con imagen de fondo */}
      <section className="relative min-h-[420px] lg:min-h-[500px] flex items-center bg-black text-white pt-32 pb-20 lg:pt-40 lg:pb-24 border-b border-white/15 overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage
            src={siteConfig.images.glossaryHeader}
            alt="Barricas de roble, copa de vino tinto, corcho de Mauricio El Sibarita y letras iluminadas del glosario"
            priority
            className="w-full h-full object-cover object-[center_60%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/55"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TextReveal
            as="p"
            immediate
            delay={0.05}
            className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.22em] text-[#DF454C] mb-4"
          >
            Lenguaje del vino
          </TextReveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.12}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white max-w-4xl mb-6"
          >
            GLOSARIO SIBARITA
          </TextReveal>
          <TextReveal
            as="p"
            immediate
            delay={0.22}
            className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl"
          >
            Las palabras que todo amante del vino debe conocer
          </TextReveal>
          <TextReveal immediate delay={0.3} y={14} className="mt-8">
            <a
              href={GLOSSARY_PDF_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              download="Glosario Sibarita PDF.pdf"
              className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
            >
              <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>DESCARGAR GLOSARIO</span>
            </a>
          </TextReveal>
        </div>
      </section>

      {/* Presentación editorial del diccionario */}
      <section className="bg-white text-black py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Columna izquierda: Bienvenida */}
            <div className="lg:col-span-7 space-y-6">
              <TextReveal
                as="p"
                delay={0.05}
                className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#C2363C]"
              >
                Presentación
              </TextReveal>
              <TextReveal
                as="h2"
                delay={0.12}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.14] text-black"
              >
                Bienvenidos al universo sibarita del vino
              </TextReveal>
              <TextReveal
                delay={0.2}
                className="space-y-4 text-base text-neutral-700 leading-[1.8] text-justify max-w-2xl"
              >
                <p>
                  El vino tiene su propio lenguaje. Está hecho de palabras que nacen en el viñedo,
                  se transforman en la bodega y cobran sentido cuando llegan a la copa. Algunas
                  describen procesos técnicos; otras, aromas, sabores, territorios, tradiciones y
                  momentos.
                </p>
                <p>
                  Este diccionario reúne términos esenciales y especializados de la cultura
                  vinícola, explicados con rigor, claridad y un lenguaje cercano. Su propósito no es
                  convertir la conversación sobre vino en una clase complicada, sino ofrecer
                  herramientas para comprender mejor cada botella y disfrutarla con mayor criterio.
                </p>
                <p className="font-medium text-black">
                  Una invitación: recorre el alfabeto, descubre palabras nuevas y recuerda que
                  conocer el vino también es una forma de descorchar ideas.
                </p>
              </TextReveal>
            </div>

            {/* Columna derecha: Guía de uso y nota editorial */}
            <aside className="lg:col-span-5 bg-neutral-50 border border-neutral-200 p-7 sm:p-9 space-y-7">
              <TextReveal delay={0.1} className="space-y-2.5">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C2363C]">
                  CÓMO USAR ESTE DICCIONARIO
                </h3>
                <p className="text-sm text-neutral-700 leading-relaxed text-justify">
                  Los términos están organizados alfabéticamente. Algunas palabras incluyen
                  equivalencias en otros idiomas o precisiones regionales. Cuando una palabra tiene
                  distintos significados según el país o la normativa, se indica expresamente: en el
                  mundo del vino, el contexto importa.
                </p>
              </TextReveal>

              <TextReveal delay={0.18} className="pt-6 border-t border-neutral-200 space-y-2.5">
                <h3 className="font-serif text-2xl font-normal text-black">
                  El alfabeto del vino
                </h3>
                <p className="text-sm text-neutral-700 leading-relaxed text-justify">
                  Una ruta de consulta rápida donde cada letra abre la puerta a conceptos de
                  viticultura, elaboración, cata, servicio y cultura vinícola.
                </p>
              </TextReveal>

              <TextReveal delay={0.26} className="pt-6 border-t border-neutral-200">
                <p className="text-xs text-neutral-600 leading-relaxed text-justify">
                  <span className="font-semibold text-black">Nota editorial:</span> se incluyen
                  términos internacionales y palabras cuyo uso puede variar entre regiones. Las
                  definiciones son orientativas y no sustituyen los reglamentos de cada denominación
                  de origen.
                </p>
              </TextReveal>
            </aside>
          </div>
        </div>
      </section>

      {/* Buscador e índice alfabético A–Z */}
      <section className="bg-white text-black py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-8 border-b border-neutral-200 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative w-full md:max-w-lg">
                <label htmlFor="glossary-search" className="sr-only">
                  Buscar término en el glosario
                </label>
                <Search
                  className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="glossary-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar palabra o significado (ej. barrica, terroir, bâtonnage)..."
                  className="w-full min-h-[46px] pl-11 pr-10 py-2.5 bg-white border border-neutral-300 focus:border-black focus:outline-none text-sm text-black placeholder:text-neutral-400 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-neutral-500 hover:text-black cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4 text-xs text-neutral-500 shrink-0">
                <span className="tabular-nums">
                  {filteredTerms.length}{' '}
                  {filteredTerms.length === 1 ? 'término encontrado' : 'términos disponibles'}
                </span>
                {hasActiveFilters && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C2363C] hover:text-black cursor-pointer transition-colors"
                    >
                      Limpiar filtros
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Índice alfabético completo A–Z */}
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filtrar por letra inicial"
            >
              <button
                type="button"
                onClick={() => setSelectedLetter('Todas')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer transition-colors ${
                  selectedLetter === 'Todas'
                    ? 'bg-[#C2363C] text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-black'
                }`}
              >
                A–Z
              </button>
              {availableLetters.map((letter) => {
                const isActive = selectedLetter === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => setSelectedLetter(letter)}
                    className={`min-w-[38px] min-h-[38px] px-2 py-1.5 rounded-md text-xs font-semibold uppercase cursor-pointer transition-colors tabular-nums ${
                      isActive
                        ? 'bg-black text-white'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-black'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Listado alfabético oficial */}
          {groupedByLetter.length === 0 ? (
            <div className="py-20 text-center border-b border-neutral-200">
              <p className="font-serif text-3xl text-black mb-3">
                No encontramos términos con ese criterio.
              </p>
              <p className="text-sm text-neutral-600 mb-7 max-w-md mx-auto">
                Intenta con otra palabra clave o restablece los filtros para explorar el glosario
                completo de la A a la Z.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[44px] px-7 py-2.5 rounded-lg bg-black hover:bg-[#C2363C] text-white text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer transition-colors"
              >
                VER TODO EL GLOSARIO
              </button>
            </div>
          ) : (
            <div className="pt-12 space-y-16">
              {groupedByLetter.map(([letter, items]) => (
                <section key={letter} id={`letra-${letter.toLowerCase()}`} className="scroll-mt-24">
                  {/* Cabecera editorial fiel al estilo del diccionario */}
                  <div className="flex items-stretch mb-8">
                    <div className="w-12 sm:w-14 bg-[#C2363C] text-white flex items-center justify-center font-serif text-2xl sm:text-3xl font-semibold shrink-0">
                      {letter}
                    </div>
                    <div className="flex-1 bg-black text-white px-5 sm:px-6 py-3 flex items-center justify-between gap-4">
                      <h2 className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-white">
                        LETRA {letter}
                      </h2>
                      <span className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-white/75 tabular-nums whitespace-nowrap">
                        {items.length} {items.length === 1 ? 'término' : 'términos'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="pb-6 border-b border-neutral-200/80 space-y-1.5"
                      >
                        <h3 className="font-serif text-2xl font-semibold text-[#C2363C] leading-snug">
                          {item.term}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-neutral-800 leading-relaxed text-justify">
                          {item.definition}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Despedida editorial */}
      <section className="bg-white text-black py-20 lg:py-28 border-t border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-px bg-[#C2363C] mx-auto mb-8" aria-hidden="true" />
          <TextReveal
            as="h2"
            delay={0.06}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[0.04em] leading-[1.15] text-black mb-5"
          >
            EL VINO NO SE TERMINA DE DESCUBRIR
          </TextReveal>
          <TextReveal
            as="p"
            delay={0.14}
            className="font-serif italic text-xl sm:text-2xl text-neutral-700 leading-relaxed mb-10"
          >
            Cada botella cuenta una historia, cada palabra nos ayuda a comprenderla
          </TextReveal>
          <TextReveal delay={0.22} className="space-y-2 pt-8 border-t border-neutral-200">
            <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-black">
              MAURICIO EL SIBARITA
            </p>
            <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#C2363C]">
              &ldquo;TOMAR VINO AYUDA A DESCORCHAR IDEAS&rdquo;
            </p>
          </TextReveal>
        </div>
      </section>
    </div>
  );
}
