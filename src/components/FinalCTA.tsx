import { MessageSquare, Phone, MapPin, Navigation, Clock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FinalCTAProps {
  title?: string;
  subtitle?: string;
  whatsappMessage?: string;
  primaryActionText?: string;
  badge?: string;
}

export default function FinalCTA({
  title = 'Pronto para cuidar do seu carro na Carplus?',
  subtitle = 'Atendimento rápido com diagnóstico antes do orçamento, pneus das principais marcas e equipe qualificada para cuidar do seu carro.',
  whatsappMessage = 'Olá! Vim pelo site da Carplus e gostaria de um atendimento no Portão.',
  primaryActionText = 'Chamar no WhatsApp',
  badge = 'Atendimento Rápido · Portão, Curitiba',
}: FinalCTAProps) {
  const whatsappUrl = `https://wa.me/554130827282?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="cp-grain relative overflow-hidden bg-ink py-20 text-white md:py-28" aria-label="Contato e localização" data-testid="final-cta">
      <img src="/images/galeria/fachada-carro.webp" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      <div className="absolute left-1/2 top-0 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[110px]" aria-hidden="true" />
      <div className="relative z-[2] mx-auto max-w-5xl px-4 text-center sm:px-6">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-primary backdrop-blur sm:text-xs">
          <ShieldCheck size={15} className="shrink-0" />
          <span>{badge}</span>
        </div>

        <h2 className="mx-auto mb-5 max-w-3xl text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-6xl">
          {title}
        </h2>

        <p className="mx-auto mb-10 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base md:text-lg">
          {subtitle}
        </p>

        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="cp-btn cp-btn-whats min-h-14 px-7" data-testid="final-cta-whatsapp">
            <MessageSquare size={18} className="shrink-0" />
            <span>{primaryActionText}</span>
          </a>
          <a href="tel:+554130827282" className="cp-btn cp-btn-ghost min-h-14" data-testid="final-cta-phone">
            <Phone size={17} className="shrink-0" />
            <span>(41) 3082-7282</span>
          </a>
          <Link to="/como-chegar" className="cp-btn cp-btn-primary min-h-14" data-testid="final-cta-directions">
            <Navigation size={17} className="shrink-0" />
            <span>Como Chegar</span>
          </Link>
        </div>

        <div className="mx-auto grid max-w-3xl gap-3 text-xs text-white/70 sm:grid-cols-3">
          <span className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur">
            <MapPin size={15} className="shrink-0 text-primary" />
            Av. Pres. Arthur da Silva Bernardes, 1323 – Portão, Curitiba
          </span>
          <span className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur">
            <Clock size={15} className="shrink-0 text-primary" />
            Seg–Sex 8h–18h · Sáb 8h–12h
          </span>
          <span className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur">
            Acesso fácil com vagas para clientes
          </span>
        </div>
      </div>
    </section>
  );
}
