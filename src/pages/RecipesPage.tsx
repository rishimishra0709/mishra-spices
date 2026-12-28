import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { ResilientImage } from '../components/ui/ResilientImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { RECIPES } from '../data/content';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const STORAGE_TIPS = [
  {
    number: '01',
    title: { en: 'Keep Away from Moisture', hi: 'नमी से दूर रखें' },
    description: {
      en: 'Always scoop powdered spices and blended masalas with a completely dry spoon to prevent clumping and loss of aroma.',
      hi: 'पिसे और ब्लेंडेड मसाले निकालने के लिए हमेशा पूरी तरह सूखे चम्मच का उपयोग करें।',
    },
  },
  {
    number: '02',
    title: { en: 'Store in Airtight Containers', hi: 'एयरटाइट डिब्बों में रखें' },
    description: {
      en: 'Transfer opened pouches into clean glass or stainless-steel containers sealed firmly after each use.',
      hi: 'खुले पैक को साफ कांच या स्टील के एयरटाइट डिब्बों में कसकर बंद कर रखें।',
    },
  },
  {
    number: '03',
    title: { en: 'Avoid Direct Sunlight & Heat', hi: 'सीधी धूप व गर्मी से बचाएँ' },
    description: {
      en: 'Keep spice jars in a cool pantry cabinet rather than right above the cooking stove.',
      hi: 'मसालों के डिब्बे चूल्हे के ठीक ऊपर रखने के बजाय ठंडी व सूखी अलमारी में रखें।',
    },
  },
];

export function RecipesPage() {
  const { language, navigate } = useApp();
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(RECIPES[0].id);

  const regions = ['all', ...Array.from(new Set(RECIPES.map((r) => r.regionTag.en)))];
  const visibleRecipes =
    selectedRegion === 'all'
      ? RECIPES
      : RECIPES.filter((r) => r.regionTag.en === selectedRegion);

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DDD6C4] bg-[#EFECE2]/55">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            kicker={language === 'hi' ? 'ज़ायका ज़ोन · उत्तर भारतीय स्वाद' : 'Zaika Zone · North Indian Flavours'}
            title={
              language === 'hi'
                ? 'शाही पनीर से लेकर अवधी बिरयानी तक।'
                : 'Authentic North Indian Recipes & Spice Care.'
            }
            description={
              language === 'hi'
                ? 'मिश्रा मसाले के खड़े, पिसे और ब्लेंडेड मसालों से घर पर बनाएँ होटल जैसा पारंपरिक स्वाद।'
                : 'Simple, delicious North Indian dishes crafted around Mishra Spices whole, ground, and blended masalas.'
            }
            language={language}
          />

          {/* Region Filter Tabs */}
          <div
            role="tablist"
            aria-label={language === 'hi' ? 'व्यंजन शैली चुनें' : 'Filter recipes by style'}
            className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {regions.map((reg) => {
              const isSelected = selectedRegion === reg;
              const matched = RECIPES.find((r) => r.regionTag.en === reg);
              const label =
                reg === 'all'
                  ? language === 'hi'
                    ? 'सभी रेसिपी'
                    : 'All Recipes'
                  : matched
                  ? matched.regionTag[language]
                  : reg;

              return (
                <button
                  key={reg}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRegion(reg)}
                  className={`shrink-0 whitespace-nowrap rounded-md border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'border-[#13402A] bg-[#13402A] text-[#FFFFFF]'
                      : 'border-[#DDD6C4] bg-[#FFFFFF] text-[#1F2420] hover:border-[#B08C45] hover:text-[#13402A]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleRecipes.map((recipe) => {
            const isExpanded = expandedId === recipe.id;
            const enquiryUrl = buildWhatsAppUrl(
              language === 'hi'
                ? `नमस्ते मिश्रा मसाले टीम, मुझे "${recipe.title.hi}" बनाने के लिए ये मसाले चाहिए: ${recipe.spicesUsed.hi}। कृपया उपलब्धता व दर बताएँ।`
                : `Hello Mishra Spices team, I would like to enquire about the spices used in ${recipe.title.en}: ${recipe.spicesUsed.en}. Please share availability and rates.`
            );

            return (
              <article
                key={recipe.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#DDD6C4] bg-[#FFFFFF] transition-all duration-200 hover:border-[#B08C45] hover:shadow-md"
              >
                <ResilientImage
                  src={recipe.imagePath}
                  alt={recipe.imageAlt[language]}
                  fallbackLabel={recipe.title[language]}
                  className="aspect-[4/3] w-full border-b border-[#DDD6C4]/70"
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#565B53]">
                    <span className="inline-flex items-center gap-1 font-medium text-[#13402A]">
                      <Clock className="h-3.5 w-3.5 text-[#B08C45]" aria-hidden="true" />
                      {recipe.cookTime[language]}
                    </span>
                    <span className="font-medium text-[#6A1B1F]">
                      #{recipe.regionTag[language].replace(/\s+/g, '')}
                    </span>
                  </div>

                  <h2
                    className={`mt-2.5 text-xl font-bold text-[#13402A] ${
                      language === 'hi' ? 'font-display-hi' : 'font-display-en'
                    }`}
                  >
                    {recipe.title[language]}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#565B53]">
                    {recipe.description[language]}
                  </p>

                  <p className="mt-4 border-t border-[#DDD6C4]/80 pt-3.5 text-xs text-[#1F2420]">
                    <span className="font-semibold text-[#13402A]">
                      {language === 'hi' ? 'उपयुक्त मसाले: ' : 'Spices used: '}
                    </span>
                    {recipe.spicesUsed[language]}
                  </p>

                  {/* Expandable 3-Step Cooking Guide */}
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : recipe.id)}
                    className="mt-4 inline-flex items-center justify-between rounded-lg border border-[#DDD6C4] bg-[#F8F7F2] px-3.5 py-2 text-xs font-semibold text-[#13402A] transition-colors hover:border-[#B08C45]"
                  >
                    <span>
                      {isExpanded
                        ? language === 'hi'
                          ? 'बनाने की विधि छुपाएँ'
                          : 'Hide Cooking Steps'
                        : language === 'hi'
                        ? 'बनाने की आसान विधि देखें'
                        : 'View 3-Step Method'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded ? (
                    <ol className="mt-3 space-y-2 rounded-lg bg-[#F8F7F2]/80 p-3.5 text-xs leading-relaxed text-[#1F2420]">
                      {recipe.steps[language].map((step, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-semibold tabular-nums text-[#B08C45]">
                            {i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  ) : null}

                  <div className="mt-auto pt-5">
                    <a
                      href={enquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#D9B150] px-4 py-2 text-xs font-bold uppercase tracking-[0.04em] text-[#1F2420] transition-colors hover:bg-[#C69C3A]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {language === 'hi'
                          ? 'ये मसाले मँगाएँ'
                          : 'Enquire Spice Combo'}
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Storage Guide */}
        <div className="mt-20 border-t border-[#DDD6C4] pt-14">
          <SectionHeading
            kicker={language === 'hi' ? 'भंडारण सुझाव' : 'Storage Guide'}
            title={
              language === 'hi'
                ? 'घर पर मसालों की प्राकृतिक खुशबू कैसे बनाए रखें'
                : 'Three Ways to Keep Spices Fragrant at Home'
            }
            language={language}
          />
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STORAGE_TIPS.map((tip) => (
              <div key={tip.number} className="border-t border-[#DDD6C4] pt-5">
                <span className="font-display-en text-lg font-medium tabular-nums text-[#B08C45]">
                  {tip.number}.
                </span>
                <h3
                  className={`mt-2 text-lg font-semibold text-[#13402A] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {tip.title[language]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#565B53]">
                  {tip.description[language]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#13402A] px-5 py-2.5 text-sm font-medium text-[#13402A] transition-colors hover:bg-[#13402A] hover:text-[#FFFFFF]"
            >
              <span>
                {language === 'hi' ? 'सभी मसाले देखें' : 'Browse full spice catalogue'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
