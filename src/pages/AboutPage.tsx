import { BrandLogo } from '../components/ui/BrandLogo';
import { ResilientImage } from '../components/ui/ResilientImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import { PURITY_PILLARS } from '../data/content';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function AboutPage() {
  const { language, navigate } = useApp();
  const whatsappUrl = getGeneralWhatsAppUrl(language);

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DDD6C4] bg-[#EFECE2]/55">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-20">
          <SectionHeading
            kicker={language === 'hi' ? 'हमारे बारे में' : 'About Us'}
            title={
              language === 'hi'
                ? 'शुद्ध मसाले और साफ़ संवाद की एक ईमानदार पहल।'
                : 'An Honest Approach to Everyday Indian Spices.'
            }
            secondaryTitle={
              language === 'hi'
                ? BRAND_CONFIG.tagline.en
                : BRAND_CONFIG.tagline.hi
            }
            description={
              language === 'hi'
                ? 'मिश्रा मसाले भारतीय रसोई के भरोसेमंद स्वाद को स्पष्ट जानकारी और सरल संपर्क के साथ प्रस्तुत करता है।'
                : 'Mishra Spices brings together familiar Indian spice categories with clear labelling and direct customer communication.'
            }
            language={language}
          />
          <div className="hidden shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] p-2 ring-1 ring-[#DDD6C4] md:flex">
            <BrandLogo
              variant="crest"
              alt="Mishra Spices heritage emblem"
              className="h-36 w-36 lg:h-44 lg:w-44"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ResilientImage
              src={BRAND_CONFIG.media.wholeSpices}
              alt="Whole Indian spices arranged neatly in stoneware and brass bowls"
              fallbackLabel={BRAND_CONFIG.name[language]}
              className="aspect-[4/3] w-full rounded-lg border border-[#DDD6C4] lg:h-full lg:aspect-auto"
            />
          </div>

          <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
            <h2
              className={`text-2xl font-semibold text-[#13402A] sm:text-3xl ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'हमारी सोच और ब्रांड पहचान'
                : 'Our Philosophy & Brand Positioning'}
            </h2>
            <p className="text-base leading-relaxed text-[#1F2420]">
              {language === 'hi'
                ? 'भारतीय भोजन की असली पहचान उसके मसालों की संतुलित खुशबू से होती है। मिश्रा मसाले का उद्देश्य बिना किसी शोर या बनावटी दावों के, खड़े मसालों, पिसे मसालों और ब्लेंडेड मसालों की ऐसी रेंज पेश करना है जिसे परिवार और खुदरा विक्रेता दोनों भरोसे के साथ चुन सकें।'
                : 'Everyday Indian cooking relies on balanced aroma and dependable staple spices. Mishra Spices is positioned around calm trustworthiness—focusing on whole spices, powdered spices, and blended masalas without noisy claims or invented accolades.'}
            </p>
            <p className="text-base leading-relaxed text-[#565B53]">
              {language === 'hi'
                ? 'क्योंकि यह हमारा पहला चरण है, इसलिए इतिहास, कारखाने के वर्ष या प्रमाणपत्र संख्या जैसी जानकारियाँ केवल आधिकारिक पुष्टि के बाद ही वेबसाइट पर प्रकाशित की जाएंगी।'
                : 'Because this website is Stage 1 of our digital presence, factual brand milestones, facility address, and official regulatory details will only be added once verified by the Mishra Spices team.'}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#13402A] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>
                  {language === 'hi' ? 'व्हाट्सएप पर बात करें' : 'Enquire on WhatsApp'}
                </span>
              </a>
              <button
                type="button"
                onClick={() => navigate('/quality')}
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#DDD6C4] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#1F2420] transition-colors hover:border-[#B08C45] hover:text-[#13402A]"
              >
                {language === 'hi'
                  ? 'गुणवत्ता और निर्माण देखें'
                  : 'See quality & process'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#DDD6C4] bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            kicker={language === 'hi' ? 'हमारे मूल्य' : 'Core Values'}
            title={
              language === 'hi'
                ? 'जिन चार सिद्धांतों पर हम काम करते हैं'
                : 'Four Principles Behind Mishra Spices'
            }
            language={language}
          />
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PURITY_PILLARS.map((pillar) => (
              <div key={pillar.title.en} className="border-t border-[#DDD6C4] pt-5">
                <h3
                  className={`text-lg font-semibold text-[#13402A] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {pillar.title[language]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#565B53]">
                  {pillar.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
