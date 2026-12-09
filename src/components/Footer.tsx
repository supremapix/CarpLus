
import { Phone, MapPin, Instagram, MessageSquare, Clock, ShieldCheck, Heart, ChevronRight, ArrowUpRight, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATALOG_LINKS } from '../data/catalogLinks';
import { SERVICE_CATEGORIES } from '../data/services';

const SEO_GROUPS: { title: string; links: [string, string][]; cols?: boolean }[] = [
  { title: 'Pneus por Aro', cols: true, links: ['13','14','15','16','17','18','19','20','21','22'].map((aro) => [`/pneu-aro-${aro}-curitiba`, `Pneu Aro ${aro}`]) },
  { title: 'Marcas', links: [['pirelli','Pirelli'],['michelin','Michelin'],['goodyear','Goodyear'],['continental','Continental'],['yokohama','Yokohama']].map(([slug, name]) => [`/pneus-${slug}-curitiba`, `Pneus ${name}`]) },
  { title: 'Por Veículo', links: [['hb20','HB20'],['onix','Onix'],['corolla','Corolla'],['compass','Compass'],['kwid','Kwid']].map(([slug, name]) => [`/pneu-para-${slug}-curitiba`, `Pneu para ${name}`]) },
  { title: 'Atendimento Local', links: [
    ['/manutencao-automotiva-curitiba', 'Manutenção Automotiva'],
    ['/pneus-curitiba', 'Central de Pneus'],
    ['/centro-automotivo-portao', 'Centro Automotivo Portão'],
    ['/loja-de-pneus-portao-curitiba', 'Loja de Pneus Portão'],
    ['/pneu-aro-15-portao-curitiba', 'Pneu Aro 15 Portão'],
    ['/bairros', 'Bairros Atendidos'],
  ] },
];

function FooterCTA() {
  return (
    <div className="relative z-10 mx-auto mb-16 max-w-7xl px-4 md:mb-20">
      <div className="cp-grain relative overflow-hidden rounded-[2rem] border border-white/10 bg-graphite">
        <img src="/images/galeria/oficina-elevadores.webp" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="absolute -right-24 -top-24 size-80 rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
        <div className="relative z-[2] flex flex-col items-start justify-between gap-8 p-7 sm:p-10 lg:flex-row lg:items-center lg:p-14">
          <div>
            <p className="cp-eyebrow mb-4">Carplus · Portão, Curitiba</p>
            <h2 className="mb-3 text-4xl font-bold leading-[1.05] lg:text-6xl"><span className="text-white">Precisa de Pneus</span> <br /> <span className="text-primary">ou Oficina?</span></h2>
            <p className="max-w-md text-base text-white/70">Conte o que seu carro precisa e consulte o atendimento com a equipe.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="https://wa.me/554130827282" className="cp-btn cp-btn-whats" data-testid="footer-cta-whatsapp">
              <MessageSquare size={17} /> WhatsApp Agora
            </a>
            <a href="tel:+554130827282" className="cp-btn cp-btn-ghost" data-testid="footer-cta-phone">
              <Phone size={17} /> (41) 3082-7282
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <>
    <footer className="relative overflow-hidden bg-ink pb-10 pt-16 text-white md:pt-24" data-testid="site-footer">
      <div className="cp-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <FooterCTA />

      <div className="relative mx-auto mb-16 grid max-w-7xl grid-cols-1 gap-12 px-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
         {/* About */}
         <div className="flex flex-col items-start gap-6 lg:col-span-4">
            <img loading="lazy"
              src="/images/logos/logo-horizontal.svg"
              width={1182}
              height={168}
              className="h-12 w-auto max-w-full object-contain"
              alt="Carplus"
            />
            <p className="max-w-sm text-[15px] leading-relaxed text-white/60">
              Pneus e serviços de manutenção automotiva no Portão, em Curitiba. Conheça a estrutura e converse com a equipe.
            </p>
            <div className="flex gap-3">
               <a href="https://www.instagram.com/carpluscwb/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Carplus (abre em nova aba)" className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-black">
                  <Instagram size={20} />
               </a>
               <a href="https://wa.me/554130827282" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da Carplus (abre em nova aba)" className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#25D366] hover:bg-[#25D366]">
                  <MessageSquare size={20} />
               </a>
               <a href="tel:+554130827282" aria-label="Ligar para a Carplus" className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-black">
                  <Phone size={20} />
               </a>
            </div>
            <div className="grid w-full max-w-sm grid-cols-1 gap-3">
               <Link to="/quem-somos" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-primary/50">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary"><MapPin size={20} /></div>
                  <div className="flex-1">
                    <p className="font-bold leading-tight">Conheça nossa estrutura</p>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-white/45">Veja fotos da Carplus</p>
                  </div>
                  <ArrowUpRight size={18} className="text-white/30 transition-colors group-hover:text-primary" aria-hidden="true" />
               </Link>
               <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary"><ShieldCheck size={20} /></div>
                  <div>
                    <p className="font-bold leading-tight">Nota Fiscal e Garantia</p>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-white/45">Conforme serviço/produto</p>
                  </div>
               </div>
            </div>
         </div>

         {/* Services */}
         <div className="lg:col-span-3">
            <h4 className="cp-eyebrow mb-6">Nossos Serviços</h4>
            <ul className="scrollbar-thin max-h-80 space-y-0.5 overflow-y-auto pr-2 text-sm">
               {SERVICE_CATEGORIES.flatMap(category =>
                 category.services.map(service => (
                   <li key={service.slug}>
                      <Link to={`/servico/${service.slug}`} className="footer-service-link group flex min-h-10 items-center gap-2 transition-colors">
                          <ChevronRight className="flex-shrink-0 text-primary/50 transition-transform group-hover:translate-x-1 group-hover:text-primary" size={14} />
                          <span>{service.name}</span>
                      </Link>
                   </li>
                 ))
               )}
            </ul>
         </div>

         {/* Catalogs */}
         <div className="lg:col-span-2">
            <h4 className="cp-eyebrow mb-6">Explore</h4>
            <ul className="space-y-1 text-sm">
               <li><Link to="/manutencao-automotiva-curitiba" className="flex min-h-10 items-center font-bold text-primary transition-colors hover:text-white">Manutenção Automotiva em Curitiba</Link></li>
               <li><Link to="/blog" className="flex min-h-10 items-center text-white/70 transition-colors hover:text-primary">Blog: dicas e cuidados</Link></li>
            </ul>
            <nav aria-label="Catálogos Carplus" className="mt-6">
               <h5 className="mb-3 text-[11px] font-bold uppercase tracking-widest text-white/40">Catálogos</h5>
               <ul className="space-y-2">
                  {CATALOG_LINKS.map((catalog) => (
                     <li key={catalog.to}><Link to={catalog.to} className="group flex min-h-11 items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm font-semibold text-white/85 transition-colors hover:border-primary hover:text-primary">{catalog.label}<ArrowUpRight size={15} aria-hidden="true" /></Link></li>
                  ))}
               </ul>
            </nav>
         </div>

         {/* Contact Info */}
         <div className="lg:col-span-3">
            <h4 className="cp-eyebrow mb-6">Onde Estamos</h4>
            <ul className="space-y-5 text-white/80">
               <li className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary"><MapPin size={20} /></div>
                  <span className="text-[15px] font-semibold leading-snug">Av. Presid. Arthur da Silva Bernardes, 1323 – Portão, Curitiba – PR</span>
               </li>
               <li className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-black shadow-lg shadow-primary/20"><Phone size={20} /></div>
                  <div>
                    <a href="tel:+554130827282" className="block font-display text-2xl leading-none text-white transition-colors hover:text-primary">(41) 3082-7282</a>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-primary">Ligar Agora</p>
                  </div>
               </li>
               <li className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-primary"><Clock size={20} /></div>
                  <div className="text-[15px] font-semibold leading-relaxed">
                     <p>Segunda a Sexta: 08:00 – 18:00</p>
                     <p>Sábado: 08:00 – 12:00</p>
                  </div>
               </li>
            </ul>
            <Link to="/como-chegar" className="cp-btn cp-btn-primary mt-6 w-full sm:w-auto" data-testid="footer-directions-button"><Navigation size={16} /> Como Chegar</Link>
         </div>
      </div>

      {/* Internal linking SEO — Pneus em Curitiba */}
      <div className="relative mx-auto mb-12 max-w-7xl px-4">
         <div className="grid grid-cols-2 gap-x-8 gap-y-10 rounded-[1.75rem] border border-white/[0.07] bg-white/[0.02] p-6 sm:p-8 md:grid-cols-4">
            {SEO_GROUPS.map((group) => (
              <div key={group.title} className={group.cols ? 'col-span-2 md:col-span-1' : ''}>
                 <h4 className="mb-4 font-display text-xs uppercase tracking-widest text-primary">{group.title}</h4>
                 <ul className={group.cols ? 'grid grid-cols-3 gap-x-4 sm:grid-cols-5 md:grid-cols-2' : ''}>
                    {group.links.map(([to, label]) => (
                      <li key={to}>
                        <Link to={to} className="inline-flex min-h-9 items-center text-sm text-white/60 transition-colors hover:text-primary">{label}</Link>
                      </li>
                    ))}
                 </ul>
              </div>
            ))}
         </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-white/10 px-4 pt-8 text-sm text-white/40 lg:flex-row">
         <div className="text-center lg:text-left">
            <p className="font-bold text-white/60">Carplus Centro Automotivo © {new Date().getFullYear()}</p>
            <p className="text-xs">Todos os direitos reservados</p>
         </div>

         <nav aria-label="Links institucionais" className="flex flex-wrap justify-center gap-x-6 text-xs font-bold uppercase tracking-widest text-white/60">
            <Link to="/politica-de-privacidade" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">Privacidade</Link>
            <Link to="/trocas-e-devolucoes" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">Garantia</Link>
            <Link to="/sitemap" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">Sitemap</Link>
         </nav>

         <a
            href="https://supremasite.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-11 flex-wrap items-center justify-center gap-x-2 gap-y-1 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-5 py-2.5 [overflow-wrap:normal] transition-all duration-300 hover:border-primary/30 hover:bg-white/10"
         >
            <span className="text-xs font-medium text-white/50">Desenvolvido com</span>
            <Heart size={12} className="text-red-500 motion-safe:animate-pulse" fill="currentColor" />
            <span className="text-xs font-medium text-white/50">por</span>
            <span className="flex items-center gap-2 text-xs font-bold text-white transition-colors group-hover:text-primary">
              Suprema Sites Express
              <img loading="lazy" src="https://img.supremamidia.com/suprema-img.png" alt="Suprema Mídia" width={649} height={185} className="h-4 w-auto flex-shrink-0 object-contain opacity-80 transition-opacity group-hover:opacity-100" />
            </span>
         </a>
      </div>
      <div className="cp-stripe absolute inset-x-0 bottom-0 h-1.5 opacity-80" aria-hidden="true" />
    </footer>
</>
  );
}
