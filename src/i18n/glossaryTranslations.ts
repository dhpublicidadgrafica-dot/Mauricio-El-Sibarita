import { glossaryTerms, type GlossaryTerm } from '../data/glossaryData';
import type { Language } from './LanguageContext';

interface GlossaryTranslationEntry {
  term: string;
  definition: string;
}

const glossaryEnBySpanishTerm: Record<string, GlossaryTranslationEntry> = {
  // A
  Abocado: {
    term: 'Off-dry (Abocado)',
    definition: 'A wine with a gentle hint of sweetness without being a full dessert wine.',
  },
  Acacia: {
    term: 'Acacia',
    definition:
      'A delicate floral aroma found in certain white wines; also a type of wood occasionally used for wine aging.',
  },
  Acerado: {
    term: 'Steely',
    definition:
      'A pale yellow hue with silvery, steel-like highlights; commonly used to describe crisp, youthful white wines.',
  },
  Acerbo: {
    term: 'Harsh / Green (Acerbo)',
    definition:
      'An excessively rough, hard, and astringent wine, usually caused by a combination of high acidity and aggressive tannins.',
  },
  Acescencia: {
    term: 'Acescence',
    definition:
      'A microbiological fault that produces vinegar-like aromas due to the formation of acetic acid.',
  },
  Acidez: {
    term: 'Acidity',
    definition:
      'The crisp, lively sensation in wine originating primarily from its natural acids. Essential for balance and aging potential.',
  },
  'Acidez volátil': {
    term: 'Volatile Acidity',
    definition:
      'The portion of acidity made up mainly of acetic acid and related compounds. In excess, it can smell like vinegar or nail polish remover.',
  },
  Aguja: {
    term: 'Spritzy (Vino de aguja)',
    definition:
      'A light prickly sensation of dissolved carbon dioxide bubbles perceptible in certain otherwise still wines.',
  },
  Aireación: {
    term: 'Aeration',
    definition:
      'Controlled contact between wine and air to open up its aromatics or soften firm textures.',
  },
  Albariza: {
    term: 'Albariza',
    definition:
      'A bright white soil rich in calcium carbonate with remarkable moisture retention, iconic to the Sherry region of Jerez.',
  },
  Alcohol: {
    term: 'Alcohol',
    definition:
      'Ethanol produced during alcoholic fermentation. It contributes body, viscosity, and a warming sensation on the palate.',
  },
  'Alcohol potencial': {
    term: 'Potential Alcohol',
    definition:
      'An estimate of the alcohol level a wine could reach if all sugars present in the grape must were fermented to dryness.',
  },
  Aloque: {
    term: 'Aloque',
    definition:
      'A wine with a color midway between red and light clarete, traditional in certain regions of Spain.',
  },
  Amargor: {
    term: 'Bitterness',
    definition:
      'A basic taste sensation that may appear on the finish. At moderate levels, it can form part of a wine’s natural character.',
  },
  Ampelografía: {
    term: 'Ampelography',
    definition:
      'The botanical discipline dedicated to studying and identifying grapevine varieties through their physical characteristics.',
  },
  Añada: {
    term: 'Vintage',
    definition: 'The specific year in which the grapes used to make a wine were harvested.',
  },
  Añejo: {
    term: 'Aged (Añejo)',
    definition:
      'A wine that has undergone extended aging or cellar maturation, according to the legal or traditional standards of each region.',
  },
  Antocianos: {
    term: 'Anthocyanins',
    definition:
      'Phenolic pigments responsible for much of the red, violet, and bluish hues found in red wines.',
  },
  'A.O.C. / A.O.P.': {
    term: 'A.O.C. / A.O.P.',
    definition:
      'Protected Designation of Origin systems that link a wine to a defined geographic territory and strict production rules.',
  },
  Armonía: {
    term: 'Harmony',
    definition:
      'A seamless balance among all components of a wine—acidity, alcohol, tannins, sweetness, and aromas—with no single element overpowering the rest.',
  },
  Astringencia: {
    term: 'Astringency',
    definition:
      'A drying, puckering sensation on the gums and tongue caused primarily by tannins binding with salivary proteins.',
  },

  // B
  Barrica: {
    term: 'Barrel (Barrica)',
    definition:
      'A wooden cask—most often oak—used to ferment or age wine. Its size and previous use influence oxygen exchange and aromatic contribution.',
  },
  Bâtonnage: {
    term: 'Bâtonnage',
    definition:
      'The cellar technique of stirring fine lees during aging, usually in barrel or tank, to add texture, volume, and complexity.',
  },
  Bentonita: {
    term: 'Bentonite',
    definition:
      'A natural clay fining agent used to remove unstable proteins and prevent haziness in wine.',
  },
  Biodinámica: {
    term: 'Biodynamics',
    definition:
      'A holistic farming approach that treats the vineyard as an integrated living organism using specific preparations and calendars; its practices and results merit critical evaluation.',
  },
  Biodiversidad: {
    term: 'Biodiversity',
    definition:
      'The variety of living organisms thriving in and around the vineyard, vital for ecological balance.',
  },
  'Blanc de blancs': {
    term: 'Blanc de Blancs',
    definition:
      'A French expression for a white sparkling wine produced exclusively from white grape varieties.',
  },
  'Blanc de noirs': {
    term: 'Blanc de Noirs',
    definition:
      'A white sparkling wine crafted from dark-skinned grapes gently pressed with minimal color extraction.',
  },
  Blando: {
    term: 'Flabby',
    definition: 'A wine lacking sufficient acidity and liveliness, often coming across as flat on the palate.',
  },
  Bodega: {
    term: 'Winery / Cellar (Bodega)',
    definition:
      'The facility where wine is made, stored, aged, or bottled; also refers to the wine-producing estate itself.',
  },
  'Botrytis cinerea': {
    term: 'Botrytis cinerea',
    definition:
      'A fungus that, under specific climatic conditions, creates noble rot—concentrating sugars and complex aromas in the grapes.',
  },
  Bouquet: {
    term: 'Bouquet',
    definition:
      'The layered set of aromas that develop during wine aging and maturation, especially in bottle.',
  },
  Brix: {
    term: 'Brix',
    definition:
      'A measurement scale expressing soluble solids concentration, widely used to estimate grape or must sugar levels.',
  },
  Brut: {
    term: 'Brut',
    definition:
      'A sparkling wine sweetness category indicating low residual sugar within established legal limits.',
  },
  'Brut nature': {
    term: 'Brut Nature',
    definition:
      'A sparkling wine with no added dosage or whose residual sugar sits at the very driest tier of classification.',
  },

  // C
  'Cabernet Franc': {
    term: 'Cabernet Franc',
    definition:
      'A red grape variety native to France that typically ripens earlier than Cabernet Sauvignon, prominent in Bordeaux and the Loire Valley.',
  },
  'Cabernet Sauvignon': {
    term: 'Cabernet Sauvignon',
    definition:
      'An international thick-skinned red grape variety with firm tannins, renowned for producing structured, age-worthy wines.',
  },
  Cápsula: {
    term: 'Capsule',
    definition: 'The protective sleeve covering the top of the wine bottle neck and closure.',
  },
  Carbonatación: {
    term: 'Carbonation',
    definition: 'The addition or presence of dissolved carbon dioxide gas in wine.',
  },
  Casta: {
    term: 'Casta (Grape Variety)',
    definition: 'A term used in Portugal and several Spanish-speaking regions as a synonym for grape variety.',
  },
  Cata: {
    term: 'Tasting',
    definition:
      'The evaluation of wine through sight, smell, taste, and tactile perception; it can be technical, analytical, or recreational.',
  },
  Cava: {
    term: 'Cava',
    definition:
      'A Spanish sparkling wine with Protected Designation of Origin, crafted via the traditional method under strict production standards.',
  },
  Cepa: {
    term: 'Vine / Varietal (Cepa)',
    definition:
      'In viticulture, the grapevine plant itself; colloquially also used to mean a grape variety, though the two are not strictly identical.',
  },
  Chaptalización: {
    term: 'Chaptalization',
    definition:
      'The regulated addition of sugar to grape must before or during fermentation to raise potential alcohol; legality depends on the region.',
  },
  Chardonnay: {
    term: 'Chardonnay',
    definition:
      'A white grape variety originating in Burgundy, remarkably adaptable and expressive of climate, soil, and winemaking choices.',
  },
  Charmat: {
    term: 'Charmat Method',
    definition:
      'A sparkling wine production method in which secondary fermentation takes place inside sealed, pressurized tanks.',
  },
  Clarete: {
    term: 'Clarete',
    definition:
      'A traditional light-colored wine made by co-fermenting red and white grapes or using gentle extraction; its exact definition varies by region.',
  },
  Clima: {
    term: 'Climate',
    definition:
      'The prevailing atmospheric conditions of a wine region that govern the vine’s growth cycle and grape ripening.',
  },
  Crianza: {
    term: 'Aging / Crianza',
    definition:
      'The maturation phase a wine undergoes before release in vessels such as barrels, tanks, or bottles.',
  },
  'Crianza sobre lías': {
    term: 'Lees Aging',
    definition:
      'Maturing wine in contact with dead yeast cells and fine sediments left after fermentation, adding creaminess and complexity.',
  },
  Cru: {
    term: 'Cru',
    definition:
      'A French term identifying a vineyard, site, or estate recognized for superior quality or official classification depending on the region.',
  },
  Cuerpo: {
    term: 'Body',
    definition:
      'The impression of weight, fullness, and structure on the palate, shaped by alcohol, extract, glycerol, and other components.',
  },
  Cuvée: {
    term: 'Cuvée',
    definition:
      'A specific blend or selected lot of wine designated for a particular bottling; its exact meaning varies across wine regions.',
  },

  // D
  Decantación: {
    term: 'Decanting',
    definition:
      'Carefully pouring wine into a decanter, typically to separate aged sediment and, when appropriate, encourage aeration.',
  },
  Degüelle: {
    term: 'Disgorgement',
    definition:
      'The traditional-method sparkling wine step that expels yeast lees collected in the neck of the bottle.',
  },
  'Denominación de origen': {
    term: 'Designation of Origin (Appellation)',
    definition:
      'A legal framework identifying wines tied to a specific geographic area and governed by strict rules on grape varieties, yields, and quality controls.',
  },
  Desfangado: {
    term: 'Settling (Débourbage)',
    definition:
      'Separating solid particles from grape must prior to fermentation, especially common in white winemaking.',
  },
  Despalillado: {
    term: 'Destemming',
    definition:
      'Removing grape berries from their stems before crushing, maceration, or fermentation.',
  },
  'Dióxido de carbono': {
    term: 'Carbon Dioxide',
    definition:
      'A natural gas generated during fermentation that creates effervescence in sparkling wines and can also help shield wine from oxidation.',
  },
  'D.O.C.': {
    term: 'D.O.C.',
    definition:
      'Acronym for Controlled Designation of Origin, used in several wine-producing countries under their respective regulatory frameworks.',
  },
  'D.O.C.G.': {
    term: 'D.O.C.G.',
    definition:
      'Italy’s highest official wine classification (Controlled and Guaranteed Designation of Origin), carrying stricter testing and guarantee standards.',
  },
  Dulzor: {
    term: 'Sweetness',
    definition: 'The taste perception primarily linked to residual sugar remaining in the finished wine.',
  },

  // E
  Edafología: {
    term: 'Soil Science (Edaphology)',
    definition:
      'The science that studies soils, their composition, and how they interact with living organisms and crops such as grapevines.',
  },
  Elegante: {
    term: 'Elegant',
    definition:
      'A subjective tasting descriptor for a balanced, harmonious, and refined wine without any heavy or jarring elements.',
  },
  Enología: {
    term: 'Oenology',
    definition:
      'The science and craft encompassing wine production, preservation, and chemical or sensory analysis.',
  },
  Enólogo: {
    term: 'Oenologist / Winemaker',
    definition:
      'A specialist trained in the sciences and techniques of crafting and managing wine production.',
  },
  Envero: {
    term: 'Veraison (Envero)',
    definition:
      'The turning point in the vineyard cycle when grape berries change color, soften, and enter their decisive ripening stage.',
  },
  Equilibrio: {
    term: 'Balance',
    definition:
      'The harmonious relationship among acidity, alcohol, tannins, sweetness, fruit, and all other wine components.',
  },
  Espaldera: {
    term: 'Trellis System',
    definition:
      'A vine-training structure in which shoots are guided along horizontal wires and vertical posts.',
  },
  Espumoso: {
    term: 'Sparkling Wine',
    definition:
      'A wine containing significant dissolved carbon dioxide that produces lively bubbles when poured.',
  },
  Estructura: {
    term: 'Structure',
    definition:
      'The architectural framework that gives a wine shape and backbone on the palate—primarily acidity, tannins, alcohol, and extract.',
  },
  Evolución: {
    term: 'Evolution',
    definition: 'The gradual transformation of a wine’s aromas, flavors, color, and texture over time.',
  },
  Extracción: {
    term: 'Extraction',
    definition:
      'Drawing color, tannins, and aromatic compounds out of grape solids during maceration.',
  },

  // F
  'Fermentación alcohólica': {
    term: 'Alcoholic Fermentation',
    definition:
      'The biochemical process in which yeasts convert grape must sugars primarily into ethyl alcohol and carbon dioxide.',
  },
  'Fermentación maloláctica': {
    term: 'Malolactic Fermentation',
    definition:
      'The conversion of sharp malic acid into softer lactic acid by lactic bacteria, typically rounding out perceived acidity.',
  },
  Filoxera: {
    term: 'Phylloxera',
    definition:
      'A microscopic root-feeding pest native to North America that devastated European vineyards in the 19th century; controlled primarily by grafting onto resistant rootstocks.',
  },
  'Final de boca': {
    term: 'Finish',
    definition:
      'The persistence of flavors and aromatic impressions lingering on the palate after swallowing or spitting the wine.',
  },
  Fino: {
    term: 'Fino',
    definition: 'A bone-dry fortified Sherry style from Jerez aged biologically beneath a veil of flor yeast.',
  },
  Flavonoides: {
    term: 'Flavonoids',
    definition:
      'A family of phenolic compounds in grapes and wine that includes color pigments and tannins.',
  },
  Flor: {
    term: 'Flor',
    definition:
      'A living veil of yeast that forms atop certain fortified wines, partially shielding them from oxidation while imparting distinctive savory aromas.',
  },
  Franco: {
    term: 'Clean / Straightforward (Franco)',
    definition:
      'A wine displaying pure, well-defined aromas with no discernible flaws; in viticulture, also describes a well-balanced loam soil.',
  },
  Frizzante: {
    term: 'Frizzante',
    definition:
      'A lightly sparkling wine bottled under lower carbon dioxide pressure than a full sparkling wine.',
  },
  'Fruta negra': {
    term: 'Black Fruit',
    definition:
      'An aromatic descriptor family evoking blackberry, black plum, blueberry, or blackcurrant (cassis).',
  },
  'Fruta roja': {
    term: 'Red Fruit',
    definition: 'An aromatic descriptor family recalling cherry, strawberry, raspberry, or redcurrant.',
  },

  // G
  Garnacha: {
    term: 'Grenache (Garnacha)',
    definition:
      'A widely planted red grape variety capable of producing everything from juicy, light-bodied wines to richly concentrated reds.',
  },
  Glicerol: {
    term: 'Glycerol',
    definition:
      'A natural fermentation byproduct that contributes smoothness, viscosity, and mouthfeel.',
  },
  Gota: {
    term: 'Free-Run Juice (Vino de gota)',
    definition:
      'The first fraction of juice drained from grapes with little or no pressing; regional usage varies.',
  },
  'Grado alcohólico': {
    term: 'Alcohol by Volume (ABV)',
    definition:
      'The percentage of ethyl alcohol by volume contained in a wine, typically displayed as % vol.',
  },
  'Gran reserva': {
    term: 'Gran Reserva',
    definition:
      'A regulated extended-aging category in certain countries and appellations, requiring strict minimum aging periods and conditions.',
  },
  Granvas: {
    term: 'Autoclave / Pressure Tank (Granvas)',
    definition:
      'A large pressurized stainless-steel tank used for secondary sparkling wine fermentation in the Charmat method.',
  },
  Guarda: {
    term: 'Cellaring / Aging (Guarda)',
    definition:
      'The period during which a wine is stored in bottle or another suitable vessel to mature and evolve.',
  },
  Gusto: {
    term: 'Palate / Taste',
    definition:
      'The complete range of sensations perceived in the mouth, encompassing basic tastes, texture, temperature, and length.',
  },

  // H
  Hectárea: {
    term: 'Hectare',
    definition: 'A unit of land area equal to 10,000 square meters (approx. 2.47 acres), used to measure vineyards.',
  },
  Herbáceo: {
    term: 'Herbaceous',
    definition:
      'An aromatic descriptor reminiscent of grass, leaves, or green vegetables; may be varietal or a sign of under-ripeness.',
  },
  Hollejo: {
    term: 'Grape Skin',
    definition:
      'The outer skin of the grape berry, where color pigments, aromatic precursors, and much of the tannin reside.',
  },
  Humedad: {
    term: 'Humidity / Moisture',
    definition:
      'Water content in the air or soil, directly influencing vine vigor and fungal disease pressure.',
  },

  // I
  IGP: {
    term: 'PGI (IGP)',
    definition:
      'Protected Geographical Indication: an appellation tier linking wine to a territory with broader production rules than stricter origin designations.',
  },
  'Intensidad aromática': {
    term: 'Aromatic Intensity',
    definition: 'The strength or prominence with which a wine’s aromas are perceived on the nose.',
  },
  Irisación: {
    term: 'Rim Highlights (Irisación)',
    definition:
      'Subtle color glints or nuances visible along the surface or rim of a wine when inspected visually.',
  },
  'Isla de calor': {
    term: 'Heat Island',
    definition:
      'A phenomenon in which an area records higher temperatures than its surroundings, often occurring near urban zones and influencing local microclimates.',
  },

  // J
  Jerez: {
    term: 'Sherry (Jerez)',
    definition:
      'A fortified wine produced within the Jerez-Xérès-Sherry Designation of Origin in Andalusia, Spain, spanning diverse aging and sweetness styles.',
  },
  Joven: {
    term: 'Young Wine (Joven)',
    definition:
      'A wine released without prolonged oak aging, crafted primarily to highlight fresh fruit and vibrancy.',
  },
  Juventud: {
    term: 'Youthfulness',
    definition:
      'The early stage in a wine’s evolution characterized by fresh primary fruit aromas and bright vitality.',
  },

  // K
  Kabinett: {
    term: 'Kabinett',
    definition:
      'A traditional German Prädikatswein tier made from grapes harvested at defined ripeness levels; styles range from bone-dry to delicately off-dry.',
  },
  Kosher: {
    term: 'Kosher Wine',
    definition:
      'Wine produced and handled in compliance with Jewish dietary laws under official rabbinical supervision and certification.',
  },

  // L
  Lagar: {
    term: 'Wine Press / Treading Trough (Lagar)',
    definition:
      'A traditional stone vessel or facility where grapes are trodden or pressed to extract the must.',
  },
  Lágrimas: {
    term: 'Wine Legs / Tears',
    definition:
      'Droplets that form along the inside of the glass after swirling; driven by alcohol, surface tension, and temperature rather than being a direct indicator of quality.',
  },
  Largo: {
    term: 'Long Finish',
    definition:
      'Describes a wine whose flavors and aromas linger impressively on the palate after tasting.',
  },
  Levaduras: {
    term: 'Yeasts',
    definition:
      'Microorganisms responsible for transforming grape sugars into alcohol and aromatic compounds during fermentation.',
  },
  Lías: {
    term: 'Lees',
    definition: 'Spent yeast cells and fine solid particles that settle out after fermentation.',
  },
  'Licor de expedición': {
    term: 'Dosage (Liqueur d’Expédition)',
    definition:
      'A blend of wine and optional sugar added after disgorgement in traditional-method sparkling wines to adjust final style and sweetness.',
  },
  'Licor de tiraje': {
    term: 'Liqueur de Tirage',
    definition:
      'A mixture of wine, sugar, and yeast added to base wine to trigger secondary fermentation inside the bottle in the traditional method.',
  },
  Limpidez: {
    term: 'Clarity',
    definition: 'The degree of visual transparency and absence of suspended particles in a wine.',
  },
  Lote: {
    term: 'Lot / Batch',
    definition: 'A specific group of bottles or wine produced under identifiable, uniform conditions.',
  },

  // M
  Maceración: {
    term: 'Maceration',
    definition:
      'Contact between grape juice or wine and skins, seeds, and occasionally stems to extract color, aromas, and tannins.',
  },
  'Maceración carbónica': {
    term: 'Carbonic Maceration',
    definition:
      'A winemaking technique in which whole grape clusters ferment partially inside a carbon-dioxide-rich atmosphere, producing vibrant, fruit-forward reds.',
  },
  Malbec: {
    term: 'Malbec',
    definition:
      'A dark-skinned grape variety originating in southwestern France, celebrated worldwide for its remarkable expression in Argentina.',
  },
  Maloláctica: {
    term: 'Malolactic (MLF)',
    definition: 'Shorthand term referring to malolactic fermentation.',
  },
  Maridaje: {
    term: 'Food & Wine Pairing',
    definition:
      'The art of matching wine and food to create harmony, contrast, or mutual enhancement at the table.',
  },
  Merlot: {
    term: 'Merlot',
    definition:
      'A classic red Bordeaux grape prized for its plush texture, generous fruit, and typically supple tannins.',
  },
  'Método ancestral': {
    term: 'Ancestral Method (Pét-Nat)',
    definition:
      'A sparkling winemaking technique in which primary fermentation finishes inside the bottle without a separate secondary fermentation.',
  },
  'Método tradicional': {
    term: 'Traditional Method',
    definition:
      'The classic sparkling winemaking method in which secondary fermentation occurs inside the exact bottle sold to the consumer.',
  },
  Microclima: {
    term: 'Microclimate',
    definition:
      'The localized climatic conditions of a small area—such as a single vineyard parcel or slope—that differ from the broader region.',
  },
  Millesimé: {
    term: 'Millésimé (Vintage Sparkling)',
    definition:
      'A French designation for a vintage sparkling wine crafted exclusively from grapes of a single harvest year.',
  },
  Monastrell: {
    term: 'Monastrell (Mourvèdre)',
    definition:
      'A red grape variety known as Mourvèdre in France and Mataro elsewhere, valued for deep color and bold structure.',
  },
  Mosto: {
    term: 'Must',
    definition:
      'Freshly crushed or pressed grape juice prior to completing alcoholic fermentation.',
  },
  Mousse: {
    term: 'Mousse',
    definition: 'The visual foam and creamy tactile sensation formed when pouring a sparkling wine.',
  },

  // N
  Nariz: {
    term: 'Nose',
    definition: 'Tasting term referring to the complete bouquet and aromas perceived by smelling a wine.',
  },
  Nervio: {
    term: 'Nerve / Tension',
    definition:
      'A tasting descriptor capturing energy and vibrancy, usually driven by brisk, well-integrated acidity.',
  },
  Neutro: {
    term: 'Neutral',
    definition: 'A wine or grape variety with understated aromatics and no strongly dominant notes.',
  },
  'Nivel de llenado': {
    term: 'Fill Level',
    definition:
      'The height of wine inside a bottle; closely inspected in aged wines to check for evaporation or seepage.',
  },
  'Notas terciarias': {
    term: 'Tertiary Notes',
    definition:
      'Aromas developed through cellar aging and bottle evolution, such as leather, tobacco, dried fruit, forest floor, or warm spices.',
  },

  // O
  Oídio: {
    term: 'Powdery Mildew',
    definition:
      'A fungal vineyard disease affecting leaves and grape clusters that can hinder proper grape ripening.',
  },
  Olfato: {
    term: 'Sense of Smell',
    definition:
      'The primary sensory channel that detects the volatile aromatic compounds in wine.',
  },
  Orujo: {
    term: 'Pomace (Orujo)',
    definition:
      'The solid grape residue left after pressing, consisting of skins, seeds, and—depending on the process—stems.',
  },
  Oxidación: {
    term: 'Oxidation',
    definition:
      'A chemical reaction between wine and oxygen that alters color, aroma, and flavor; intentional in some styles, but a fault when excessive.',
  },
  Oxidativo: {
    term: 'Oxidative',
    definition:
      'A winemaking or aging style in which the wine deliberately evolves with controlled exposure to oxygen.',
  },

  // P
  Pámpano: {
    term: 'Vine Shoot',
    definition: 'The young green shoot that grows from the grapevine during the vegetative cycle.',
  },
  Parcela: {
    term: 'Parcel / Plot',
    definition:
      'A distinct section of land within a vineyard possessing its own soil profile, aspect, and microclimate.',
  },
  Persistencia: {
    term: 'Persistence / Length',
    definition: 'How long a wine’s aromas and flavors linger on the palate after tasting.',
  },
  pH: {
    term: 'pH',
    definition:
      'A measurement of active acidity in wine, influencing microbiological stability, color intensity, and freshness on the palate.',
  },
  'Pinot Noir': {
    term: 'Pinot Noir',
    definition:
      'A thin-skinned red grape originating in Burgundy, sensitive to climate and prized for producing elegant, aromatic, and complex wines.',
  },
  Poda: {
    term: 'Pruning',
    definition:
      'Trimming dormant vine canes and shoots to regulate canopy growth, grape yields, and vine balance.',
  },
  Polifenoles: {
    term: 'Polyphenols',
    definition:
      'A broad group of grape and wine compounds—including tannins and anthocyanins—key to color, structure, and aging capacity.',
  },
  Portainjerto: {
    term: 'Rootstock',
    definition:
      'The lower portion of a grafted grapevine providing the root system, soil adaptability, and pest resistance.',
  },
  Prädikatswein: {
    term: 'Prädikatswein',
    definition:
      'Germany’s top wine classification tier based on natural grape ripeness at harvest, where chaptalization is strictly prohibited.',
  },
  'Premier Cru': {
    term: 'Premier Cru',
    definition:
      'A French classification meaning “first growth” or premier-tier vineyard site; its exact rank depends on the regional system.',
  },
  Prensado: {
    term: 'Pressing',
    definition: 'The mechanical process of extracting juice or wine from grapes or fermented solids.',
  },
  'Primarios, aromas': {
    term: 'Primary Aromas',
    definition:
      'Aromas originating directly from the grape variety and fruit itself, such as blossoms, fresh fruits, and herbs.',
  },
  Puntaje: {
    term: 'Score / Rating',
    definition:
      'A numerical evaluation assigned by a wine critic, competition, or guide, dependent on its specific scale and methodology.',
  },

  // Q
  Quebrado: {
    term: 'Casse / Clouded (Quebrado)',
    definition:
      'A wine affected by a chemical or physical instability altering its clarity, color, or brilliance.',
  },
  Quinta: {
    term: 'Quinta',
    definition:
      'The Portuguese term for a country estate or agricultural property, most famously associated with Douro wine estates.',
  },

  // R
  Racimo: {
    term: 'Grape Cluster',
    definition: 'A bunch of grape berries attached to a central stem.',
  },
  Raspón: {
    term: 'Stem / Rachis',
    definition: 'The woody or herbaceous framework that holds individual berries within a grape cluster.',
  },
  Redondo: {
    term: 'Round / Supple',
    definition: 'A descriptor for a smooth, harmonious wine with no sharp edges.',
  },
  Reducción: {
    term: 'Reduction',
    definition:
      'Aromas formed under low-oxygen conditions; mild reductive notes often blow off with aeration, while severe cases indicate a fault.',
  },
  Reserva: {
    term: 'Reserva',
    definition:
      'An aging designation regulated in several wine-producing countries, with legal requirements varying by region.',
  },
  Retrogusto: {
    term: 'Aftertaste',
    definition:
      'The lingering flavors and aromatic echoes that remain after swallowing or spitting a wine.',
  },
  Riesling: {
    term: 'Riesling',
    definition:
      'An aromatic white grape native to Germany celebrated for expressive terroir transparency across bone-dry to lusciously sweet styles.',
  },
  Roble: {
    term: 'Oak',
    definition:
      'The primary wood used to craft aging barrels, capable of imparting subtle spice or vanilla notes while allowing gentle micro-oxygenation.',
  },
  Rosado: {
    term: 'Rosé',
    definition:
      'A pink wine made from dark-skinned grapes via brief skin contact or other authorized winemaking methods.',
  },

  // S
  Sangrado: {
    term: 'Saignée (Bleeding)',
    definition:
      'Drawing off a portion of juice from a red-wine tank to increase the skin-to-juice ratio and concentrate the remaining wine.',
  },
  Sarmiento: {
    term: 'Vine Cane',
    definition: 'The annual woody branch of a grapevine, typically pruned back during winter dormancy.',
  },
  Seco: {
    term: 'Dry',
    definition:
      'A wine containing very little residual sugar, falling within legal dryness limits for its style.',
  },
  'Selección de racimos': {
    term: 'Cluster Selection',
    definition:
      'Hand-sorting grape bunches in the vineyard or winery to ensure optimal quality and uniform ripeness.',
  },
  Semidulce: {
    term: 'Semi-Sweet',
    definition:
      'A wine category containing noticeably more residual sugar than a dry wine, defined by regional regulations.',
  },
  Sommelier: {
    term: 'Sommelier',
    definition:
      'A trained wine professional specializing in wine selection, cellar management, service, and communication—especially in fine hospitality.',
  },
  Sotobosque: {
    term: 'Forest Floor',
    definition:
      'An evocative aromatic family recalling damp leaves, mushrooms, earth, moss, and woodland vegetation.',
  },
  Sulfitos: {
    term: 'Sulfites',
    definition:
      'Compounds derived from sulfur dioxide used in winemaking as antioxidants and antimicrobials; required to be declared on labels under applicable laws.',
  },
  'Sur lie': {
    term: 'Sur Lie',
    definition:
      'A French expression meaning “on the lees,” describing wines aged in contact with their fermentation yeast sediments.',
  },
  Syrah: {
    term: 'Syrah / Shiraz',
    definition:
      'A dark-skinned grape native to the Rhône Valley—known as Shiraz in Australia and elsewhere—famous for spicy, structured reds.',
  },

  // T
  Tánico: {
    term: 'Tannic',
    definition: 'A wine displaying prominent tannins that provide firm structure and noticeable astringency.',
  },
  Tanino: {
    term: 'Tannin',
    definition:
      'Phenolic compounds found in grape skins, seeds, stems, and oak barrels, responsible for much of a red wine’s grip and longevity.',
  },
  'Tanino dulce': {
    term: 'Sweet / Ripe Tannin',
    definition:
      'A tasting term describing velvety, fully ripe, non-drying tannins—unrelated to actual sugar content.',
  },
  'Tanino verde': {
    term: 'Green Tannin',
    definition:
      'Harsh, vegetal, or aggressive tannins typically associated with incomplete phenolic ripeness.',
  },
  'Temperatura de servicio': {
    term: 'Serving Temperature',
    definition:
      'The ideal temperature range at which to pour a wine so its aromas, freshness, and structure shine.',
  },
  Terroir: {
    term: 'Terroir',
    definition:
      'The holistic interplay of soil, climate, topography, biodiversity, grape varieties, and human viticultural choices that shapes a wine’s sense of place.',
  },
  Terroso: {
    term: 'Earthy',
    definition: 'An aromatic descriptor recalling damp earth, mineral soil, or roots.',
  },
  Tinto: {
    term: 'Red Wine',
    definition:
      'Wine made by extracting color pigments, tannins, and flavor compounds from the skins of dark grapes.',
  },
  Tipicidad: {
    term: 'Typicity',
    definition:
      'The degree to which a wine expresses the classic, recognizable characteristics of its grape variety, region, or style.',
  },
  Tranquilo: {
    term: 'Still Wine',
    definition:
      'Wine without significant dissolved carbon dioxide pressure, as distinct from sparkling or spritzy wines.',
  },
  Trasiego: {
    term: 'Racking',
    definition:
      'Transferring wine from one vessel to another to separate it cleanly from sediment or manage aging.',
  },
  Turbidez: {
    term: 'Cloudiness / Haze',
    definition:
      'A lack of visual clarity caused by suspended particles—sometimes intentional in unfiltered wines.',
  },

  // U
  Ullage: {
    term: 'Ullage',
    definition:
      'The air space between the wine surface and the bottle closure or barrel bunghole, which increases with evaporation over time.',
  },
  'Umbral de percepción': {
    term: 'Perception Threshold',
    definition: 'The minimum concentration of a compound that an individual can detect sensorially.',
  },
  Uva: {
    term: 'Grape',
    definition:
      'The fruit of the grapevine used to make wine; its composition reflects variety, climate, soil, and vineyard stewardship.',
  },

  // V
  Variedad: {
    term: 'Grape Variety',
    definition:
      'A distinct cultivar of grapevine with its own genetic and botanical traits, such as Tempranillo, Chardonnay, or Carménère.',
  },
  'Vaso de precipitados': {
    term: 'Beaker',
    definition: 'A laboratory vessel used in oenological testing—not a tasting glass.',
  },
  'Velo de flor': {
    term: 'Veil of Flor',
    definition:
      'The natural layer of yeast that forms on the surface of certain wines, most famously during biological Sherry aging in Jerez.',
  },
  Vendimia: {
    term: 'Harvest (Vendimia)',
    definition: 'The picking and gathering of ripe wine grapes for winemaking.',
  },
  Veraison: {
    term: 'Veraison',
    definition:
      'The French viticultural term marking the stage when grape berries shift color and begin ripening.',
  },
  Vid: {
    term: 'Grapevine',
    definition: 'A climbing plant of the genus Vitis whose fruit is cultivated to produce wine.',
  },
  Vigor: {
    term: 'Vigor',
    definition:
      'A grapevine’s vegetative growth capacity, seen in shoot length and leaf canopy density.',
  },
  'Vino de guarda': {
    term: 'Age-Worthy Wine',
    definition:
      'A wine endowed with the structure, concentration, and balance needed to evolve positively over years of cellaring.',
  },
  'Vino de hielo': {
    term: 'Ice Wine (Eiswein)',
    definition:
      'A luscious sweet wine crafted from grapes naturally frozen on the vine under strict wintry conditions.',
  },
  'Vino generoso': {
    term: 'Fortified Wine (Vino Generoso)',
    definition:
      'A traditional category of special wines—often fortified with grape spirit—crafted under regulated heritage practices.',
  },
  'Vino naranja': {
    term: 'Orange / Skin-Contact Wine',
    definition:
      'A white wine made through extended skin maceration, imparting an amber hue, grip, and savory complexity.',
  },
  'Vino natural': {
    term: 'Natural Wine',
    definition:
      'A term for wines crafted with minimal cellar intervention; there is no single universal legal definition and practices vary.',
  },
  Vinosidad: {
    term: 'Vinous Character',
    definition:
      'A traditional, subjective tasting impression highlighting the distinct savory character and warmth of wine itself.',
  },
  Volátil: {
    term: 'Volatile',
    definition:
      'Relating to compounds that evaporate readily; in wine tasting, typically refers to volatile acidity.',
  },

  // W
  'Wine bar': {
    term: 'Wine Bar',
    definition:
      'A hospitality venue dedicated to serving curated wines by the glass or bottle, often paired with artisanal fare.',
  },
  'Wine pairing': {
    term: 'Wine Pairing',
    definition: 'The craft of pairing wine and cuisine to elevate both the dish and the glass.',
  },
  'Wine tourism': {
    term: 'Wine Tourism',
    definition:
      'Oenotourism: travel experiences centered on vineyards, wineries, tastings, gastronomy, and local wine culture.',
  },

  // X
  'Xarel·lo': {
    term: 'Xarel·lo',
    definition:
      'A classic indigenous white grape of Catalonia, one of the foundational varieties used in traditional Cava.',
  },
  Xérès: {
    term: 'Xérès',
    definition:
      'The French name for Jerez (Sherry), featured in the official Jerez-Xérès-Sherry designation of origin.',
  },

  // Y
  Yeast: {
    term: 'Yeast',
    definition:
      'The microorganism that transforms natural grape sugars into alcohol and aromatic nuances during fermentation.',
  },
  Yema: {
    term: 'First-Press Must (Mosto yema)',
    definition:
      'The purest initial fraction of juice obtained from very gentle pressing or free-run draining.',
  },

  // Z
  Zarcillo: {
    term: 'Tendril',
    definition: 'The slender curling organ of the grapevine that lets it cling to wires and supports as it grows.',
  },
  Zinfandel: {
    term: 'Zinfandel',
    definition:
      'A signature red grape closely linked with California, genetically identical to Italy’s Primitivo and Croatia’s Crljenak Kaštelanski.',
  },
  'Zona vitivinícola': {
    term: 'Winegrowing Zone',
    definition:
      'A geographic area where grapevines are cultivated and wines are crafted with distinct regional identity and practices.',
  },
};

function extractStartingLetter(term: string): string {
  const cleaned = term
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^[^A-Za-z]+/, '');
  return (cleaned[0] || 'A').toUpperCase();
}

const englishGlossaryTerms: GlossaryTerm[] = glossaryTerms
  .map((item) => {
    const translated = glossaryEnBySpanishTerm[item.term];
    if (!translated) return item;
    return {
      ...item,
      term: translated.term,
      definition: translated.definition,
      letter: extractStartingLetter(translated.term),
    };
  })
  .sort((a, b) => {
    const letterCmp = a.letter.localeCompare(b.letter, 'en');
    if (letterCmp !== 0) return letterCmp;
    return a.term.localeCompare(b.term, 'en', { sensitivity: 'base' });
  });

export function getLocalizedGlossaryTerms(language: Language): GlossaryTerm[] {
  return language === 'en' ? englishGlossaryTerms : glossaryTerms;
}
