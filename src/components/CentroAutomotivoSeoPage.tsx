import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useSEO } from '../hooks/useSEO';
import { Link } from 'react-router-dom';
import {
  Clock, Users, Wrench, Shield, Award, MapPin, Star, BadgeCheck,
  Gauge, Truck, Phone, ChevronRight, ChevronDown, Info, MessageCircle, Navigation, X,
  type LucideIcon,
} from 'lucide-react';
import Navbar from './Navbar';
import CarplusLocalMedia, { localMediaSchema, type LocalMediaKind } from './CarplusLocalMedia';
import { LOCAL_WORKSHOP_HUBS } from '../data/localWorkshopHubs';
import Footer from './Footer';
import { generateFaqSchema, generateBreadcrumbSchema } from '../lib/schema';
import {
  getCentroAutomotivoPage,
  WHATSAPP_NUMBER,
  PHONE_DISPLAY,
  ADDRESS_FULL,
  type IconKey,
} from '../data/centroAutomotivoSeo';

const BASE_URL = 'https://www.carpluspneuseoficina.com.br';

const ROUTE_ADDRESS = 'Av. Presidente Arthur da Silva Bernardes, 1323, Portão, Curitiba, PR, Brasil';
const GOOGLE_ROUTE = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(ROUTE_ADDRESS) + '&travelmode=driving';
const WAZE_ROUTE = 'https://www.waze.com/ul?q=' + encodeURIComponent(ROUTE_ADDRESS) + '&navigate=yes';
const NAVIGATION_PHOTOS = [
  { src: '/images/galeria/fachada-fullservice.webp', alt: 'Fachada Carplus Pneus e Oficina Full Service, Portão', caption: 'Identifique a fachada da Carplus antes de chegar.' },
  { src: '/images/galeria/oficina-carros.webp', alt: 'Veículos nos elevadores da oficina Carplus em Curitiba', caption: 'Veja a estrutura onde os veículos são avaliados.' },
  { src: '/images/galeria/alinhamento-jeep.webp', alt: 'Equipamento de alinhamento na Carplus Pneus e Oficina', caption: 'Conheça a área de alinhamento da oficina.' },
];
function NavigationHub({ today, whatsappHref }: { today: boolean; whatsappHref: string }) {
  const galleryDialog = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState(NAVIGATION_PHOTOS[0]);
  return (
    <section aria-labelledby="rotas-carplus" className="bg-neutral-900 py-10 sm:py-14">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 id="rotas-carplus" className="text-3xl font-bold text-white">{today ? 'Consulte o expediente antes de sair' : 'Localize a Carplus no GPS'}</h2>
        <p className="mt-3 text-neutral-300">{ADDRESS_FULL}. CEP 80320-300. O aplicativo de navegação pode usar sua localização mediante sua autorização; este site não precisa coletá-la para abrir a rota.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <a href={GOOGLE_ROUTE} target="_blank" rel="noopener noreferrer" className="min-h-14 flex items-center justify-center gap-2 rounded-xl bg-amber-500 text-black px-4 py-3 font-bold hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><Navigation size={21} aria-hidden="true" /> Traçar rota no Google Maps</a>
          <a href={WAZE_ROUTE} target="_blank" rel="noopener noreferrer" className="min-h-14 flex items-center justify-center gap-2 rounded-xl bg-white text-neutral-950 px-4 py-3 font-bold hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"><MapPin size={21} aria-hidden="true" /> Abrir rota no Waze</a>
          <a href="tel:+554130827282" className="min-h-14 flex items-center justify-center gap-2 rounded-xl border border-neutral-500 text-white px-4 py-3 font-bold"><Phone size={21} aria-hidden="true" /> Ligar: {PHONE_DISPLAY}</a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="min-h-14 flex items-center justify-center gap-2 rounded-xl bg-emerald-700 text-white px-4 py-3 font-bold"><MessageCircle size={21} aria-hidden="true" /> Confirmar pelo WhatsApp</a>
        </div>
        <div className="mt-6 rounded-xl border border-neutral-700 p-5 text-white">
          <h3 className="font-bold text-xl">Horários habituais (Curitiba)</h3>
          <dl className="mt-3 grid gap-2 text-neutral-200">
            <div className="flex justify-between gap-3"><dt>Segunda a sexta</dt><dd>08h–18h</dd></div>
            <div className="flex justify-between gap-3"><dt>Sábado</dt><dd>08h–12h</dd></div>
            <div className="flex justify-between gap-3"><dt>Domingos e feriados</dt><dd>Fechado</dd></div>
          </dl>
          <p className="mt-3 text-sm text-neutral-300">Confirme alterações de expediente e disponibilidade. Não é uma informação de abertura ou vaga em tempo real.</p>
          <a href="https://maps.app.goo.gl/75ZjiqbsPe9QWrPs7" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-amber-400 underline font-bold">Ver perfil e localização no Google Maps</a>
        </div>
        <h3 className="text-2xl font-bold text-white mt-8 mb-4">Fotos reais para reconhecer a Carplus</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {NAVIGATION_PHOTOS.map(img => (
            <button type="button" key={img.src} aria-label={'Ampliar: ' + img.alt} onClick={() => { setPhoto(img); galleryDialog.current?.showModal(); }} className="group overflow-hidden rounded-xl border border-neutral-700 bg-neutral-950 text-left text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
              <span className="block p-3 text-sm font-medium">{img.caption}</span>
            </button>
          ))}
        </div>
        <dialog ref={galleryDialog} aria-labelledby="foto-carplus-titulo" className="m-auto max-h-[90vh] max-w-[92vw] w-[52rem] overflow-auto rounded-xl bg-neutral-950 text-white p-4 backdrop:bg-black/80">
          <div className="flex items-center justify-between gap-4 pb-3">
            <h3 id="foto-carplus-titulo" className="font-bold">{photo.alt}</h3>
            <button type="button" autoFocus onClick={() => galleryDialog.current?.close()} className="min-h-11 min-w-11 border border-neutral-500 rounded-lg flex items-center justify-center" aria-label="Fechar foto"><X aria-hidden="true" /></button>
          </div>
          <img src={photo.src} alt={photo.alt} className="w-full max-h-[65vh] object-contain rounded-lg" />
          <p className="mt-3">{photo.caption}</p>
        </dialog>
        <nav aria-label="Outros guias de localização" className="mt-7 flex flex-col gap-3 text-amber-400 font-bold sm:flex-row sm:flex-wrap">
          <Link className="underline min-h-11 flex items-center" to={today ? '/centro-automotivo-perto-de-mim' : '/auto-center-aberto-hoje-curitiba'}>{today ? 'Auto center perto de mim: consulte a rota' : 'Auto center aberto hoje: consulte os horários'}</Link>
          <Link className="underline min-h-11 flex items-center" to="/como-chegar">Endereço e rotas</Link>
          <Link className="underline min-h-11 flex items-center" to="/servicos">Ver todos os serviços da oficina</Link>
        </nav>
      </div>
    </section>
  );
}

const ICONS: Record<IconKey, LucideIcon> = {
  clock: Clock,
  users: Users,
  wrench: Wrench,
  shield: Shield,
  award: Award,
  mapPin: MapPin,
  star: Star,
  badgeCheck: BadgeCheck,
  gauge: Gauge,
  truck: Truck,
};

interface Props {
  slug: string;
}

export default function CentroAutomotivoSeoPage({ slug }: Props) {
  const page = getCentroAutomotivoPage(slug);
  const [faqAberto, setFaqAberto] = useState<number | null>(0);

  if (!page) return null;

  const canonical = `${BASE_URL}/${page.slug}`;
  const ogImageFull = `${BASE_URL}${page.heroImage}`;
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(page.whatsappMessage)}`;
  const isPertoDeMim = page.slug === 'centro-automotivo-perto-de-mim';
  const isToday = page.slug === 'auto-center-aberto-hoje-curitiba';
  const isNewLocalHub = LOCAL_WORKSHOP_HUBS.some(h => h.slug === page.slug);
  const isCityHub = page.slug === 'centro-automotivo-curitiba';
  const isNavigation = isPertoDeMim || isToday || isNewLocalHub || isCityHub;
  const mediaKind: LocalMediaKind = page.slug === 'oficina-peugeot-curitiba' || page.slug === 'orcamento-oficina-mecanica-curitiba' ? 'diagnosis' : 'workshop';

  const schemaFaq = generateFaqSchema(page.faq);
  const schemaBreadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: `${BASE_URL}/` },
    { name: page.breadcrumbName, url: canonical },
  ]);

  useSEO({
    title: page.metaTitle,
    description: page.metaDescription,
    canonical,
    ogImage: ogImageFull,
    ...(isNavigation ? { ogImageWidth: 1200, ogImageHeight: 801 } : {}),
    keywords: page.keywords,
    schemaJSON: isNavigation ? [
      schemaFaq, schemaBreadcrumb,
      { '@context': 'https://schema.org', '@type': 'WebPage', '@id': canonical + '#webpage', url: canonical, name: page.metaTitle, description: page.metaDescription, inLanguage: 'pt-BR', isPartOf: { '@id': BASE_URL + '/#website' }, about: { '@id': BASE_URL + '/#localbusiness' }, primaryImageOfPage: { '@type': 'ImageObject', url: ogImageFull, caption: page.heroImageAlt } },
      { '@context': 'https://schema.org', '@type': 'ImageGallery', '@id': canonical + '#galeria', name: 'Fotos da Carplus no Portão', image: NAVIGATION_PHOTOS.map(img => ({ '@type': 'ImageObject', contentUrl: BASE_URL + img.src, caption: img.alt, description: img.caption })) },
      localMediaSchema(mediaKind, canonical)
    ] : [schemaFaq, schemaBreadcrumb],
  });

  return (
    <div className="min-h-screen bg-neutral-950">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[68vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={page.heroImage}
            alt={page.heroImageAlt}
            width={1200}
            height={801}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-neutral-400 mb-6">
              <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="text-amber-500">{page.breadcrumbName}</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 rounded-full px-4 py-2 mb-6">
              <Award className="w-4 h-4 text-amber-500" aria-hidden="true" />
              <span className="text-amber-500 text-sm font-medium">{page.eyebrow}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
              {page.h1}
            </h1>

            <p className="text-lg md:text-xl text-neutral-300 mb-8 leading-relaxed text-pretty">
              {page.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={isNavigation ? GOOGLE_ROUTE : whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-4 rounded-xl transition-all hover:scale-105"
              >
                {isNavigation ? <Navigation size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}
                {isNavigation ? "Traçar rota no GPS" : "Falar no WhatsApp"}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl border border-white/20 transition-all"
              >
                {isNavigation ? "Confirmar atendimento" : "Solicitar Orçamento"}
                <ChevronRight size={20} aria-hidden="true" />
              </a>
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <MapPin className="w-6 h-6 text-amber-500 mb-2" aria-hidden="true" />
                <p className="text-white font-medium text-sm">Av. Pres. Arthur da Silva Bernardes, 1323</p>
                <p className="text-neutral-400 text-sm">Portão, Curitiba - PR</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <Phone className="w-6 h-6 text-amber-500 mb-2" aria-hidden="true" />
                <a href="tel:+554130827282" className="text-white font-medium text-sm underline">{PHONE_DISPLAY}</a>
                <p className="text-neutral-400 text-sm">WhatsApp disponível</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <Clock className="w-6 h-6 text-amber-500 mb-2" aria-hidden="true" />
                <p className="text-white font-medium text-sm">Seg-Sex: 8h-18h</p>
                <p className="text-neutral-400 text-sm">Sáb: 8h-12h</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {isNavigation && <NavigationHub today={isToday} whatsappHref={whatsappHref} />}
      {isNavigation && <CarplusLocalMedia kind={mediaKind} currentPath={'/'+page.slug} />}

      {/* Aviso comparativo (páginas alternativa-*) */}
      {page.comparativeNotice && (
        <div className="bg-neutral-900 border-y border-neutral-800">
          <div className="container mx-auto px-4 py-4">
            <p className="flex items-start gap-2 text-sm text-neutral-400 max-w-3xl mx-auto">
              <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>{page.comparativeNotice}</span>
            </p>
          </div>
        </div>
      )}

      {/* Benefícios */}
      <section className="py-20 bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
              Por que escolher a <span className="text-amber-500">Carplus</span>
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              {isNavigation ? 'Informações para planejar a visita e confirmar o serviço.' : 'Atendimento rápido, profissionais qualificados e garantia em tudo o que fazemos.'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {page.benefits.map((b, i) => {
              const Icon = ICONS[b.icon];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-neutral-800/50 rounded-2xl p-6 border border-neutral-700/50 hover:border-amber-500/30 transition-all"
                >
                  <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-amber-500" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{b.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{b.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-20 bg-neutral-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
              Serviços do Centro Automotivo
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              {isNavigation ? 'Pneus e manutenção no Portão; consulte as opções conforme o veículo.' : 'Tudo o que o seu veículo precisa em um só lugar, com tecnologia e garantia.'}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {page.services.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={s.link}
                    className="block bg-neutral-900 rounded-2xl p-6 border border-neutral-800 hover:border-amber-500/50 transition-all group h-full"
                  >
                    <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-500/30 transition-colors">
                      <Icon className="w-6 h-6 text-amber-500" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">
                      {s.name}
                    </h3>
                    <p className="text-neutral-500 text-sm leading-relaxed">{s.description}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conteúdo editorial (SEO) */}
      <section className="py-20 bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-10">
            {page.sections.map((sec, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-balance">{sec.title}</h2>
                <p className="text-neutral-300 leading-relaxed text-pretty">{sec.content}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20 bg-neutral-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">Nossos Diferenciais</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              O que torna a Carplus uma referência em centro automotivo.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {page.differentials.map((d, i) => {
              const Icon = ICONS[d.icon];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-4 bg-neutral-900 rounded-2xl p-6 border border-neutral-800"
                >
                  <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-amber-500" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{d.title}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{d.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      {!isNavigation && <section className="py-20 bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
              O que dizem nossos clientes
            </h2>
            <div className="inline-flex items-center gap-2 text-neutral-300">
              <span className="flex" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                ))}
              </span>
              <span className="font-medium">4,9 de 5</span>
              <span className="text-neutral-500">• avaliações no Google</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.testimonials.map((t, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-neutral-800/50 rounded-2xl p-6 border border-neutral-700/50"
              >
                <div className="flex mb-4" aria-label={`${t.rating} de 5 estrelas`}>
                  {[...Array(t.rating)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-neutral-300 text-sm leading-relaxed mb-4">
                  {`"${t.text}"`}
                </blockquote>
                <figcaption className="text-neutral-500 text-sm font-medium">— {t.author}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>}

      {/* FAQ */}
      <section className="py-20 bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">Perguntas Frequentes</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">Tire suas dúvidas sobre o nosso centro automotivo.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {isNavigation ? page.faq.map((item) => (
              <details key={item.question} className="bg-neutral-800/50 rounded-xl border border-neutral-700/50 p-5 text-white">
                <summary className="cursor-pointer font-bold min-h-11 flex items-center">{item.question}</summary>
                <p className="text-neutral-300 leading-relaxed mt-3">{item.answer}</p>
              </details>
            )) : page.faq.map((item, i) => (
              <div key={i} className="bg-neutral-800/50 rounded-xl border border-neutral-700/50 overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-6 text-left"
                  onClick={() => setFaqAberto(faqAberto === i ? null : i)}
                  aria-expanded={faqAberto === i}
                >
                  <span className="text-white font-medium pr-4">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-500 transition-transform flex-shrink-0 ${faqAberto === i ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {faqAberto === i && (
                  <div className="px-6 pb-6">
                    <p className="text-neutral-400 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-br from-amber-500 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4 text-balance">{page.ctaTitle}</h2>
          <p className="text-black/70 max-w-2xl mx-auto mb-8 text-lg text-pretty">{page.ctaSubtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-900 text-white font-bold px-8 py-4 rounded-xl transition-all"
            >
              <MessageCircle size={20} aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <Link
              to="/como-chegar"
              className="inline-flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-black font-bold px-8 py-4 rounded-xl transition-all"
            >
              <MapPin size={20} aria-hidden="true" />
              Como Chegar
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Botão flutuante de WhatsApp (mobile e desktop) */}
    </div>
  );
}
